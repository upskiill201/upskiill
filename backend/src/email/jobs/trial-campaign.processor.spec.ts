import { processTrialCampaignEmail, trialCampaignUrl } from './trial-campaign.processor';
import { trialCampaignState } from '../../common/trial-campaign.util';
import { getOrCreateExitOffer } from '../../pro/exit-offer';

jest.mock('../../common/trial-campaign.util', () => ({ trialCampaignState: jest.fn() }));
jest.mock('../../pro/exit-offer', () => ({ getOrCreateExitOffer: jest.fn() }));

const learner = {
  eligible: true as const,
  group: 'stuck' as const,
  user: { id: 'u1', email: 'ada@example.com', firstName: 'Ada', createdAt: new Date(), offsetMinutes: 0 },
  course: { id: 'c1', title: 'Make Money Work for You', chapters: ['Read the Numbers'], nextLessonTitle: 'Assets' },
  goalPhrase: 'take control of your money',
  streakDays: 1,
  streakEndsTonight: false,
  lessonsDone: 0,
};

function setup() {
  const dispatch = { dispatch: jest.fn(async (input: any) => { input.render(); return { sent: true, providerMessageId: 'm1' }; }) };
  const unsubscribe = { buildUnsubscribeUrl: jest.fn(() => 'u'), buildPreferencesUrl: jest.fn(() => 'p') };
  const prisma = { user: { findUnique: jest.fn(async () => ({ timezone: 'UTC' })) } };
  const job = (step: number) => ({ id: 'j', userId: 'u1', payload: { step, via: 'signup' } }) as any;
  const run = (step: number) => processTrialCampaignEmail(prisma as any, dispatch as any, unsubscribe as any, job(step));
  return { dispatch, run };
}

describe('processTrialCampaignEmail', () => {
  beforeEach(() => jest.clearAllMocks());

  it('falls silent once the learner is Pro (or otherwise out)', async () => {
    (trialCampaignState as jest.Mock).mockResolvedValue({ eligible: false, reason: 'ALREADY_PRO' });
    const { dispatch, run } = setup();
    await expect(run(2)).resolves.toEqual({ sent: false, skipReason: 'ALREADY_PRO' });
    expect(dispatch.dispatch).not.toHaveBeenCalled();
  });

  it('sends once per step, as a conversion email', async () => {
    (trialCampaignState as jest.Mock).mockResolvedValue(learner);
    const { dispatch, run } = setup();
    await expect(run(1)).resolves.toEqual({ sent: true });
    const input = dispatch.dispatch.mock.calls[0][0];
    expect(input.idempotencyKey).toBe('pro.trial-campaign:u1:1');
    expect(input.category).toBe('CONVERSION');
    expect(getOrCreateExitOffer).not.toHaveBeenCalled();
  });

  it('makes the exit offer on the last email only', async () => {
    (trialCampaignState as jest.Mock).mockResolvedValue(learner);
    (getOrCreateExitOffer as jest.Mock).mockResolvedValue({ offer: { percentOff: 30, expiresAt: new Date() }, created: true });
    const { dispatch, run } = setup();
    await run(6);
    expect(getOrCreateExitOffer).toHaveBeenCalledWith(expect.anything(), 'u1');
    expect(dispatch.dispatch.mock.calls[0][0].metadata.offer).toBe(true);
  });

  it('refuses a bad step', async () => {
    const { run } = setup();
    await expect(run(9)).resolves.toEqual({ sent: false, skipReason: 'BAD_PAYLOAD' });
  });

  it('sends the stuck back to their paywall and the rest to Pro', () => {
    expect(trialCampaignUrl('stuck', 3)).toContain('/continue?utm_source=email');
    expect(trialCampaignUrl('free', 3)).toContain('/pro?utm_source=email');
  });
});
