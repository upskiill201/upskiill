import { proApi, ProApiError } from './api';
import { finalizeWithPatience, isConnectionProblem, submitCard } from './checkout';

const body = { plan: 'MONTHLY' as const, confirmationTokenId: 'ct', attemptId: 'a1', expectTrial: true };
const on = { isPro: true, status: 'TRIALING' } as never;
const err = (code: string, status = 409) => new ProApiError('x', status, code, {});

describe('sending a card', () => {
  // The pauses between tries, without the waiting.
  beforeEach(() => {
    jest.spyOn(globalThis, 'setTimeout').mockImplementation(((f: () => void) => {
      queueMicrotask(f);
      return 0;
    }) as never);
  });
  afterEach(() => jest.restoreAllMocks());

  it('resends the same attempt when the connection drops, and never a new one', async () => {
    const send = jest.spyOn(proApi, 'subscribe').mockRejectedValueOnce(new TypeError('Failed to fetch')).mockRejectedValueOnce(err('502', 502))
      .mockResolvedValue({ status: 'succeeded', trial: true, access: on } as never);
    const finalize = jest.spyOn(proApi, 'finalize');
    await expect(submitCard(body)).resolves.toMatchObject({ kind: 'on', trial: true });
    expect(send.mock.calls.map(([b]) => b.attemptId)).toEqual(['a1', 'a1', 'a1']);
    expect(finalize).not.toHaveBeenCalled();
  });
  it('a refusal is final: the card is not sent again', async () => {
    const send = jest.spyOn(proApi, 'subscribe').mockRejectedValue(err('PAYMENT_FAILED', 402));
    await expect(submitCard(body)).rejects.toMatchObject({ code: 'PAYMENT_FAILED' });
    expect(send).toHaveBeenCalledTimes(1);
  });
  it('says so plainly when it never hears back', async () => {
    jest.spyOn(proApi, 'subscribe').mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(submitCard(body)).rejects.toMatchObject({ code: 'CONNECTION_LOST', message: expect.not.stringContaining('fetch') });
  });
  it('waits when the card passed but the trial is still starting', async () => {
    jest.spyOn(proApi, 'subscribe').mockRejectedValue(err('CARD_CHECK_PENDING'));
    const fin = jest.spyOn(proApi, 'finalize').mockRejectedValueOnce(err('CARD_CHECK_PENDING')).mockResolvedValue(on);
    await expect(submitCard(body)).resolves.toMatchObject({ kind: 'on' });
    expect(fin).toHaveBeenCalledTimes(2);
  });
  it('"already on Pro" is good news', async () => {
    jest.spyOn(proApi, 'subscribe').mockRejectedValue(err('ALREADY_PRO'));
    jest.spyOn(proApi, 'status').mockResolvedValue(on);
    await expect(submitCard(body)).resolves.toMatchObject({ kind: 'on', trial: true });
  });
  it('hands bank checks back to the form', async () => {
    jest.spyOn(proApi, 'subscribe').mockResolvedValue({ status: 'requires_action', clientSecret: 's', trial: true } as never);
    await expect(submitCard(body)).resolves.toMatchObject({ kind: 'next', result: { clientSecret: 's' } });
  });
  it("checkout's own errors are answers, not connection problems", () => {
    expect(isConnectionProblem(err('PRO_CHECKOUT_ERROR', 503))).toBe(false);
    expect(isConnectionProblem(err('504', 504))).toBe(true);
    expect(isConnectionProblem(new DOMException('slow', 'TimeoutError'))).toBe(true);
  });
  it('stops asking on a refusal', async () => {
    const fin = jest.spyOn(proApi, 'finalize').mockRejectedValue(err('PAYMENT_FAILED', 402));
    await expect(finalizeWithPatience('a1')).rejects.toMatchObject({ code: 'PAYMENT_FAILED' });
    expect(fin).toHaveBeenCalledTimes(1);
  });
});
