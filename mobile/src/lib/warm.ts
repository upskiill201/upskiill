/** Gets the rest of the app ready while the learner looks at the map, so nothing they tap has to load. */
import { useNavigation } from 'expo-router';
import { useEffect } from 'react';
import { useSWRConfig } from 'swr';
import { api } from './api';
import { LIST as NOTICES } from './notices';
import { shopKeys } from './shop';

const TABS = ['leagues', 'quests', 'friends', 'you'] as const;
/** The map draws and settles first. */
const AFTER_MS = 900;
/** One at a time, with room between for a finger. */
const APART_MS = 450;

/** Builds the other tabs behind the map, then asks for the pages people open next. `ready`: the map is up. */
export function useWarmUp(ready: boolean): void {
  const nav = useNavigation<{ preload: (name: string) => void }>();
  const { mutate } = useSWRConfig();
  useEffect(() => {
    if (!ready) return;
    const jobs = [
      ...TABS.map((name) => () => nav.preload(name)),
      // Whatever was saved last time is already on screen the moment they open; this makes it today's.
      ...[shopKeys.catalog(), NOTICES].map((key) => () => void mutate(key, api(key), { revalidate: false }).catch(() => undefined)),
    ];
    const timers = jobs.map((job, i) => setTimeout(job, AFTER_MS + i * APART_MS));
    return () => timers.forEach(clearTimeout);
  }, [ready, nav, mutate]);
}
