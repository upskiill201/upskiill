import { ApiError, OfflineError } from '../api';
import { flushOutbox, keepForLater, readOutbox, resetOutbox } from '../outbox';

const mockApi = jest.fn();
jest.mock('../api', () => ({ ...jest.requireActual('../api'), api: (...a: unknown[]) => mockApi(...a) }));
const mockDisk = new Map<string, string>();
jest.mock('../storage', () => ({ storage: { get: (k: string) => mockDisk.get(k) ?? null, set: (k: string, v: string) => mockDisk.set(k, v), remove: (k: string) => mockDisk.delete(k), clear: () => mockDisk.clear() } }));

const item = (id: string) => ({ courseId: `c-${id}`, body: { lessonId: id } });

beforeEach(() => {
  mockApi.mockReset();
  mockDisk.clear();
  resetOutbox();
});

describe('outbox', () => {
  it('keeps a lesson until the server has it', async () => {
    keepForLater(item('a'));
    mockApi.mockRejectedValueOnce(new OfflineError());
    expect(await flushOutbox()).toEqual([]);
    expect(readOutbox()).toHaveLength(1);
    mockApi.mockResolvedValueOnce({});
    expect(await flushOutbox()).toEqual(['c-a']);
    expect(readOutbox()).toHaveLength(0);
  });

  it('keeps it through an expired session, drops it when refused for good', async () => {
    keepForLater(item('a'));
    mockApi.mockRejectedValueOnce(new ApiError('', 401, null));
    await flushOutbox();
    expect(readOutbox()).toHaveLength(1);
    mockApi.mockRejectedValueOnce(new ApiError('', 403, null)).mockResolvedValueOnce({});
    keepForLater(item('b'));
    expect(await flushOutbox()).toEqual(['c-a', 'c-b']);
    expect(readOutbox()).toHaveLength(0);
  });

  it('holds one result per lesson', () => {
    keepForLater(item('a'));
    keepForLater(item('a'));
    expect(readOutbox()).toHaveLength(1);
  });
});
