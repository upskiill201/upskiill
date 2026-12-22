-- Type: ADDITIVE ONLY (one new column on each of two tables, new rows, and a
-- re-point of posts that can be undone)
-- One community per topic instead of one per course (founder, 2026-12-17),
-- joined on enrolling with a plan or free trial.
--
-- The old per-course communities stay as empty rows with their memberships,
-- and posts."courseId" keeps saying which course a post came from, so this
-- can be undone.
--
-- Rollback:
--   UPDATE "posts" p SET "communityId" = c."id"
--     FROM "communities" c WHERE c."courseId" = p."courseId"
--     AND p."communityId" IN (SELECT "id" FROM "communities" WHERE "topic" IS NOT NULL);
--   DELETE FROM "communities" WHERE "topic" IS NOT NULL;
--   DROP INDEX IF EXISTS "communities_topic_key";
--   ALTER TABLE "communities" DROP COLUMN IF EXISTS "topic";
--   ALTER TABLE "community_memberships" DROP COLUMN IF EXISTS "welcomedAt";

ALTER TABLE "communities" ADD COLUMN IF NOT EXISTS "topic" TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS "communities_topic_key" ON "communities"("topic");

-- When the one-time welcome played. Everyone already seated has had theirs.
ALTER TABLE "community_memberships" ADD COLUMN IF NOT EXISTS "welcomedAt" TIMESTAMP(3);

INSERT INTO "communities" ("id", "name", "topic", "description")
SELECT gen_random_uuid()::text, v.name, v.topic, v.about
FROM (VALUES
  ('coding', 'Coding', 'For everyone learning to code. Ask when you’re stuck, share what you built, help the person behind you.'),
  ('ai', 'AI', 'For everyone learning to use AI and build with it. Swap prompts, share what worked, ask about what didn’t.'),
  ('data', 'Data', 'For everyone learning SQL, data science and machine learning. Bring your queries, charts and questions.'),
  ('money', 'Personal finance', 'For everyone getting better with money. Share wins, habits and honest questions.'),
  ('leadership', 'Leadership', 'For everyone learning to lead, with or without the title. Real situations welcome.'),
  ('communication', 'Communication', 'For everyone learning to speak and write so people listen. Practise here first.'),
  ('negotiation', 'Negotiation', 'For everyone learning to ask for more and handle conflict calmly.'),
  ('business', 'Business', 'For everyone testing, pricing and growing something of their own.'),
  ('career', 'Career', 'For everyone getting hired and getting ahead.'),
  ('skills', 'More skills', 'For everyone learning something a little different.')
) AS v(topic, name, about)
ON CONFLICT ("topic") DO NOTHING;

-- Which topic each course falls under. The same rule, in the same order, as
-- src/community/community-topics.ts (topicOf).
CREATE TEMP TABLE "_course_topic" AS
SELECT
  c."id" AS "courseId",
  c."instructorId",
  COALESCE(c."isOriginal", false) AS "isOriginal",
  CASE
    WHEN k.cat ~ '\yai\y|artificial intelligence' THEN 'ai'
    WHEN k.cat ~ 'financ|money|budget|invest' THEN 'money'
    WHEN k.cat ~ 'lead|manag' THEN 'leadership'
    WHEN k.cat ~ 'negotiat|conflict' THEN 'negotiation'
    WHEN k.cat ~ 'communicat|speak|writ' THEN 'communication'
    WHEN k.cat ~ 'business|entrepreneur|startup|marketing|sales' THEN 'business'
    WHEN k.cat ~ 'career|job|interview' THEN 'career'
    WHEN k.cat ~ 'data|machine learning' THEN 'data'
    WHEN k.cat ~ 'cod|program|develop|software|web|mobile|engineer|python|javascript' THEN
      CASE WHEN c."title" ~* '\y(sql|databases?|data science|dataset|machine learning|analytics)\y'
           THEN 'data' ELSE 'coding' END
    ELSE 'skills'
  END AS "topic"
FROM "Course" c
CROSS JOIN LATERAL (SELECT LOWER(TRIM(COALESCE(c."category", ''))) AS cat) k;

-- Make sure every course post remembers its course before it moves.
UPDATE "posts" p SET "courseId" = old."courseId"
FROM "communities" old
WHERE old."id" = p."communityId" AND old."courseId" IS NOT NULL AND p."courseId" IS NULL;

UPDATE "posts" p SET "communityId" = t."id"
FROM "communities" old
JOIN "_course_topic" ct ON ct."courseId" = old."courseId"
JOIN "communities" t ON t."topic" = ct."topic"
WHERE old."id" = p."communityId" AND old."courseId" IS NOT NULL;

-- Everyone seated in a course's community gets a seat in its topic. Only
-- Teyro's own account (the teacher of the Originals) runs a whole topic;
-- other creators look after their own course's posts. A mute carries over.
INSERT INTO "community_memberships" ("id", "userId", "communityId", "role", "joinedAt", "mutedUntil", "welcomedAt")
SELECT
  gen_random_uuid()::text,
  m."userId",
  t."id",
  CASE WHEN BOOL_OR(m."role" = 'ADMIN' AND ct."isOriginal" AND ct."instructorId" = m."userId")
       THEN 'ADMIN' ELSE 'MEMBER' END,
  MIN(m."joinedAt"),
  MAX(m."mutedUntil"),
  MIN(m."joinedAt")
FROM "community_memberships" m
JOIN "communities" old ON old."id" = m."communityId" AND old."courseId" IS NOT NULL
JOIN "_course_topic" ct ON ct."courseId" = old."courseId"
JOIN "communities" t ON t."topic" = ct."topic"
GROUP BY m."userId", t."id"
ON CONFLICT ("userId", "communityId") DO NOTHING;

-- Everyone else who is enrolled with a live plan is seated by the server the
-- next time they open the app (CommunityService.seatLearner).

UPDATE "communities" c
SET "memberCount" = (SELECT COUNT(*) FROM "community_memberships" m WHERE m."communityId" = c."id")
WHERE c."topic" IS NOT NULL;

DROP TABLE "_course_topic";
