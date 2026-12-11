import { renderTrialCampaignEmail, TRIAL_CAMPAIGN_STEPS, type TrialCampaignData } from './trial-campaign.template';

const base: TrialCampaignData = {
  firstName: 'Ada',
  step: 1,
  group: 'stuck',
  courseName: 'Make Money Work for You',
  chapters: ['Read the Numbers', 'Pay Yourself First', 'The Tax Game', 'Mind Your Own Business', 'Make Deals', 'Grow It'],
  nextLessonTitle: 'Assets vs liabilities',
  goalPhrase: 'take control of your money',
  streakDays: 1,
  streakEndsTonight: true,
  lessonsDone: 0,
  benefits: ['Every course on Teyro', 'As many lessons a day as you want'],
  trialDays: 7,
  ctaUrl: 'https://teyro.app/onboarding?resume=1&utm_campaign=trial-d1',
  unsubscribeUrl: 'https://teyro.app/u/x',
  preferencesUrl: 'https://teyro.app/p/x',
};

describe('renderTrialCampaignEmail', () => {
  it.each(TRIAL_CAMPAIGN_STEPS.flatMap((step) => (['stuck', 'free'] as const).map((group) => [step, group] as const)))(
    'step %s (%s) renders a subject, the button and the unsubscribe link',
    (step, group) => {
      const r = renderTrialCampaignEmail({ ...base, step, group });
      expect(r.subject.length).toBeGreaterThan(5);
      expect(r.html).toContain(base.ctaUrl);
      expect(r.html).toContain('https://teyro.app/u/x');
      expect(r.html).not.toMatch(/undefined|null|NaN/);
    },
  );

  it('only talks about a streak the learner really has', () => {
    const none = { ...base, streakDays: 0, streakEndsTonight: false };
    for (const step of TRIAL_CAMPAIGN_STEPS) {
      const r = renderTrialCampaignEmail({ ...none, step });
      expect(`${r.subject} ${r.html}`).not.toMatch(/-day streak|streak goes out|flickering/);
    }
    expect(renderTrialCampaignEmail({ ...base, step: 2 }).subject).toBe('Your streak goes out at midnight');
  });

  it('carries the offer on the last email only', () => {
    const offer = { percentOff: 30, endsAt: 'Fri, Dec 18' };
    for (const step of TRIAL_CAMPAIGN_STEPS.filter((s) => s !== 6)) {
      expect(renderTrialCampaignEmail({ ...base, step, offer }).html).not.toContain('30% off');
    }
    const last = renderTrialCampaignEmail({ ...base, step: 6, offer });
    expect(last.html).toContain('30% off your first year');
    expect(last.subject).toContain('gift');
    expect(renderTrialCampaignEmail({ ...base, step: 6 }).html).not.toContain('% off');
  });

  it('shows the real chapters, and how many more', () => {
    const r = renderTrialCampaignEmail({ ...base, step: 3 });
    expect(r.html).toContain('Chapter 1: Read the Numbers');
    expect(r.html).toContain('Chapter 5: Make Deals');
    expect(r.html).toContain('And 1 more chapter after that.');
  });

  it('only ever asks for the free trial, never Mobile Money', () => {
    for (const step of TRIAL_CAMPAIGN_STEPS) {
      for (const group of ['stuck', 'free'] as const) {
        expect(renderTrialCampaignEmail({ ...base, step, group }).html).not.toMatch(/mobile money/i);
      }
    }
  });

  it('escapes course text', () => {
    const r = renderTrialCampaignEmail({ ...base, courseName: '<script>x</script>', step: 4 });
    expect(r.html).not.toContain('<script>');
  });
});
