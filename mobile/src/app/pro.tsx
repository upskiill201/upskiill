/**
 * Teyro is a Pro app. Whoever isn't on Pro sees this and nothing else: their
 * plan, what Pro opens, the real prices, and exactly what happens when.
 */
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as WebBrowser from 'expo-web-browser';
import { useState, type ReactNode } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { FadeInDown, useSharedValue, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { PlanView, ProPlan } from '@/lib/pro/api';
import { ctaFor, formatDay, formatPrice, headlineFor } from '@/lib/pro/copy';
import { Art, type ArtName } from '~/components/Art';
import { Button } from '~/components/Button';
import { Glyph } from '~/components/Glyph';
import { arrive } from '~/components/onboarding/Option';
import { PressFace } from '~/components/PressFace';
import { Sheet } from '~/components/Sheet';
import { Tey, TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { Hills, LAND_H, LAND_W } from '~/components/world/Hills';
import { Sky } from '~/components/world/Sky';
import { useAmbassador } from '~/lib/ambassador';
import { apiOrigin } from '~/lib/api';
import { haptic } from '~/lib/haptics';
import { useMusic } from '~/lib/music';
import { readJoined, useProPlans, useProStatus } from '~/lib/pro';
import { buy, canBuy } from '~/lib/purchases';
import { useMe } from '~/lib/queries';
import { useSession } from '~/lib/session';
import { play } from '~/lib/sounds';
import { color } from '~/theme/tokens';

const DAY = 86_400_000;
const OPENS: { art: ArtName; label: string }[] = [
  { art: 'books', label: 'Every course' },
  { art: 'infinity', label: 'As much as you like' },
  { art: 'heart', label: 'Unlimited hearts' },
  { art: 'shield', label: 'Streak repair' },
];

export default function Pro() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { signOut } = useSession();
  const { data: me } = useMe();
  const plans = useProPlans();
  const status = useProStatus();
  // Never a way round the prices: only for whoever already brings friends.
  const bringing = useAmbassador().data?.isAmbassador ?? false;
  const [joined] = useState(readJoined);
  const [plan, setPlan] = useState<ProPlan>('YEARLY');
  const [busy, setBusy] = useState(false);
  const [soon, setSoon] = useState(false);
  const [checked, setChecked] = useState<string | null>(null);
  const [now] = useState(() => Date.now());
  const pan = useSharedValue(1);
  useMusic('world');

  const scene = Math.round(Math.max(200, height * 0.27)) + insets.top;
  const scale = width / LAND_W;
  const p = plans.data;
  const chosen = p?.plans.find((x) => x.plan === plan);
  const trial = p?.trialEligible ?? false;
  const ends = new Date(now + (p?.trialDays ?? 0) * DAY);
  const name = me?.fullName?.trim().split(/\s+/)[0];
  const ended = me?.access?.trialEnded;
  const headline = joined
    ? headlineFor('ONBOARDING', { name, goal: joined.goal, courseTitle: joined.course, tasteStarted: joined.tasted && trial })
    : {
        title: ended ? `${name ? `${name}, your` : 'Your'} free trial has ended` : name ? `${name}, let's keep learning` : "Let's keep learning",
        sub: 'Pick a plan to open your lessons, your streak and every course.',
      };

  const start = async () => {
    if (!canBuy) {
      setChecked(null);
      setSoon(true);
      return;
    }
    setBusy(true);
    try {
      if (await buy(plan)) await status.mutate();
    } finally {
      setBusy(false);
    }
  };

  const check = async () => {
    setBusy(true);
    const fresh = await status.mutate().catch(() => undefined);
    setBusy(false);
    // With Pro on, this screen is already gone.
    if (!fresh?.isPro) setChecked(fresh ? "This account doesn't have a plan yet." : "I couldn't check. Are you online?");
  };

  const year = (v: PlanView) => `${formatPrice(v.priceMinor)} a ${v.interval}`;
  const billing = !chosen ? '' : trial ? `${formatPrice(0)} today, then ${year(chosen)} from ${formatDay(ends)}. Cancel anytime.` : `${year(chosen)}, and it renews until you cancel.`;

  return (
    <View style={styles.page}>
      <StatusBar style="light" />
      <ScrollView bounces={false} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={[styles.scene, { height: scene }]}>
          <Sky time="evening" />
          <View style={[styles.land, { left: (width - LAND_W * scale) / 2, height: LAND_H * scale }]}>
            <Hills dark pan={pan} scale={scale} />
          </View>
          <Animated.View entering={ZoomIn.springify().damping(12)} style={styles.tey}>
            <Tey pose="cheering" size={scene * 0.66} />
          </Animated.View>
        </View>

        <View style={styles.sheet}>
          <Animated.View entering={arrive(0)} style={styles.words}>
            <Txt size={29} weight="display" center leading={1.1} accessibilityRole="header" maxFontSizeMultiplier={1.15}>
              {headline.title}
            </Txt>
            <Txt size={16} weight="medium" center color={color.textSecondary}>
              {headline.sub}
            </Txt>
          </Animated.View>

          <View style={styles.opens}>
            {OPENS.map((o, i) => (
              <Animated.View key={o.label} entering={arrive(i + 1)} style={styles.open}>
                <Art name={o.art} size={40} />
                <Txt size={12.5} weight="heavy" center leading={1.15} maxFontSizeMultiplier={1.1}>
                  {o.label}
                </Txt>
              </Animated.View>
            ))}
          </View>

          {p ? (
            <View style={styles.plans} accessibilityRole="radiogroup">
              {p.plans.map((v, i) => (
                <Plan key={v.plan} view={v} on={plan === v.plan} order={i + 3} onPick={() => setPlan(v.plan)} />
              ))}
            </View>
          ) : plans.error ? (
            <TeySays pose="thinking" lineKey="plans" line="I couldn't load the plans. Are you online?" />
          ) : (
            <ActivityIndicator size="large" color={color.brand} style={styles.loading} accessibilityLabel="Loading the plans" />
          )}

          {trial && chosen && (
            <Animated.View entering={FadeInDown.delay(420)} style={styles.days}>
              <Step art="gift" title="Today" body="Everything opens and your lessons begin. You pay nothing." />
              <Step last art="card" title={formatDay(ends)} body={`Your trial ends and ${formatPrice(chosen.priceMinor)} is charged. Cancel before then and you pay nothing.`} />
            </Animated.View>
          )}

          <View style={styles.links}>
            <Link label="I already have a plan" onPress={() => void check()} />
            {bringing && <Link label="My friends' seats" onPress={() => router.push('/ambassador')} />}
            <Link label="Terms" onPress={() => void WebBrowser.openBrowserAsync(`${apiOrigin}/terms`)} />
            <Link label="Privacy" onPress={() => void WebBrowser.openBrowserAsync(`${apiOrigin}/privacy`)} />
            <Link label="Help" onPress={() => router.push('/help')} />
            <Link label="Delete my account" onPress={() => router.push('/delete-account')} />
            <Link
              label="Log out"
              onPress={() =>
                Alert.alert('Log out?', 'Your progress is safe in your account.', [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Log out', style: 'destructive', onPress: () => void signOut() },
                ])
              }
            />
          </View>
          {checked && !soon && (
            <Txt center weight="bold" size={15} color={color.textSecondary} accessibilityLiveRegion="polite">
              {checked}
            </Txt>
          )}
        </View>
      </ScrollView>

      <View style={[styles.foot, { paddingBottom: insets.bottom + 10 }]}>
        {p ? (
          <Button label={ctaFor({ trial, trialDays: p.trialDays, plan, dueTodayMinor: chosen?.priceMinor ?? 0 })} busy={busy} onPress={() => void start()} />
        ) : (
          <Button label="Try again" busy={plans.isValidating} onPress={() => void plans.mutate()} />
        )}
        <Txt size={13} weight="semibold" center color={color.textSecondary} maxFontSizeMultiplier={1.2}>
          {billing}
        </Txt>
      </View>

      <Sheet open={soon} onClose={() => setSoon(false)} label="Payments open soon">
        <View style={styles.soon}>
          <Tey pose="pointing" size={130} still />
          <Txt size={25} weight="display" center leading={1.12}>
            Payments open soon
          </Txt>
          <Txt center color={color.textSecondary}>
            {checked ?? 'You can start your plan here once Teyro is on the App Store. If this account already has one, I can check again.'}
          </Txt>
          <View style={styles.wide}>
            <Button label="Check again" busy={busy} onPress={() => void check()} />
            <Button kind="quiet" label="Close" onPress={() => setSoon(false)} />
          </View>
        </View>
      </Sheet>
    </View>
  );
}

function Plan({ view, on, order, onPick }: { view: PlanView; on: boolean; order: number; onPick: () => void }) {
  const yearly = view.plan === 'YEARLY';
  return (
    <Animated.View entering={arrive(order)}>
      <PressFace
        role="radio"
        state={{ checked: on }}
        label={`${yearly ? 'Yearly' : 'Monthly'}, ${formatPrice(view.priceMinor)} a ${view.interval}`}
        face={on ? color.selectBg : color.white}
        lip={on ? color.brand : color.border}
        border={on ? color.brand : color.border}
        radius={22}
        onPress={() => {
          haptic.select();
          play('select');
          onPick();
        }}
        style={styles.plan}
      >
        <View style={[styles.dot, on && styles.dotOn]}>{on && <Glyph name="check" size={16} strokeWidth={4} color={color.white} />}</View>
        <View style={styles.flex}>
          <View style={styles.planName}>
            <Txt size={19} weight="display" leading={1.15} maxFontSizeMultiplier={1.15}>
              {yearly ? 'Yearly' : 'Monthly'}
            </Txt>
            {view.savingsPct > 0 && (
              <View style={styles.save}>
                <Txt size={12} weight="heavy" color={color.correctInk} maxFontSizeMultiplier={1.1}>
                  Save {view.savingsPct}%
                </Txt>
              </View>
            )}
          </View>
          <Txt size={14} weight="semibold" color={color.textSecondary} maxFontSizeMultiplier={1.15}>
            {yearly ? `${formatPrice(view.priceMinor)} once a year` : 'Billed every month'}
          </Txt>
        </View>
        <View style={styles.price}>
          <Txt size={22} weight="display" leading={1.1} maxFontSizeMultiplier={1.1}>
            {formatPrice(view.perMonthMinor)}
          </Txt>
          <Txt size={12} weight="bold" color={color.textSecondary} maxFontSizeMultiplier={1.1}>
            a month
          </Txt>
        </View>
      </PressFace>
    </Animated.View>
  );
}

function Step({ art, title, body, last }: { art: ArtName; title: string; body: string; last?: boolean }): ReactNode {
  return (
    <View style={styles.step}>
      <View style={styles.rail}>
        <View style={styles.stepArt}>
          <Art name={art} size={30} />
        </View>
        {!last && <View style={styles.line} />}
      </View>
      <View style={[styles.flex, !last && styles.stepGap]}>
        <Txt size={16} weight="heavy">
          {title}
        </Txt>
        <Txt size={14.5} weight="medium" color={color.textSecondary}>
          {body}
        </Txt>
      </View>
    </View>
  );
}

function Link({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.link}>
      <Txt size={14} weight="bold" color={color.textSecondary} maxFontSizeMultiplier={1.2}>
        {label}
      </Txt>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  flex: { flex: 1 },
  scroll: { paddingBottom: 12 },
  scene: { overflow: 'hidden', alignItems: 'center', justifyContent: 'flex-end' },
  land: { position: 'absolute', bottom: 0 },
  tey: { marginBottom: 30 },
  sheet: { marginTop: -34, borderTopLeftRadius: 34, borderTopRightRadius: 34, backgroundColor: color.white, paddingHorizontal: 20, paddingTop: 24, gap: 18 },
  words: { gap: 6 },
  opens: { flexDirection: 'row', gap: 8 },
  open: { flex: 1, alignItems: 'center', gap: 6, borderRadius: 18, backgroundColor: color.band, paddingVertical: 12, paddingHorizontal: 4 },
  plans: { gap: 10 },
  plan: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
  dot: { width: 28, height: 28, borderRadius: 14, borderWidth: 2.5, borderColor: color.borderStrong, alignItems: 'center', justifyContent: 'center' },
  dotOn: { borderColor: color.brand, backgroundColor: color.brand },
  planName: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  save: { borderRadius: 10, backgroundColor: color.correctBg, paddingHorizontal: 8, paddingVertical: 2 },
  price: { alignItems: 'flex-end' },
  loading: { height: 160 },
  days: { borderRadius: 22, backgroundColor: color.section, padding: 16 },
  step: { flexDirection: 'row', gap: 12 },
  rail: { alignItems: 'center' },
  stepArt: { width: 44, height: 44, borderRadius: 22, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  line: { flex: 1, width: 3, backgroundColor: color.borderStrong },
  stepGap: { paddingBottom: 16 },
  links: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: 18 },
  link: { minHeight: 44, justifyContent: 'center' },
  foot: { gap: 8, paddingHorizontal: 20, paddingTop: 12, backgroundColor: color.white, borderTopWidth: 1.5, borderTopColor: color.border },
  soon: { alignItems: 'center', gap: 12 },
  wide: { alignSelf: 'stretch', gap: 8, marginTop: 4 },
});
