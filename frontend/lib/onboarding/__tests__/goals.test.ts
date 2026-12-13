import fs from 'fs';
import path from 'path';
import { ALL_GOAL_IDS, GOALS_BY_TOPIC, GENERIC_GOALS, defaultGoalFor, goalById, goalsForTopic } from '../goals';

describe('onboarding goals per topic', () => {
  it('gives every topic exactly 4 goals', () => {
    for (const [topic, goals] of Object.entries(GOALS_BY_TOPIC)) {
      expect([topic, goals.length]).toEqual([topic, 4]);
    }
    expect(GENERIC_GOALS).toHaveLength(4);
  });

  it('never reuses an id', () => {
    expect(new Set(ALL_GOAL_IDS).size).toBe(ALL_GOAL_IDS.length);
  });

  it('pre-selects the obvious goal for the topic', () => {
    expect(defaultGoalFor('Personal Finance').label).toBe('Get rich');
    expect(defaultGoalFor('Coding').label).toBe('Land a job in tech');
    expect(goalsForTopic('Personal Finance').map((g) => g.label)).toContain('Invest for my future');
  });

  it('falls back to the generic goals for an unknown topic', () => {
    expect(goalsForTopic('Cooking')).toBe(GENERIC_GOALS);
    expect(goalsForTopic(undefined)).toBe(GENERIC_GOALS);
  });

  it('still knows the goals saved before topics', () => {
    expect(goalById('money')?.phrase).toBe('take control of your money');
  });

  it('matches the server list, so every goal can be saved', () => {
    const server = fs.readFileSync(
      path.join(__dirname, '../../../../backend/src/user-onboarding/onboarding-goals.ts'),
      'utf8',
    );
    for (const id of ALL_GOAL_IDS) expect([id, server.includes(`'${id}':`)]).toEqual([id, true]);
  });
});
