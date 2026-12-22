import { useEventListener } from 'expo';
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { Glyph } from '~/components/Glyph';
import { PressFace } from '~/components/PressFace';
import { InlineText } from '~/components/RichText';
import { Txt } from '~/components/Txt';
import type { Card } from '~/lib/lesson';
import { color } from '~/theme/tokens';

/** Continue opens when the video ends, or after this long for anyone who'd rather move on. */
const GRACE_MS = 20_000;

export function VideoCard({ card, onDone }: { card: Extract<Card, { kind: 'video' }>; onDone: () => void }) {
  const { startSec = 0, endSec } = card;
  const player = useVideoPlayer({ uri: card.url, useCaching: true }, (p) => {
    p.currentTime = startSec;
    p.timeUpdateEventInterval = 0.5;
    p.play();
  });
  useEventListener(player, 'playToEnd', onDone);
  useEventListener(player, 'timeUpdate', ({ currentTime }) => {
    if (endSec === undefined || currentTime < endSec) return;
    player.pause();
    onDone();
  });
  useEffect(() => {
    const t = setTimeout(onDone, GRACE_MS);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <View style={styles.stack}>
      {/* As a texture, or Android would leave the corners square and tear while cards slide. */}
      <VideoView player={player} style={styles.video} contentFit="contain" surfaceType="textureView" />
      {card.caption && <InlineText text={card.caption} size={16} tone={color.textSecondary} />}
    </View>
  );
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function AudioCard({ card }: { card: Extract<Card, { kind: 'audio' }> }) {
  const { startSec = 0, endSec } = card;
  const player = useAudioPlayer(card.url);
  const status = useAudioPlayerStatus(player);
  const end = endSec ?? status.duration;
  const length = Math.max(0, end - startSec);

  // A lesson someone chose to listen to plays even with the ringer switched off.
  useEffect(() => {
    void setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'doNotMix' }).catch(() => undefined);
    return () => void setAudioModeAsync({ playsInSilentMode: false, interruptionMode: 'mixWithOthers' }).catch(() => undefined);
  }, []);
  const at = Math.max(0, status.currentTime - startSec);

  useEffect(() => {
    if (startSec > 0 && status.isLoaded && status.currentTime < startSec) void player.seekTo(startSec);
  }, [player, startSec, status.isLoaded, status.currentTime]);
  useEffect(() => {
    if (endSec !== undefined && status.playing && status.currentTime >= endSec) player.pause();
  }, [player, endSec, status.playing, status.currentTime]);

  const toggle = () => {
    if (status.playing) return player.pause();
    if (end > 0 && status.currentTime >= end - 0.3) void player.seekTo(startSec);
    player.play();
  };
  return (
    <View style={styles.stack}>
      <View style={styles.audio}>
        <PressFace face={color.brand} lip={color.brandDeep} radius={18} label={status.playing ? 'Pause' : 'Play'} onPress={toggle} style={styles.play}>
          {status.playing ? (
            <View style={styles.pause}>
              <View style={styles.pauseBar} />
              <View style={styles.pauseBar} />
            </View>
          ) : (
            <Glyph name="play" size={30} color={color.white} />
          )}
        </PressFace>
        <View style={styles.flex}>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${length > 0 ? Math.min(100, (at / length) * 100) : 0}%` }]} />
          </View>
          <Txt size={13} weight="bold" color={color.textSecondary}>
            {clock(at)} / {clock(length)}
          </Txt>
        </View>
      </View>
      {card.caption && <InlineText text={card.caption} size={17} />}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, gap: 6 },
  stack: { gap: 12 },
  video: { width: '100%', aspectRatio: 16 / 9, borderRadius: 18, overflow: 'hidden', backgroundColor: color.ink },
  audio: { flexDirection: 'row', alignItems: 'center', gap: 16, borderRadius: 20, backgroundColor: color.band, padding: 16 },
  play: { width: 64, height: 60, alignItems: 'center', justifyContent: 'center' },
  pause: { flexDirection: 'row', gap: 6 },
  pauseBar: { width: 7, height: 24, borderRadius: 3, backgroundColor: color.white },
  track: { height: 10, borderRadius: 5, backgroundColor: color.border, overflow: 'hidden' },
  fill: { height: 10, borderRadius: 5, backgroundColor: color.brand },
});
