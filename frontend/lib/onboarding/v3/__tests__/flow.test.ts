import { AFTER_PAYWALL, STEP_INDEX, flowFor, losesProgress, nextOf, prevOf, progressFor } from '../flow';
import { topicOf } from '../lines';

describe('onboarding v3 flow', () => {
  it('starts like Duolingo: "I want to learn…" is the first question', () => {
    const ids = flowFor('start').map((s) => s.id);
    expect(ids.slice(0, 5)).toEqual(['welcome', 'learn', 'name', 'goal', 'experience']);
  });

  it('lets the experience answer pick the path: no separate "new or know some?" screen', () => {
    expect(flowFor('start').some((s) => (s.id as string) === 'path')).toBe(false);
    // Lesson 1 waits until the trial has started (2026-12-23): the promise leads to the gift.
    expect(nextOf('commit', 'start')).toBe('chest');
    expect(prevOf('chest', 'start')).toBe('commit');
    // Anyone still parked on a step that left the flow goes forward, never to the splash.
    expect(nextOf('lesson-intro', 'start')).toBe('chest');
    expect(nextOf('taste-done', 'start')).toBe('chest');
    // Accounts and HQ store step numbers: they must not move.
    expect(STEP_INDEX.chest).toBe(18);
    expect(STEP_INDEX.paywall).toBe(23);
    expect(nextOf('commit', 'placement')).toBe('placement-intro');
    expect(flowFor('placement').some((s) => ['lesson-intro', 'lesson', 'taste-done'].includes(s.id))).toBe(false);
    expect(nextOf('placement', 'placement')).toBe('chest');
    expect(prevOf('chest', 'placement')).toBe('placement');
  });

  it('has no app-style screens: this is a web app (2026-12-23)', () => {
    for (const path of ['start', 'placement'] as const) {
      const ids = flowFor(path).map((s) => s.id);
      for (const gone of ['splash', 'intro', 'projection', 'install'] as const) {
        expect(ids).not.toContain(gone);
        // Someone parked there still moves forward.
        expect(ids).toContain(nextOf(gone, path));
      }
    }
    expect(nextOf('splash', undefined)).toBe('welcome');
    expect(nextOf('install', 'start')).toBe('enter');
  });

  it('asks nothing between signup and the paywall but the plan (2026-12-23)', () => {
    for (const path of ['start', 'placement'] as const) {
      const ids = flowFor(path).map((s) => s.id);
      expect(nextOf('save', path)).toBe('plan');
      expect(nextOf('plan', path)).toBe('paywall');
      expect(nextOf('name', path)).toBe('goal');
      expect(prevOf('goal', path)).toBe('name');
      expect(ids.slice(-4)).toEqual([...AFTER_PAYWALL, 'enter']);
      expect(nextOf('character', path)).toBe('class');
      expect(nextOf('class', path)).toBe('source');
      expect(nextOf('source', path)).toBe('enter');
    }
    expect(STEP_INDEX.source).toBe(5);
    expect(STEP_INDEX.character).toBe(20);
  });

  it('never walks a step from the other path', () => {
    expect(flowFor('start').some((s) => s.branch === 'placement')).toBe(false);
    expect(flowFor('placement').some((s) => s.branch === 'start')).toBe(false);
  });

  it('moves the bar forward on every step, from a head start', () => {
    const flow = flowFor('start');
    const values = flow.map((s) => progressFor(s.id, 'start'));
    expect(values[0]).toBeGreaterThan(0);
    values.slice(1).forEach((v, i) => expect(v).toBeGreaterThan(values[i]));
    expect(values[values.length - 1]).toBe(1);
  });

  it('warns about leaving only once there is something real to lose', () => {
    expect(losesProgress('commit')).toBe(false);
    expect(losesProgress('taste-done')).toBe(true);
    expect(losesProgress('chest')).toBe(true);
    expect(losesProgress('save')).toBe(true);
    expect(losesProgress('plan')).toBe(false);
  });
});

describe('topicOf', () => {
  it('names what they are learning the way a person would', () => {
    expect(topicOf('Python for Beginners')).toBe('Python');
    expect(topicOf('Machine Learning for Beginners')).toBe('Machine Learning');
    expect(topicOf('AI at Work: Beginner')).toBe('AI at Work');
    expect(topicOf(undefined)).toBeUndefined();
  });
});
