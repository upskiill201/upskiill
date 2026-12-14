# Teyro SEO & AI Content Optimization Guide (SEO + GEO + Conversion)

This document is the **standard operating procedure (SOP)** for writing, structuring, and optimizing all blog posts for Teyro. It synthesizes official guidelines from **Google Search Central**, **SEMrush**, **Bynder**, **Siteimprove**, and modern **Generative Engine Optimization (GEO)** principles for ranking on Google AI Overviews, Perplexity, and ChatGPT Search.

---

## 🎯 Primary Goal of Every Blog Post
1. **Rank #1 on Google** and get cited by **AI Answer Engines (Perplexity, ChatGPT, Gemini, Google AI Overviews)**.
2. **Educate & Provide Immediate Value** to solve the user's specific search intent without fluff.
3. **Convert Organic Search Traffic into Active App Users** via the onboarding flow (`/onboarding/0`).

---

## 📏 Word Count & Scope Standards

| Post Type | Target Word Count | Purpose |
| :--- | :--- | :--- |
| **Standard Comprehensive Guide** | **1,000 – 2,500 words** (as long as the intent needs, no padding) | High-ranking topical authority, in-depth subtopics, detailed examples, and actionable steps. |
| **Ultimate Pillar / Head-Term Guide** | **2,500 – 3,500+ words** | Complete domain overview covering all cluster keywords, comparison tables, and skill trees. |
| **Direct Answer / Snippet Block** | **40 – 60 words** | Crisp definition placed right below the H1 or major H2 to capture Google Featured Snippets and AI citation blocks. |

> **2026-12 update:** Google says it has **no preferred word count**. Length is a by-product of covering the searcher's question fully, with examples and a plan. A focused 1,000-word answer beats a padded 2,000-word one. Use the ranges above as a guide, never as a reason to add filler.

---

## 🆕 2026 Google Guidance: What Changed and What We Do (updated 2026-12-14)

Sources: Google Search Central — [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [AI features and your website / optimizing for generative AI](https://developers.google.com/search/docs/appearance/ai-features), [Using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content). Third-party reports on the March and May 2026 core updates say finance (YMYL) sites with thin, unsourced or templated content were hit hardest; treat those as secondhand but consistent with Google's own pages.

**1. AI Overviews and AI Mode are just Search.** They draw on the same index and ranking systems. "GEO/AEO" is SEO. Google says there is no special markup, schema or file for AI, and that Google Search ignores `llms.txt`. We still keep `public/llms.txt` current for other assistants (ChatGPT, Claude, Perplexity), but it is not a Google ranking lever.

**2. Write non-commodity content.** Google names generic listicles ("7 tips for first-time homebuyers") as low value. Every post needs something a reader can't get from the top 10 results:
* a worked example with real numbers (calculated and checked, not guessed);
* a clear point of view or framework (e.g. "who pays the loan back?" as the test for good debt);
* a plan or roadmap the reader can act on today;
* honest limits ("this only works if…", "don't copy this yet").

**3. Never make a page per query variation.** Google says creating pages for every query or fan-out variation can violate the **scaled content abuse** policy. One page per search *intent*: before writing, check `content/blog` by topic (not only slug) and expand the existing post if it already answers the intent. Merge near-duplicates instead of adding new ones.

**4. YMYL rules for money, health and career content** (higher bar for accuracy and trust):
* Every figure (rates, thresholds, tax rules, survey stats) is checked against a primary source (IRS, Federal Reserve, SEC, FTC, CFPB, official statistics) and the post links that source in a short **Sources** line at the end.
* Say which country a rule applies to ("US rules"); Teyro readers are global.
* No guarantees or personal advice; end with *"This is general education, not personal financial advice."*
* Agree with expert consensus. If you present a popular idea (e.g. "your house is a liability"), say where it differs from the standard definition.
* Never name the source books behind Teyro courses.

**5. Who, How, Why.** Authorship must be real: `authorSlug: teyro-team` links to a real team page. Never invent experts, credentials, names or AI headshots. If a post used automation substantially, say so where a reader would wonder.

**6. Dates.** Only change `publishedDate`/`updatedDate` when the content substantially changes. Bumping dates to look fresh is called out by Google.

**7. Titles, descriptions, alt text and FAQ answers are content too.** Fact-check them like the body. Titles must be descriptive, not exaggerated (≤ 60–70 characters); descriptions ≤ 160 characters.

**8. Structure for people (and AI follows).** Clear H2/H3 sections, one idea per section, a table where comparison helps, images only when they explain something. Don't "chunk" content artificially for AI.

**9. Technical basics.** Page must be crawlable (not blocked in `public/robots.txt`), in `app/sitemap.ts` or the blog sitemap, linked from at least one hub or landing page, and fast on mobile.

**10. Measure.** In Search Console, watch the Generative AI / Insights reports and query groups trending up. Refresh posts that get impressions but few clicks (title + answer box first).

---

## 🚀 The 3-Point Conversion Funnel Architecture

Every blog post must follow this conversion sequence:

### 1. Answer First, Then Teyro (First 100–150 Words) ⛔ Mandatory
- **Answer the query outright in the first 100 words.** Nobody scrolls past an intro to find the answer, and the first direct answer is what Google snippets and AI engines cite.
- Use the primary keyword in the first 2 sentences.
- **Only after the answer, introduce [Teyro](/onboarding/0)** in one line on why it solves this exact problem:
  > *"With gamified micro-learning platforms like [Teyro](/onboarding/0), you can master in-demand [Topic] skills in just 15 minutes of daily practice."*

### 2. Duolingo-Style Gamified Learning Section
- Break down the roadmap into **Levels 1–3 (Novice, Builder, Pro)** with **XP Milestones** and **Daily Streak Goals**.
- Contrast 15-minute daily micro-learning against 40-hour exhausting video lectures.
- Highlight Teyro's bite-sized, interactive approach to learning programming, AI, business, and study habits.

### 3. Bottom-of-Post CTA to `/onboarding/0` ⛔ Mandatory
- Conclude with a strong "The Bottom Line" summary.
- The closing CTA block must have `href: /onboarding/0` and clear action copy (`Start Learning Free`, `Claim Your Free Account`).

---

## 🧠 Dual-Ranking Optimization (Google SEO + AI / GEO)

### 1. Generative Engine Optimization (GEO) & Featured Snippets
* **Direct Answer Formula:** Start key sections with a 40–60 word declarative statement answering the question directly before expanding.
* **Structured Data Tables:** Use Markdown tables comparing skills, salaries, tools, and timelines. AI models parse tables with high citation priority.
* **Q&A Headings:** Phrase subheadings as natural language questions (matching Google "People Also Ask").

### 2. Google E-E-A-T (Experience, Expertise, Authoritativeness, Trust)
* **Concrete Examples:** Include real code snippets, calculations, formulas, or step-by-step case studies rather than vague generalizations.
* **Structured FAQ:** Every post frontmatter must have 3–5 high-volume PAA questions with concise 40–80 word answers for `FAQPage` schema.
* **Author Attribution:** Set `authorSlug: teyro-team` for verified author metadata.

---

## 🔗 Internal Linking Mesh Rules

Every new post must maintain healthy link equity:
1. **Link to 2–4 Related Blog Posts:** E.g., link to `/blog/best-skills-to-learn-in-2026`, `/blog/duolingo-for-python`, `/blog/how-to-improve-our-learning-skill`.
2. **Link to Onboarding and Landing Pages:** Every Teyro mention and course name links to `/onboarding/0`. Also link the matching topic landing page (e.g. `/learn-money/budgeting`, `/learn-coding`, `/learn-ai`). Don't link `/explore`, `/courses/...` or other pages that robots.txt blocks or that sit behind login.
3. **Descriptive Anchor Text:** Never use generic "click here". Use keyword-rich anchors like `[Duolingo for Python](/blog/duolingo-for-python)` or `[spaced repetition techniques](/blog/spaced-repetition-how-to-study-smarter)`.

---

## 📋 Complete MDX Frontmatter Template

Save every post as `frontend/content/blog/<keyword-slug>.mdx`:

```mdx
---
title: "Catchy Keyword-Frontloaded Title Under 60 Chars"
description: "High-CTR meta description between 145-158 characters containing the primary keyword and a clear value proposition."
publishedDate: "2026-09-01"
updatedDate: "2026-09-01"
category: skill-building                       # study-techniques | language-learning | productivity-focus | ai-learning | exam-prep | skill-building
tags: [primary keyword, secondary keyword, related entity]
authorSlug: teyro-team
draft: false
cta:
  title: "Level Up Your Skills 15 Minutes a Day"
  text: "Master in-demand skills through bite-sized interactive quests, streaks, and leaderboards on Teyro."
  href: /onboarding/0
  label: "Start Learning for Free"
faq:
  - question: "High-volume People Also Ask question?"
    answer: "Direct 40-70 word answer directly addressing the query for Google snippet and AI extraction."
  - question: "Second related question?"
    answer: "Direct 40-70 word answer with clear factual precision."
---

Opening hook addressing the primary keyword immediately. Introduce [Teyro](/onboarding/0) within the first two paragraphs as the gamified 15-minute daily solution.

---

## Direct Answer: [Topic] at a Glance (40-60 Word Snippet + Table)

[Direct answer text for Google AI Overviews]

| Category | Skills / Tools | Time to Learn | Outcome |
| :--- | :--- | :--- | :--- |
| **Pillar 1** | Example tools | 2–4 weeks | Practical result |

---

## [H2 Section 1: In-Depth Breakdown]

Detailed, authoritative explanations with code blocks, real-world examples, and internal links to related guides like [related post](/blog/slug).

---

## Duolingo-Style Roadmap: Master [Topic] in 15 Minutes a Day

```
[Level 1: Novice (0–500 XP)]    ──> 15 min daily micro-lessons + Syntax drills
               │
               ▼
[Level 2: Builder (500–1500 XP)] ──> Real-world mini projects + Daily Streaks
               │
               ▼
[Level 3: Pro (1500+ XP)]        ──> Portfolio deployment & client acquisition
```

---

## The Bottom Line

Final wrap-up summarizing the main takeaway and encouraging the reader to start their daily streak today.
```

---

## ✅ Pre-Publish Quality Checklist
- [ ] Primary keyword is in the URL slug, Title Tag, Meta Description, H1, and first 100 words.
- [ ] Covers the search intent fully (typically 1,000+ words), with no filler and no near-duplicate of an existing post (check by topic).
- [ ] Has something non-commodity: a worked example with checked numbers, a framework or a clear point of view.
- [ ] YMYL (money/health/career): every figure checked against a primary source, **Sources** line at the end, country stated for rules, disclaimer line.
- [ ] Early Teyro hook links to `[Teyro](/onboarding/0)` in the opening introduction.
- [ ] Frontmatter `cta.href` points to `/onboarding/0`.
- [ ] At least 1 comparison table and 1 Duolingo-style ASCII Skill Roadmap included.
- [ ] 3–5 FAQ items included in frontmatter for Google FAQ Schema.
- [ ] At least 2–4 contextual internal links to other blog posts.
- [ ] Verified valid category in `frontend/lib/blog/categories.ts`.
- [ ] Title ≤ 70 characters, description ≤ 160 (run `node scripts/seo/check-posts.mjs`).
- [ ] Linked from the matching landing page or hub (money posts: add the slug to `guides` in `frontend/lib/seo/learnMoney.ts` or to `scripts/seo/data/money-posts.json`).
- [ ] Not blocked by `public/robots.txt`; then refresh llms.txt: `node scripts/seo/build-llms.mjs` and `node scripts/seo/build-llms-money.mjs`.
