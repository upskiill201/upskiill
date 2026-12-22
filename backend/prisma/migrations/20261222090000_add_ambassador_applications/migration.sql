-- Type: ADDITIVE ONLY
-- The paid ambassador program (founder, 2026-12-22): applications sent from
-- teyro.app/ambassadors/apply, reviewed in Teyro HQ → Ambassadors.
--
-- Rollback:
--   DROP TABLE IF EXISTS "ambassador_applications";

CREATE TABLE IF NOT EXISTS "ambassador_applications" (
    "id" TEXT NOT NULL,
    "name" VARCHAR(80) NOT NULL,
    "email" VARCHAR(160) NOT NULL,
    "whatsapp" VARCHAR(20) NOT NULL,
    "country" VARCHAR(2) NOT NULL,
    "platform" VARCHAR(20) NOT NULL,
    "handle" VARCHAR(200),
    "plan" VARCHAR(1500) NOT NULL,
    "status" VARCHAR(20) NOT NULL DEFAULT 'NEW',
    "reviewedAt" TIMESTAMP(3),
    "reviewedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ambassador_applications_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "ambassador_applications_status_createdAt_idx" ON "ambassador_applications"("status", "createdAt");
CREATE INDEX IF NOT EXISTS "ambassador_applications_email_idx" ON "ambassador_applications"("email");
