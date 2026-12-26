# Daily SEO run

The goal is to go from about 30 to 80 Search Console clicks a day on `sc-domain:teyro.app`. Each run follows the steps below, writes `docs/seo/daily/<date>.md` and opens one pull request into `main`. The founder approves the pull request and runs the production deploy.

## Steps (in this order)

1. **Pull data.** Use Markifact `gsc_get_report` on `sc-domain:teyro.app` for the last 28 days, ending 2 days ago (the newest two days are incomplete). Pull four reports:
   - site totals compared with the previous period;
   - clicks by date;
   - pages compared with the previous period;
   - query plus page.

   When adding up pages, treat `www.` and the apex domain as one page, and drop `#fragments`.
2. **Rewrite titles and descriptions on 5–10 pages.** Pick pages with the most impressions at position 12 or better and a click rate under 1%. The title must echo the query people actually type. Never claim anything the page doesn't deliver. Use `frontend/scripts/seo/set-meta.mjs`. Skip pages already rewritten in the last 28 days (see the log below) so each change has time to show an effect.
3. **Strengthen 2–3 pages.** Choose thin pages with a lot of demand, or pages at positions 8–20:
   - answer the query in the first 100 words;
   - add the missing subtopics;
   - add worked examples (check any code actually runs);
   - add internal links.

   Set `updatedDate` only when the content changes substantially.
4. **Write 3–5 new posts and 1 landing page every few days.** Each new page needs evidence of demand: a Search Console query with no matching page, or the keyword maps and research in `docs/seo/`.
   - First check `content/blog` by topic, not only by slug. If an existing post covers the intent, expand it instead.
   - Follow `docs/SEO_BLOG_POST_GUIDE.md`.
   - Link each new post from 1–2 related posts.
5. **Check.**
   - `node scripts/seo/check-posts.mjs`
   - `node scripts/seo/build-llms.mjs`
   - start `next dev`, then run `node scripts/seo/check-render.mjs`
   - `npx tsc --noEmit`
6. **Report and pull request.** Write the day's report, add a row to the log below, push to the session branch, and open a pull request into `main`.
7. **After the founder deploys:**
   - run `node frontend/scripts/seo/indexnow.mjs` with the new and changed paths;
   - ask Google to reprocess the sitemap with Markifact `gsc_submit_sitemap` (`https://www.teyro.app/sitemap.xml`; this needs a connection with the full Search Console scope).

## Rules

- No pages per query variation. Google's scaled-content-abuse policy applies, and the site already has more than 1,300 posts.
- Never push to `main` directly. One pull request per day.
- Blog and landing pages are frontend-only. No backend deploy is needed unless a course page changes.

## Clicks log

| Date of run | 28-day window | Clicks (28d) | Avg clicks/day | Last 7 days avg | Impressions (28d) | CTR | Avg position |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2026-12-16 | 2026-11-17 to 2026-12-14 | 614 | 21.9 | 28.3 | 142,376 | 0.43% | 12.0 |
| 2026-12-17 | 2026-11-18 to 2026-12-15 | 634 | 22.6 | 30.7 | 145,511 | 0.44% | 12.0 |
| 2026-12-18 | 2026-11-19 to 2026-12-16 | 651 | 23.3 | 30.6 | 152,019 | 0.43% | 12.05 |
| 2026-12-26 | 2026-11-27 to 2026-12-24 | 783 | 28.0 | 26.0 | 215,438 | 0.36% | n/a |

## Pages changed (do not re-touch within 28 days)

| Date | Page | Change |
| --- | --- | --- |
| 2026-12-16 | /blog/typescript-generics | Rewritten (373 → ~1,500 words), new title |
| 2026-12-16 | /blog/python-pip-explained | Rewritten as a pip tutorial, new title |
| 2026-12-16 | /blog/how-to-learn-python-for-beginners | Title + description |
| 2026-12-16 | /blog/bandwidth-meaning-at-work | Title + description |
| 2026-12-16 | /blog/ballpark-figure-meaning | Title + description |
| 2026-12-16 | /blog/dummies-guide-to-starting-a-business | Title + description |
| 2026-12-16 | /blog/best-marketing-courses-online | Title + description |
| 2026-12-16 | /blog/niche-skills-meaning-and-examples | Title + description |
| 2026-12-16 | /blog/typescript-tutorial-for-beginners | Title + description |
| 2026-12-16 | /blog/deep-dive-meaning | Title + description |
| 2026-12-16 | /blog/sql-interview-questions-for-beginners | New |
| 2026-12-16 | /blog/data-science-interview-questions-for-beginners | New |
| 2026-12-16 | /blog/how-to-prepare-for-a-job-interview-with-ai | New |
| 2026-12-17 | /blog/sites-like-coursera | Rewritten (real Coursera alternatives), new title |
| 2026-12-17 | /blog/websites-like-coursera | Deleted, 308 to /blog/sites-like-coursera |
| 2026-12-17 | /blog/atl-skills-guide | Title + description |
| 2026-12-17 | /blog/freelance-skills-to-learn | Title + description |
| 2026-12-17 | /blog/hardest-skills-to-learn | Title + description |
| 2026-12-17 | /blog/moving-the-needle-meaning | Title + description |
| 2026-12-17 | /blog/babbel-vs-duolingo | Title + description |
| 2026-12-17 | /blog/github-pages-tutorial | Title + description |
| 2026-12-17 | /blog/pluralsight-vs-udemy | Title + description |
| 2026-12-17 | /blog/python-game-code | New |
| 2026-12-17 | /blog/mimo-vs-sololearn | New |
| 2026-12-17 | /blog/brilliant-vs-khan-academy | New |
| 2026-12-17 | /learn-coding/sql | New |
| 2026-12-17 | /privacy, /terms, /creator-profile/* | Canonical added |
| 2026-12-17 | /launch, /components, /deck-shots, /loading-test | noindex |
| 2026-12-17 | /blog/easy-python-games, best-coding-apps-for-beginners, brilliant-app-alternatives, teyro-vs-brilliant, how-to-learn-sql-for-beginners, sql-course-free-for-beginners | One internal link added |
| 2026-12-18 | /blog/how-to-improve-kickboxing-skills | Title + description |
| 2026-12-18 | /blog/skill-meaning-in-hindi-and-types | Title + description |
| 2026-12-18 | /blog/lovable-ai-app-builder | Title + description |
| 2026-12-18 | /alternatives/coursera-alternatives, /alternatives/codecademy-alternatives | Title + description (altMeta) |
| 2026-12-18 | /blog/best-apps-to-learn-python | Strengthened, new title |
| 2026-12-18 | /blog/duolingo-for-coding | New |
| 2026-12-18 | /blog/is-codecademy-worth-it | New |
| 2026-12-18 | /blog/codecademy-vs-freecodecamp | New |
| 2026-12-18 | /blog/apps-like-imprint | New |
| 2026-12-18 | /blog/duolingo-for-python, teyro-vs-codecademy, apps-like-duolingo-for-professional-skills | One internal link added |
| 2026-12-19 | /blog/udemy-for-students | Refreshed, new title + description |
| 2026-12-19 | /blog/udemy-vs-coursera-which-is-better | Refreshed, new title + description, Python section |
| 2026-12-19 | /alternatives/udemy-alternatives, /alternatives/pluralsight-alternatives | Title + description (altMeta) |
| 2026-12-19 | /blog/is-coursera-plus-worth-it | New |
| 2026-12-19 | /blog/sites-like-coursera, teyro-vs-coursera | One internal link added |
| 2026-12-20 | /blog/best-app-to-learn-personal-finance | Strengthened, new title + description |
| 2026-12-20 | /alternatives/grasshopper-alternatives | Title + description (altMeta), answer leads with shutdown |
| 2026-12-20 | /blog/duolingo-for-money | New |
| 2026-12-20 | /blog/free-personal-finance-course-for-adults | New |
| 2026-12-20 | /blog/duolingo-for-coding, why-schools-dont-teach-financial-literacy | One internal link added |
| 2026-12-21 | /blog/best-coding-apps-for-beginners | Rewritten (accurate app list), new title + description |
| 2026-12-21 | /blog/is-brilliant-worth-it | New |
| 2026-12-21 | /blog/brilliant-vs-duolingo | New |
| 2026-12-21 | /blog/is-sololearn-worth-it | New |
| 2026-12-21 | /blog/brilliant-app-alternatives, mimo-vs-sololearn, teyro-vs-duolingo | One internal link added |
| 2026-12-22 | /blog/sql-games | Refreshed, new title + description |
| 2026-12-22 | /blog/best-ai-course-for-beginners | Title + description, /learn-ai link |
| 2026-12-22 | /blog/best-apps-to-learn-sql | New |
| 2026-12-22 | /blog/best-apps-to-learn-javascript | New |
| 2026-12-22 | /blog/apps-like-headway | New |
| 2026-12-22 | /blog/how-to-learn-sql-for-beginners, javascript-for-beginners-guide, apps-like-imprint | One internal link added |
| 2026-12-23 | /blog/is-udemy-worth-it | New |
| 2026-12-23 | /blog/is-freecodecamp-worth-it | New |
| 2026-12-23 | /blog/freecodecamp-vs-the-odin-project | New |
| 2026-12-23 | /blog/are-coursera-certificates-worth-it | New |
| 2026-12-23 | /blog/teyro-vs-udemy, is-udemy-certificate-valid, udemy-for-students, codecademy-vs-freecodecamp, how-to-teach-yourself-to-code, do-employers-care-about-app-based-course-certificates | One internal link added |
| 2026-12-24 | /blog/duolingo-vs-khan-academy | New |
| 2026-12-24 | /blog/ai-tutor-app-for-adults | Strengthened (Khanmigo alternatives), new title + description |
| 2026-12-24 | /blog/best-free-app-to-learn-ai | Title + description |
| 2026-12-24 | /blog/how-to-learn-a-new-skill-as-an-adult | Strengthened (apps section), new title + description |
| 2026-12-24 | /blog/best-learning-apps-2027 | Title + description |
| 2026-12-24 | /blog/brilliant-vs-duolingo | One internal link added |
| 2026-12-26 | /blog/codecademy-vs-coursera | New |
| 2026-12-26 | /blog/codecademy-vs-udemy | New |
| 2026-12-26 | /blog/is-imprint-worth-it | New |
| 2026-12-26 | /blog/3-month-computer-courses-list | Rewritten (real course name list), new title + description |
| 2026-12-26 | /blog/cool-skills-to-learn | Title + description (said 21, page has 13), intro fixed |
| 2026-12-26 | /blog/undefined-behavior-c, what-is-expo-react-native, ict-skills-guide, best-ai-tools-for-productivity, compromise-vs-collaboration | Title + description |
| 2026-12-26 | /blog/udemy-vs-coursera-which-is-better, is-udemy-worth-it, codecademy-vs-freecodecamp, apps-like-imprint | One internal link added |
