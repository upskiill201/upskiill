import type { OriginalTrackDef } from '../../src/originals/originals-authoring.types';
import n01 from './get-hired-get-ahead/how-to-get-noticed/u01';
import n02 from './get-hired-get-ahead/how-to-get-noticed/u02';
import n03 from './get-hired-get-ahead/how-to-get-noticed/u03';
import n04 from './get-hired-get-ahead/how-to-get-noticed/u04';
import n05 from './get-hired-get-ahead/how-to-get-noticed/u05';
import h01 from './get-hired-get-ahead/how-to-get-hired/u01';
import h02 from './get-hired-get-ahead/how-to-get-hired/u02';
import h03 from './get-hired-get-ahead/how-to-get-hired/u03';
import h04 from './get-hired-get-ahead/how-to-get-hired/u04';
import h05 from './get-hired-get-ahead/how-to-get-hired/u05';
import a01 from './get-hired-get-ahead/how-to-get-ahead-at-work/u01';
import a02 from './get-hired-get-ahead/how-to-get-ahead-at-work/u02';
import a03 from './get-hired-get-ahead/how-to-get-ahead-at-work/u03';
import a04 from './get-hired-get-ahead/how-to-get-ahead-at-work/u04';
import a05 from './get-hired-get-ahead/how-to-get-ahead-at-work/u05';

/**
 * Get Hired, Get Ahead (Career). Outline: docs/originals/get-hired-get-ahead-outline.md
 * (approved 2026-10-20). Founder, 2026-10-20: each course has 5 chapters, so
 * the track is three 'focused' levels (5 chapters × 20 lessons each):
 *
 *   1. How to Get Noticed by Employers ("Clinton Gets Noticed"): skills,
 *      portfolio, CV, cover letter, LinkedIn.
 *   2. How to Get Hired ("Clinton Gets Hired"): hidden jobs and networking,
 *      internship, the interview, rejection, the offer.
 *   3. How to Get Ahead at Work ("Clinton's First Year"): first 90 days,
 *      becoming more valuable, promotion, a career plan, changing careers.
 *
 * Clinton (21, final-year Computer Science, University of Eugene) goes from
 * "I don't have any experience" to an offer from Penny Pay (a fictional
 * Portland fintech), then through his first year there. Miracle (team lead at
 * Afiya, Boston) coaches him from the hiring side. Learners build their own
 * career kit as they go. Replaces the old Acing Job Interviews plan.
 * "Find my level" placement is on (PLACEMENT_TRACKS).
 */
const track: OriginalTrackDef = {
  slug: 'get-hired-get-ahead',
  title: 'Get Hired, Get Ahead',
  category: 'Career',
  format: 'focused',
  description: 'Land your first job and grow in it: skills, portfolio, CV, cover letter, LinkedIn, networking, interviews, offers, and your first year at work.',
  levels: [
    {
      level: 1,
      slug: 'how-to-get-noticed',
      title: 'How to Get Noticed by Employers',
      subtitle: 'Clinton Gets Noticed: from "I have no experience" to an interview invitation',
      shortDescription:
        'Find the skills you already have, build proof without a job, and write a CV, cover letter and LinkedIn profile that recruiters actually read.',
      description:
        "\"So what can you do?\" At the careers fair, Clinton says, \"Well, I don't have any experience yet...\" and watches the recruiter's eyes glaze over. Follow Clinton, a final-year Computer Science student in Eugene, Oregon, as he discovers the skills he already has, builds a real project for his mum's savings group, and turns it all into a one-page CV, a cover letter the recruiter quotes back to him, and a LinkedIn profile that gets found. His mentor, Miracle, hires people for a living, so you see every step from the other side of the desk. As you go, you build your own career kit in your own words, with advice that works wherever you live. Ten-minute lessons, made for your phone.",
      startingPoint: 'Students, graduates, and anyone looking for their first job or their next one. No experience needed, really.',
      endOutcome:
        'Apply with an honest, complete career kit: a skills inventory with proof, a portfolio piece, a tailored one-page CV, a specific cover letter and a professional LinkedIn profile.',
      outcomes: [
        'Find and prove the skills you already have',
        'Build a portfolio piece without work experience',
        'Write a one-page CV with achievement bullets',
        'Write a cover letter that says why them and why you',
        'Build a LinkedIn profile recruiters find and trust',
      ],
      skills: ['Job search', 'CV writing', 'Cover letters', 'LinkedIn', 'Portfolio', 'Transferable skills'],
      thumbnailUrl: '/originals/how-to-get-noticed.jpg',
      upcomingUnits: 0,
      units: [n01, n02, n03, n04, n05],
    },
    {
      level: 2,
      slug: 'how-to-get-hired',
      title: 'How to Get Hired',
      subtitle: 'Clinton Gets Hired: from the job nobody posted to "You\'re hired"',
      shortDescription:
        'Find jobs that are never advertised, network when you know nobody, win an internship, answer interview questions calmly, bounce back from a no and negotiate your offer.',
      description:
        "Same twelve adverts, every night. Then Clinton learns that his mentor's team hired three graduates last year, and none of those jobs were ever posted. Follow Clinton through the last three months before graduation: messaging people he barely knows, landing a part-time role at a Portland start-up that never advertised, preparing for the interview at Penny Pay, handling the rejection that hurts most, and negotiating the offer honestly. Miracle hires people for a living, so you see every step from the other side of the table. As you go, you build your own job-search kit: a network map, an internship plan, a story bank, a resilience plan and an offer checklist. Ten-minute lessons, made for your phone.",
      startingPoint: 'Anyone with a CV ready (or nearly), looking for a first job, an internship or their next role. How to Get Noticed by Employers helps, but isn\'t required.',
      endOutcome:
        'Find and win roles through people as well as adverts, give calm, true interview answers, recover from rejection, and negotiate an offer politely and well.',
      outcomes: [
        'Find jobs that are never advertised',
        'Network from zero with advice requests and follow-ups',
        'Win an internship and stand out in it',
        'Answer interview questions with true STAR stories',
        'Bounce back from rejection and negotiate an offer',
      ],
      skills: ['Networking', 'Job search', 'Internships', 'Interviews', 'Resilience', 'Negotiation'],
      thumbnailUrl: '/originals/how-to-get-hired.jpg',
      upcomingUnits: 0,
      units: [h01, h02, h03, h04, h05],
    },
    {
      level: 3,
      slug: 'how-to-get-ahead-at-work',
      title: 'How to Get Ahead at Work',
      subtitle: 'Clinton\'s First Year: from the new person to the one they can\'t do without',
      shortDescription:
        'Handle your first 90 days, become more valuable, ask for a promotion, build a career plan, and change direction without starting from zero.',
      description:
        "Day one at Penny Pay. The senior developer next to Clinton says four words all morning: \"The docs are there.\" Follow Clinton through his first year in a real job: a 90-day plan, his first bug in production, learning what \"valuable\" actually means, asking for a promotion too early and hearing \"not yet\", building a career plan, and discovering he might want a different role altogether. His manager, Naomi, is direct and fair, and his mentor, Miracle, now leads a team of her own. As you go, you build your own career-growth kit: a first-90-days kit, an impact record, a promotion case, a career plan and a change strategy. Ten-minute lessons, made for your phone.",
      startingPoint: 'Anyone in their first years of a job, starting a new role, or ready for the next step. How to Get Hired helps, but isn\'t required.',
      endOutcome:
        'Start any role well, show your impact, make a clear case for promotion, plan your career, and change direction strategically.',
      outcomes: [
        'Make and use a 30-60-90 plan in a new role',
        'Find the work that matters and record your impact',
        'Build a promotion case and handle a "not yet"',
        'Write a one-page career development plan',
        'Test and make a career change safely',
      ],
      skills: ['Onboarding', 'Workplace skills', 'Career growth', 'Promotion', 'Career planning', 'Career change'],
      thumbnailUrl: '/originals/how-to-get-ahead-at-work.jpg',
      upcomingUnits: 0,
      units: [a01, a02, a03, a04, a05],
    },
  ],
};

export default track;
