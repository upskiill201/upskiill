/**
 * The sound engine. Every sound waits in memory as plain samples and starts
 * with the touch that asked for it; the layers of a song run on one clock.
 */
import { AppState, Platform } from 'react-native';
import { AudioContext, AudioManager, type AudioBuffer, type AudioBufferSourceNode, type GainNode } from 'react-native-audio-api';
import { Asset } from 'expo-asset';

let ctx: AudioContext | null = null;
let broken = false;

/** Null when this phone can't make sound: nothing in the app ever waits for it. */
export function engine(): AudioContext | null {
  if (ctx || broken) return ctx;
  try {
    // On top of the learner's own music, and quiet when the phone is on silent.
    if (Platform.OS === 'ios') AudioManager.setSystemOptions({ ios: { category: 'ambient', options: ['mixWithOthers'] } });
    ctx = new AudioContext();
  } catch {
    broken = true;
  }
  return ctx;
}

const calm = () => undefined;
AppState.addEventListener('change', (s) => {
  if (s === 'active') void ctx?.resume().catch(calm);
  else if (s === 'background') void ctx?.suspend().catch(calm);
});

/** Browsers hold sound back until the first touch. */
export function wake(): void {
  if (ctx?.state === 'suspended' && AppState.currentState !== 'background') void ctx.resume().catch(calm);
}

const loads = new Map<number, Promise<AudioBuffer | null>>();
export function load(file: number): Promise<AudioBuffer | null> {
  let p = loads.get(file);
  if (!p) {
    const c = engine();
    p = c ? c.decodeAudioData(Platform.OS === 'web' ? Asset.fromModule(file).uri : file).catch(() => null) : Promise.resolve(null);
    loads.set(file, p);
  }
  return p;
}
export const unload = (file: number) => loads.delete(file);

export interface Voice {
  source: AudioBufferSourceNode;
  gain: GainNode;
}
/** Plays samples now, or a moment from now. */
export function sound(buffer: AudioBuffer, o: { level?: number; rate?: number; wait?: number } = {}): Voice | null {
  const c = engine();
  if (!c) return null;
  wake();
  const source = c.createBufferSource();
  const gain = c.createGain();
  source.buffer = buffer;
  if (o.rate) source.playbackRate.value = o.rate;
  gain.gain.value = o.level ?? 1;
  source.connect(gain);
  gain.connect(c.destination);
  source.start(o.wait ? c.currentTime + o.wait : 0);
  return { source, gain };
}
