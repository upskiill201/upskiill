/** Moments that belong to the app, not to one screen. */
import type { Person } from '~/shared/network-types';
import { signal } from './signal';

/** Two people just became friends, wherever it happened. */
export const newFriend = signal<Person>();
/** A lesson is opening: the colour floods out from the tap, then `go` opens it underneath. */
export const dive = signal<{ x: number; y: number; go: () => void }>();
