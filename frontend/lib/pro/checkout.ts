/**
 * Sending a card so that a bad connection can't break it. Every request here
 * carries the attempt's id and the server answers a repeat with the first
 * one's result, so asking again never tries the card twice.
 */
import { proApi, ProApiError, type CheckoutResult, type ProStatus } from './api';

type SubscribeBody = Parameters<typeof proApi.subscribe>[0];

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** No answer at all, or one from in between (a restart, a gateway), not from checkout. */
export function isConnectionProblem(err: unknown): boolean {
  if (!(err instanceof ProApiError)) {
    return err instanceof TypeError || ['AbortError', 'TimeoutError'].includes((err as { name?: string } | null)?.name ?? '');
  }
  // Checkout's own errors carry a word as their code; a gateway's is just the number.
  return err.status >= 500 && /^\d+$/.test(err.code);
}

const CONNECTION_MESSAGE =
  "We lost the connection before we heard back, so we can't tell yet if it went through. Check your internet and try again. We won't start it twice.";

/** Runs a repeatable request until it gets a real answer or the pauses run out. */
async function persist<T>(run: () => Promise<T>, pauses: number[]): Promise<T> {
  for (let i = 0; ; i++) {
    try {
      return await run();
    } catch (err) {
      if (!isConnectionProblem(err)) throw err;
      if (i >= pauses.length) throw new ProApiError(CONNECTION_MESSAGE, 0, 'CONNECTION_LOST', {});
      await wait(pauses[i]);
    }
  }
}

/**
 * Finishes the checkout, giving a slow bank check time to land (founder,
 * 2026-12-14: a learner must never be told a trial started when it didn't,
 * and never be told it failed when the bank is still deciding).
 */
export async function finalizeWithPatience(attemptId: string, pauses = [1500, 3000, 3000, 3000]): Promise<ProStatus> {
  for (let i = 0; ; i++) {
    try {
      return await persist(() => proApi.finalize(attemptId), [1000, 2000, 4000]);
    } catch (err) {
      if (!(err instanceof ProApiError) || err.code !== 'CARD_CHECK_PENDING' || i >= pauses.length) throw err;
      await wait(pauses[i]);
    }
  }
}

export type SubmitOutcome =
  /** Pro is on. */
  | { kind: 'on'; status: ProStatus; trial: boolean }
  /** The bank wants a word (3-D Secure), or a payment needs confirming. */
  | { kind: 'next'; result: CheckoutResult };

/** Sends the card and says what's left to do. */
export async function submitCard(body: SubscribeBody): Promise<SubmitOutcome> {
  try {
    const result = await persist(() => proApi.subscribe(body), [800, 1500, 3000, 5000]);
    if (result.status !== 'succeeded') return { kind: 'next', result };
    // The answer already says Pro is on: no second trip to ask.
    if (result.access?.isPro) return { kind: 'on', status: result.access, trial: result.trial };
    return { kind: 'on', status: await finalizeWithPatience(body.attemptId), trial: result.trial };
  } catch (err) {
    if (err instanceof ProApiError) {
      // The card passed and the last step is still landing: wait for it.
      if (err.code === 'CARD_CHECK_PENDING') {
        return { kind: 'on', status: await finalizeWithPatience(body.attemptId), trial: body.expectTrial };
      }
      // An earlier press worked and its answer got lost.
      if (err.code === 'ALREADY_PRO') {
        const status = await persist(() => proApi.status(), [800, 1500]);
        if (status.isPro) return { kind: 'on', status, trial: status.status === 'TRIALING' };
      }
    }
    throw err;
  }
}
