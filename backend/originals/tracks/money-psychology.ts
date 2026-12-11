import type { OriginalTrackDef } from '../../src/originals/originals-authoring.types';
import u01 from './money-psychology/u01';
import u02 from './money-psychology/u02';
import u03 from './money-psychology/u03';
import u04 from './money-psychology/u04';
import u05 from './money-psychology/u05';
import u06 from './money-psychology/u06';
import u07 from './money-psychology/u07';
import u08 from './money-psychology/u08';
import u09 from './money-psychology/u09';
import u10 from './money-psychology/u10';

/**
 * Money Psychology: Why You're Not Rich Yet (founder, 2026-12-11). Why money
 * success is mostly behaviour, told through Maya Collins, her great-aunt Nora's
 * money notebook, and Victor, the star fund manager who went broke. Every
 * lesson ends on a real money move. 10 chapters × 10 lessons (short format).
 * HOT course (frontend/lib/courses/hot.ts keys on the level slug).
 * Outline and voice guide: docs/originals/money-psychology-outline.md.
 */
const track: OriginalTrackDef = {
  slug: 'money-psychology',
  title: `Money Psychology: Why You're Not Rich Yet`,
  category: 'Personal Finance',
  format: 'short',
  description:
    `It isn't your salary. It's how you behave with money. Short, story-led lessons on luck, risk, greed, fear, time and "enough", and the habits that quietly make people wealthy.`,
  levels: [
    {
      level: 1,
      slug: 'money-psychology',
      title: `Money Psychology: Why You're Not Rich Yet`,
      thumbnailUrl: '/originals/money-psychology.jpg',
      subtitle: `It's not your salary. It's how you behave with money.`,
      shortDescription:
        `A school caretaker left $2.4 million. A star fund manager went broke. Learn the money behaviours that made the difference, and how to make them yours.`,
      description:
        `Maya has just had her first real raise when her great-aunt Nora dies. Nora cleaned a school for 38 years and drove a 14-year-old car, yet she left $2.4 million, and a notebook of money notes that keeps coming back to Victor, a boy from her school who became a star fund manager and lost everything. Follow Maya as she reads the notebook, meets Victor, and makes Nora's choices in her own life. You'll learn why doing well with money has less to do with how smart you are and more to do with how you behave: with luck and risk, with "enough", with time, with your ego and with fear. Every lesson ends with one money move to make that day.`,
      startingPoint: `Anyone who earns money and wonders why it never seems to add up. No finance knowledge needed.`,
      endOutcome: `Write your own money rules, and behave with money in the quiet, patient way that builds real wealth.`,
      outcomes: [
        `See why smart, well-paid people still end up broke`,
        `Know your "enough" and never risk what you need for what you want`,
        `Let compounding and time do the heavy lifting`,
        `Build room for error so a bad year can't knock you out`,
        `Ignore the noise, the hype and the doom that make people panic`,
      ],
      skills: ['Money mindset', 'Saving', 'Long-term investing', 'Risk', 'Behavioural finance', 'Financial independence'],
      upcomingUnits: 0,
      units: [u01, u02, u03, u04, u05, u06, u07, u08, u09, u10],
    },
  ],
};

export default track;
