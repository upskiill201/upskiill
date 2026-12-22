/** "Share" on a big moment: the card Teyro drew for it, and the Coins for showing it to someone. */
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SHARE_FORMATS, shareImagePath, shareUrl, type CreatedShareCard, type ShareCardRequest, type ShareFormat, type ShareReward } from '@/lib/share/types';
import { Art } from '~/components/Art';
import { Button } from '~/components/Button';
import { Problem, Switch } from '~/components/friends/Bits';
import { LoadFailed } from '~/components/LoadFailed';
import { Pill } from '~/components/Pill';
import { Sheet } from '~/components/Sheet';
import { Skeleton } from '~/components/Skeleton';
import { Txt } from '~/components/Txt';
import { ApiError, apiOrigin } from '~/lib/api';
import { haptic } from '~/lib/haptics';
import { useTry } from '~/lib/network';
import { makeCard, send, useSharedCard, wordsFor } from '~/lib/share';
import { play } from '~/lib/sounds';
import { lively } from '~/theme/motion';
import { color } from '~/theme/tokens';

export function ShareButton({ card, tone, label = 'Share' }: { card: ShareCardRequest; tone?: string; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Animated.View entering={lively(ZoomIn.delay(1200))}>
        <Pill quiet icon="share" tone={tone} label={label} onPress={() => setOpen(true)} />
      </Animated.View>
      <Sheet open={open} onClose={() => setOpen(false)} label="Share this">
        <Body ask={card} onClose={() => setOpen(false)} />
      </Sheet>
    </>
  );
}

function Body({ ask, onClose }: { ask: ShareCardRequest; onClose: () => void }) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [card, setCard] = useState<CreatedShareCard | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const [asked, setAsked] = useState(0);
  const [format, setFormat] = useState<ShareFormat>('story');
  const [reward, setReward] = useState<ShareReward | null>(null);
  const [sent, setSent] = useState(false);
  const { busy, problem, run } = useTry();
  const shared = useSharedCard();

  useEffect(() => {
    let live = true;
    makeCard(ask).then(
      (c) => live && setCard(c),
      (e: unknown) => live && setFailed(e instanceof ApiError && e.status === 400 ? e.message : "I couldn't make your card. Check your connection?"),
    );
    return () => {
      live = false;
    };
    // `asked` is another go.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asked]);

  if (failed)
    return (
      <LoadFailed
        line={failed}
        busy={false}
        onRetry={() => {
          setFailed(null);
          setAsked((n) => n + 1);
        }}
      />
    );

  // Everything but the picture needs this much, and the sheet stops at 86% of the screen.
  const short = height < 640;
  const tall = Math.round(Math.min(430, height * 0.44, height * 0.86 - insets.bottom - (short ? 300 : 350)));
  const url = (slug: string) => apiOrigin + shareImagePath(slug, format);
  const go = (c: CreatedShareCard) =>
    run('share', async () => {
      const out = await send({ picture: url(c.slug), name: `teyro-${c.slug}-${format}.png`, words: `${wordsFor(c)}\n${shareUrl(c.slug, apiOrigin)}` });
      if (!out) return;
      setSent(true);
      haptic.success();
      // It went out either way; only the Coins wait on the server.
      const r = await shared(c.slug).catch(() => null);
      if (!r) return;
      setReward(r);
      if (r.rewarded) play('coins');
    });
  const offered = !sent && card?.rewardAvailable;
  const note = reward?.rewarded
    ? `+${reward.coins} Coins added. Thanks for sharing!`
    : reward?.reason === 'DAILY_CAP'
      ? "You've had today's sharing Coins. Thanks for this one!"
      : sent
        ? 'Thanks for sharing!'
        : offered
          ? `Share it and get +${card.rewardCoins} Coins`
          : 'Show someone what you did.';
  return (
    <View style={styles.body}>
      <Switch
        options={[
          { id: 'story', label: SHARE_FORMATS.story.label },
          { id: 'square', label: SHARE_FORMATS.square.label },
        ]}
        value={format}
        onChange={setFormat}
      />
      <View style={[styles.stage, { height: tall }]}>{card ? <Picture key={format} url={url(card.slug)} format={format} tall={tall} /> : <Skeleton height={tall} width={Math.round((tall * 9) / 16)} radius={22} />}</View>
      <View style={styles.note} accessibilityLiveRegion="polite">
        {(reward?.rewarded || offered) && (
          <Animated.View key={reward ? 'got' : 'offer'} entering={lively(ZoomIn)}>
            <Art name="coin" size={30} />
          </Animated.View>
        )}
        <Txt size={16} weight="heavy" center color={reward?.rewarded ? color.correctInk : color.inkSoft}>
          {note}
        </Txt>
      </View>
      <Problem>{problem}</Problem>
      <View>
        {!(short && sent) && <Button label={sent ? 'Share again' : 'Share'} busy={busy !== null || !card} onPress={() => card && void go(card)} />}
        {(!short || sent) && <Button kind="quiet" label={sent ? 'Done' : 'Not now'} onPress={onClose} />}
      </View>
    </View>
  );
}

function Picture({ url, format, tall }: { url: string; format: ShareFormat; tall: number }) {
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const { width: w, height: h } = SHARE_FORMATS[format];
  const height = format === 'story' ? tall : Math.min(tall, 290);
  const width = Math.round((height * w) / h);
  return (
    <Animated.View entering={FadeIn.duration(180)} style={[styles.picture, { width, height }]}>
      {state === 'failed' ? (
        <View style={styles.lost}>
          <Txt size={15} weight="bold" center color={color.textSecondary}>
            The picture didn&apos;t load here. Your link will still show it.
          </Txt>
        </View>
      ) : (
        <>
          {state === 'loading' && <Skeleton height={height} width={width} radius={22} />}
          <Image source={url} style={StyleSheet.absoluteFill} contentFit="cover" transition={180} accessibilityLabel="Your card" onLoad={() => setState('ready')} onError={() => setState('failed')} />
        </>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  body: { gap: 12 },
  stage: { alignItems: 'center', justifyContent: 'center' },
  picture: { borderRadius: 22, overflow: 'hidden', backgroundColor: color.section },
  lost: { flex: 1, justifyContent: 'center', padding: 16 },
  note: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 32 },
});
