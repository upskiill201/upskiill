/**
 * Bring friends, and every course stays open: the seats they fill, the link
 * that fills them, and a nudge or a cheer for each one. Never offered beside
 * the prices; whoever joined can always get back here.
 */
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Art, type ArtName } from '~/components/Art';
import { BackButton } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { Halo } from '~/components/celebrate/Glory';
import { Face } from '~/components/Face';
import { Heading, PersonRow, Problem } from '~/components/friends/Bits';
import { Glyph } from '~/components/Glyph';
import { LoadFailed } from '~/components/LoadFailed';
import { arrive } from '~/components/onboarding/Option';
import { Pill } from '~/components/Pill';
import { page } from '~/components/Scene';
import { Skeleton } from '~/components/Skeleton';
import { Txt } from '~/components/Txt';
import { friendLine, sendInvite, standing, useAmbassador, useAmbassadorActions } from '~/lib/ambassador';
import { haptic } from '~/lib/haptics';
import { useTry } from '~/lib/network';
import { useProStatus } from '~/lib/pro';
import { play } from '~/lib/sounds';
import type { AmbassadorFriend, AmbassadorMe } from '~/shared/ambassador-types';
import { lively } from '~/theme/motion';
import { color, mix, shade, tint } from '~/theme/tokens';

const ROOM = mix(color.purple, 74, color.ink);
const MEDAL: Record<AmbassadorMe['badges'][number]['key'], ArtName> = { AMBASSADOR: 'badge', CHAMPION: 'seal', LEGEND: 'trophy' };

export default function Ambassador() {
  const insets = useSafeAreaInsets();
  const { data: me, error, isValidating, mutate } = useAmbassador();
  const plan = useProStatus();
  const [pulling, setPulling] = useState(false);

  // The fifth friend just counted: the rest of the app opens now, not on the next launch.
  const opened = me?.pro.active && plan.data !== undefined && !plan.data.isPro;
  const { mutate: askPlan } = plan;
  useEffect(() => {
    if (opened) void askPlan();
  }, [opened, askPlan]);

  return (
    <View style={page.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={pulling}
            tintColor={color.white}
            onRefresh={() => {
              setPulling(true);
              void mutate()
                .catch(() => undefined)
                .finally(() => setPulling(false));
            }}
          />
        }
      >
        <View style={[styles.hero, { paddingTop: insets.top + 12 }]}>
          <View style={styles.above} />
          {me?.isAmbassador ? <Seats me={me} /> : <Pitch rules={me?.rules} />}
        </View>
        <View style={page.body}>
          {me ? (
            me.isAmbassador ? (
              <Joined me={me} />
            ) : (
              <Join me={me} />
            )
          ) : error ? (
            <LoadFailed line="I couldn't load this page. Check your connection?" busy={isValidating} onRetry={() => void mutate()} />
          ) : (
            <View style={styles.gap} accessible accessibilityLabel="Loading">
              <Skeleton height={56} radius={18} />
              <Skeleton height={180} radius={26} />
            </View>
          )}
        </View>
      </ScrollView>
      <BackButton tone={mix(color.ink, 30, ROOM)} />
    </View>
  );
}

function Pitch({ rules }: { rules?: AmbassadorMe['rules'] }) {
  const { height } = useWindowDimensions();
  const size = Math.min(200, height * 0.23);
  return (
    <View style={styles.center}>
      <View style={styles.center}>
        <Halo size={size * 1.8} c={color.white} />
        <Art name="friends" size={size} />
      </View>
      <Txt size={32} weight="display" center leading={1.08} color={color.white} accessibilityRole="header">
        Bring friends, and it&apos;s on us
      </Txt>
      <Txt size={16.5} weight="bold" center color={color.white}>
        {rules ? `While ${rules.friendsForPro} friends keep learning with you, every course stays open for you.` : ' '}
      </Txt>
    </View>
  );
}

/** One seat for each friend it takes, round a warm light. */
function Seats({ me }: { me: AmbassadorMe }) {
  const { width } = useWindowDimensions();
  const total = me.rules.friendsForPro;
  const s = standing(me);
  const size = Math.min(62, (width - 48 - (total - 1) * 8) / Math.max(5, total));
  const counted = me.friends.filter((f) => f.state === 'ACTIVE' || f.state === 'AT_RISK');
  return (
    <View style={styles.center}>
      <View style={styles.seats} accessible accessibilityLabel={`${me.counts.active} of ${total} friends are learning`}>
        {Array.from({ length: total }, (_, i) => {
          const f = counted[i] as AmbassadorFriend | undefined;
          return (
            <Animated.View key={f?.id ?? i} entering={lively(ZoomIn.delay(160 + i * 90))} style={[styles.seat, { width: size, height: size, borderRadius: size / 2 }, f ? styles.taken : styles.free, f?.state === 'AT_RISK' && styles.slipping]}>
              {f ? <Face userId={f.id} url={f.avatarUrl} size={size - 8} /> : <Glyph name="plus" size={size * 0.4} strokeWidth={3.4} color={color.onColorSoft} />}
            </Animated.View>
          );
        })}
      </View>
      <Txt size={32} weight="display" center leading={1.08} color={s.mood === 'warn' ? color.gold : color.white} accessibilityRole="header">
        {s.title}
      </Txt>
      <Txt size={16.5} weight="bold" center color={color.white}>
        {s.line}
      </Txt>
    </View>
  );
}

function Join({ me }: { me: AmbassadorMe }) {
  const { join } = useAmbassadorActions();
  const { busy, problem, run } = useTry();
  return (
    <>
      {me.enabled ? (
        <>
          <Button
            label="Count me in"
            busy={busy !== null}
            onPress={() =>
              void run('join', join).then((ok) => {
                if (!ok) return;
                haptic.success();
                play('friend');
              })
            }
          />
          <Problem>{problem}</Problem>
        </>
      ) : (
        <Txt weight="bold" center color={color.textSecondary}>
          This is paused right now. Look again soon.
        </Txt>
      )}
      <How rules={me.rules} />
    </>
  );
}

function Joined({ me }: { me: AmbassadorMe }) {
  const invite = useTry();
  const reach = useTry();
  const { encourage } = useAmbassadorActions();
  return (
    <>
      <Button label="Send my link" busy={invite.busy !== null} onPress={() => void invite.run('invite', () => sendInvite(me))} />
      <Txt size={14.5} weight="bold" center color={color.textSecondary}>
        Your code is{' '}
        <Txt size={14.5} weight="heavy" selectable>
          {me.code}
        </Txt>
        {me.squad ? `. Friends land in your squad, ${me.squad.name}.` : ''}
      </Txt>
      <Problem>{invite.problem}</Problem>

      <View>
        <Heading>Your friends</Heading>
        {me.friends.length === 0 ? (
          <Txt weight="bold" color={color.textSecondary}>
            Nobody has joined with your link yet. Who would love this?
          </Txt>
        ) : (
          me.friends.map((f, i) => (
            <Animated.View key={f.id} entering={arrive(Math.min(i, 5))}>
              <PersonRow who={{ id: f.id, name: f.name, avatar: f.avatarUrl }} line={friendLine(f, me.rules)}>
                {f.canNudge || f.canCheer ? (
                  <Pill
                    label={f.canCheer ? 'Cheer' : 'Nudge'}
                    says={`${f.canCheer ? 'Cheer for' : 'Nudge'} ${f.name}`}
                    tone={f.canCheer ? color.purple : color.brand}
                    busy={reach.busy === f.id}
                    onPress={() =>
                      void reach.run(f.id, () => encourage(f)).then((ok) => {
                        if (!ok) return;
                        haptic.success();
                        play(f.canCheer ? 'cheer' : 'sent');
                      })
                    }
                  />
                ) : (
                  <View style={styles.done} accessible accessibilityLabel="Done for today">
                    <Glyph name="check" size={22} strokeWidth={4} color={color.correct} />
                  </View>
                )}
              </PersonRow>
            </Animated.View>
          ))
        )}
        <Problem>{reach.problem}</Problem>
      </View>

      <View>
        <Heading>Medals for life</Heading>
        <View style={styles.medals}>
          {me.badges.map((b) => (
            <View key={b.key} style={styles.medal} accessible accessibilityLabel={`${b.name}. ${b.earned ? 'Won' : `${b.left} more friends`}`}>
              <View style={!b.earned && styles.faint}>
                <Art name={MEDAL[b.key]} size={72} />
              </View>
              <Txt size={15} weight="heavy" center leading={1.2} maxFontSizeMultiplier={1.15}>
                {b.name}
              </Txt>
              <Txt size={13} weight="bold" center color={b.earned ? color.correctInk : color.textSecondary} maxFontSizeMultiplier={1.15}>
                {b.earned ? 'Won' : `${b.left} more`}
              </Txt>
            </View>
          ))}
        </View>
      </View>
      <How rules={me.rules} />
    </>
  );
}

function How({ rules: r }: { rules: AmbassadorMe['rules'] }) {
  const steps: { art: ArtName; line: string }[] = [
    { art: 'envelope', line: 'Send your link to friends who want to learn.' },
    { art: 'flame', line: `A friend counts after ${r.qualifyLessons} lessons and a ${r.qualifyStreak}-day streak.` },
    { art: 'books', line: `With ${r.friendsForPro} friends learning, every course is open for you. No card needed.` },
    { art: 'calendar', line: `Keep them going: a lesson at least every ${r.activeDays} days. If one stops, you have ${r.graceDays} days to bring someone back.` },
  ];
  return (
    <View style={styles.how}>
      <Txt size={23} weight="display" leading={1.12} accessibilityRole="header">
        How it works
      </Txt>
      {steps.map((s) => (
        <View key={s.art} style={styles.step}>
          <Art name={s.art} size={42} />
          <Txt size={15.5} weight="bold" leading={1.35} style={styles.flex}>
            {s.line}
          </Txt>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  gap: { gap: 14 },
  center: { alignItems: 'center', justifyContent: 'center', gap: 8 },
  hero: { backgroundColor: ROOM, paddingHorizontal: 24, paddingBottom: 54 },
  // Pulling down shows more of the room, not the white page.
  above: { position: 'absolute', left: 0, right: 0, top: -600, height: 600, backgroundColor: ROOM },
  seats: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 56, marginBottom: 14 },
  seat: { alignItems: 'center', justifyContent: 'center' },
  taken: { borderWidth: 4, borderColor: color.correct, backgroundColor: color.white },
  slipping: { borderColor: color.gold },
  free: { borderWidth: 3, borderStyle: 'dashed', borderColor: color.onColorSoft, backgroundColor: shade(ROOM, 84) },
  done: { width: 64, alignItems: 'center' },
  medals: { flexDirection: 'row', marginTop: 8 },
  medal: { flex: 1, alignItems: 'center', gap: 2 },
  faint: { opacity: 0.35 },
  how: { gap: 12, borderRadius: 28, backgroundColor: tint(color.purple, 8), padding: 20 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 14 },
});
