import { TrialCampaignJourney, trialCampaignTimes } from './trial-campaign.journey';
import { trialCampaignAudience } from '../../common/trial-campaign.util';

jest.mock('../../common/trial-campaign.util', () => ({ trialCampaignAudience: jest.fn() }));

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const localHour = (d: Date, offset: number) => new Date(d.getTime() - offset * 60_000).getUTCHours();

describe('trialCampaignTimes', () => {
  it('sends email 1 an hour after sign-up and the rest on their days, at their local hours', () => {
    const start = new Date('2026-12-10T10:00:00Z');
    const t = trialCampaignTimes(start, -60); // UTC+1
    expect(t[1].getTime()).toBe(start.getTime() + HOUR);
    expect(localHour(t[2], -60)).toBe(19);
    expect(localHour(t[6], -60)).toBe(11);
    expect(Math.round((t[6].getTime() - t[3].getTime()) / DAY)).toBe(5);
  });

  it('never lands email 1 in the night', () => {
    const t = trialCampaignTimes(new Date('2026-12-10T23:30:00Z'), 0);
    expect(localHour(t[1], 0)).toBe(10);
    expect(t[2].getTime() - t[1].getTime()).toBeGreaterThan(12 * HOUR);
  });

  it('keeps the six emails in order', () => {
    for (const h of [0, 7, 9, 15, 20, 22]) {
      const t = trialCampaignTimes(new Date(Date.UTC(2026, 11, 10, h, 15)), 300);
      for (let s = 2; s <= 6; s++) expect(t[s as 2].getTime()).toBeGreaterThan(t[(s - 1) as 1].getTime());
    }
  });
});

describe('TrialCampaignJourney', () => {
  function setup(users: any[], startedIds: string[] = []) {
    const enqueue = jest.fn(async () => undefined);
    const prisma = {
      user: {
        findMany: jest.fn(async (q: any) =>
          q.where.id ? users.map((u) => ({ id: u.id, createdAt: u.createdAt, onboardingSession: null })) : users,
        ),
      },
      emailJob: { findMany: jest.fn(async () => startedIds.map((userId) => ({ userId }))) },
    };
    return { enqueue, journey: new TrialCampaignJourney(prisma as any, { enqueue } as any) };
  }
  const u = (id: string, createdAt: Date) => ({ id, email: `${id}@x.com`, createdAt, timezone: null, timezoneOffsetMinutes: 0 });

  beforeEach(() => (trialCampaignAudience as jest.Mock).mockResolvedValue({ eligible: true }));

  it('queues all 6 emails for a new sign-up, once', async () => {
    const now = new Date('2026-12-10T12:00:00Z');
    const { enqueue, journey } = setup([u('a', new Date(now.getTime() - 10 * 60_000))]);
    await expect(journey.startRecentSignups(now)).resolves.toBe(1);
    expect(enqueue).toHaveBeenCalledTimes(6);
    expect((enqueue.mock.calls as any[]).map((c) => c[0].dedupeKey)).toContain('pro.trial-campaign:a:6');
  });

  it('skips learners whose campaign already started, and anyone not eligible', async () => {
    (trialCampaignAudience as jest.Mock).mockResolvedValueOnce({ eligible: false, reason: 'ALREADY_PRO' });
    const now = new Date();
    const { enqueue, journey } = setup([u('a', now), u('b', now)], ['b']);
    await expect(journey.startRecentSignups(now)).resolves.toBe(0);
    expect(enqueue).not.toHaveBeenCalled();
  });

  it('a backfill dry run counts and queues nothing', async () => {
    const old = new Date('2026-11-01T00:00:00Z');
    const { enqueue, journey } = setup([u('a', old), u('b', old), u('c', old)]);
    const r = await journey.backfill({ dryRun: true, perDay: 2 });
    expect(r).toMatchObject({ eligible: 3, days: 2, queued: 0 });
    expect(r.sample[0].email).toBe('a***@x.com');
    expect(enqueue).not.toHaveBeenCalled();
  });

  it('the real backfill spreads first emails by the daily cap', async () => {
    const old = new Date('2026-11-01T00:00:00Z');
    const now = new Date('2026-12-10T09:00:00Z');
    const { enqueue, journey } = setup([u('a', old), u('b', old), u('c', old)]);
    const r = await journey.backfill({ dryRun: false, perDay: 2, now });
    expect(r.queued).toBe(3);
    const firsts = (enqueue.mock.calls as any[]).filter((c) => c[0].payload.step === 1).map((c) => c[0].dueAt.getTime());
    expect(firsts[2] - firsts[0]).toBeGreaterThanOrEqual(20 * HOUR);
  });
});
