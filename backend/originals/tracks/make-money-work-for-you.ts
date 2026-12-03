import type { OriginalTrackDef } from '../../src/originals/originals-authoring.types';
import u01 from './make-money-work-for-you/u01';
import u02 from './make-money-work-for-you/u02';
import u03 from './make-money-work-for-you/u03';
import u04 from './make-money-work-for-you/u04';
import u05 from './make-money-work-for-you/u05';
import u06 from './make-money-work-for-you/u06';
import u07 from './make-money-work-for-you/u07';
import u08 from './make-money-work-for-you/u08';
import u09 from './make-money-work-for-you/u09';
import u10 from './make-money-work-for-you/u10';

/**
 * Make Money Work for You — built only from Robert Kiyosaki's "Rich Dad Poor
 * Dad" (founder, 2026-11-03). The book's own story (Robert at nine, Mike, rich
 * dad, poor dad) told by a narrator; every lesson ends on a real money move.
 * The signature card is the money statement (kind: 'statement'): rich dad's
 * income statement and balance sheet, played move by move. 10 chapters × 10
 * lessons (short format). HOT course (frontend/lib/courses/hot.ts keys on the level slug).
 * Outline and voice guide: docs/originals/make-money-work-for-you-outline.md.
 */
const track: OriginalTrackDef = {
  slug: 'make-money-work-for-you',
  title: 'Make Money Work for You',
  category: 'Personal Finance',
  format: 'short',
  description:
    'The six money lessons from the best-selling personal finance book of all time, turned into short, practical lessons where you watch the money move.',
  levels: [
    {
      level: 1,
      slug: 'make-money-work-for-you',
      title: 'Make Money Work for You',
      subtitle: 'The six money lessons the rich teach their kids, and schools never do',
      shortDescription:
        'Stop working for money and start making it work for you: assets and liabilities, cash flow, the Rat Race and how to get out, from Robert Kiyosaki\'s Rich Dad Poor Dad.',
      description:
        'Built on the lessons of Robert Kiyosaki\'s Rich Dad Poor Dad. Two fathers, one rich and one poor, gave a nine-year-old boy opposite advice about money. You follow his story, make his choices before you find out what he did, and watch every decision move the numbers on a real income statement and balance sheet. Every lesson ends with one money move to make that day.',
      startingPoint: 'Anyone who earns money and wants to keep more of it. No finance knowledge needed: fifth-grade math will do.',
      endOutcome: 'Read your own money like rich dad did, build assets that pay you, and have a plan to get out of the Rat Race.',
      outcomes: [
        'Tell an asset from a liability, every time',
        'Read the story in any income statement and balance sheet',
        'Spot the Rat Race and the choices that keep people in it',
        'Start an asset column that pays you while you sleep',
      ],
      skills: ['Financial literacy', 'Cash flow', 'Assets and liabilities', 'Investing mindset', 'Money habits', 'Spotting opportunities'],
      upcomingUnits: 0,
      units: [u01, u02, u03, u04, u05, u06, u07, u08, u09, u10],
    },
  ],
};

export default track;
