import { actOf, soundFor, placeOf, plainPlan, whenOf, wordsOf, type Notice } from '../notices';

const n = (o: Partial<Notice>): Notice => ({ id: '1', type: 'SYSTEM', title: null, body: null, isRead: false, createdAt: new Date().toISOString(), actor: null, ...o });

test('every place the server sends learners opens in the app', () => {
  expect(placeOf('/dashboard')).toBe('/');
  expect(placeOf('/dashboard?tey=d1')).toBe('/');
  expect(placeOf('/dashboard/network/duel/d9')).toEqual({ pathname: '/duel/[id]', params: { id: 'd9' } });
  expect(placeOf('/dashboard/network?squad=ab%2Dc')).toEqual({ pathname: '/squad', params: { code: 'ab-c' } });
  expect(placeOf('/dashboard/community/money/p/p1')).toEqual({ pathname: '/post/[id]', params: { id: 'p1' } });
  expect(placeOf('/dashboard/u/u7')).toEqual({ pathname: '/u/[id]', params: { id: 'u7' } });
  expect(placeOf('/dashboard/help/t1')).toEqual({ pathname: '/help/[id]', params: { id: 't1' } });
  expect(placeOf('/learn/c1/section/2?lesson=l9&tey=d1')).toEqual({ pathname: '/lesson/[courseId]/[lessonId]', params: { courseId: 'c1', lessonId: 'l9' } });
  expect(placeOf('/learn/c1/unlock')).toBe('/');
  expect(placeOf('/dashboard/profile?avatar=1')).toBe('/edit-profile');
  expect(placeOf('/dashboard/profile#invite')).toBe('/people');
});

test('nothing leads out to the website or its prices', () => {
  for (const url of ['/pro/billing/update-card', '/pro?renew=1', '/start', 'https://evil.example/x', '//evil.example', null, undefined]) expect(placeOf(url)).toBeNull();
});

test('people lead with their name, Tey leads with the news', () => {
  const actor = { id: 'a', fullName: 'Ana Cruz', avatarUrl: null };
  expect(wordsOf(n({ type: 'POST_LIKE', actor, title: 'My first budget' }))).toEqual({ headline: 'Ana Cruz liked your post', detail: 'My first budget' });
  expect(wordsOf(n({ type: 'TEY_STREAK_AT_RISK', title: 'Streak', body: 'One lesson keeps your 9 days alive.' }))).toEqual({ headline: 'One lesson keeps your 9 days alive.', detail: null });
  expect(wordsOf(n({ type: 'TEY_LEAGUE_PASSED', title: 'Sam passed you', body: "You're #4 now." }))).toEqual({ headline: 'Sam passed you', detail: "You're #4 now." });
  expect(wordsOf(n({})).headline).toBe('News from Teyro');
});

test("the plan is never called by its website name, and other people's words are left alone", () => {
  expect(plainPlan('Your Pro needs a friend back')).toBe('Your plan needs a friend back');
  expect(plainPlan('Bring one back by Friday to keep Pro.')).toBe('Bring one back by Friday to keep your plan.');
  expect(plainPlan('5 friends are learning with you. Pro stays on.')).toBe('5 friends are learning with you. Your plan stays on.');
  expect(wordsOf(n({ type: 'TEY_COMMUNITY_POST', title: 'Pro tip for beginners' })).headline).toBe('Pro tip for beginners');
});

test('days are grouped by the calendar, not by hours', () => {
  const now = new Date(2026, 11, 17, 9);
  expect(whenOf(new Date(2026, 11, 17, 0, 5).toISOString(), now)).toBe('Today');
  expect(whenOf(new Date(2026, 11, 16, 23).toISOString(), now)).toBe('This week');
  expect(whenOf(new Date(2026, 11, 9).toISOString(), now)).toBe('Earlier');
});

describe('what to do about a notice', () => {
  const n = (type: string, over = {}) => ({ id: '1', type, title: 't', body: null, isRead: false, createdAt: '', actor: { id: 'u2', fullName: 'Ana', avatarUrl: null }, url: null, ...over });
  it('answers a request right there, and only when it knows who asked', () => {
    expect(actOf(n('TEY_BUDDY_REQUEST'))).toMatchObject({ kind: 'accept', who: 'u2' });
    expect(actOf(n('TEY_BUDDY_REQUEST', { actor: null }))).toBeNull();
  });
  it('takes them where the thing is done', () => {
    expect(actOf(n('TEY_DUEL_RECEIVED', { url: '/dashboard/network/duel/d1' }))).toEqual({ kind: 'go', label: 'Play', to: { pathname: '/duel/[id]', params: { id: 'd1' } } });
    expect(actOf(n('REPLY'))).toBeNull();
  });
  it('gives each kind its own sound', () => {
    expect(['TEY_LEAGUE_PASSED', 'TEY_STREAK_AT_RISK', 'TEY_BUDDY_REQUEST', 'TEY_SQUAD_GOAL_MET', 'REPLY', 'TEY_REACH'].map(soundFor)).toEqual(['noteLeague', 'noteStreak', 'noteFriend', 'noteReward', 'noteTalk', 'noteTey']);
  });
});
