/** Asking a code web view for something and waiting for its answer. */
import type { EngineCommand, EngineEvent } from './protocol';

export class EngineGone extends Error {}

export interface Link {
  /** Resolves null when there was no answer in time: whatever it was doing is stuck. */
  ask: <T>(command: EngineCommand, ms: number) => Promise<T | null>;
  hear: (e: EngineEvent) => void;
  /** Everything still waiting is told the view is gone. */
  drop: () => void;
}

export function createLink(send: (id: number, command: EngineCommand) => void): Link {
  let nextId = 1;
  const waiting = new Map<number, { done: (ok: boolean, result: unknown) => void; gone: () => void }>();
  return {
    ask: <T>(command: EngineCommand, ms: number) =>
      new Promise<T | null>((resolve, reject) => {
        const id = nextId++;
        const end = (f: () => void) => () => {
          clearTimeout(timer);
          waiting.delete(id);
          f();
        };
        const timer = setTimeout(
          end(() => resolve(null)),
          ms,
        );
        waiting.set(id, {
          done: (ok, result) => end(() => (ok ? resolve(result as T) : reject(new Error((result as { message?: string } | null)?.message ?? 'The code engine failed'))))(),
          gone: end(() => reject(new EngineGone('The code engine closed'))),
        });
        send(id, command);
      }),
    hear: (e) => {
      if (e.type === 'answer') waiting.get(e.id)?.done(e.ok, e.result);
    },
    drop: () => [...waiting.values()].forEach((w) => w.gone()),
  };
}
