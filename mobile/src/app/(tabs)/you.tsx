/** You: who you are here, how far you've come, and what you've won. */
import { router, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getLeagueMeta } from '@/lib/leagues';
import { levelProgress } from '@/lib/level';
import { Art } from '~/components/Art';
import { Medal } from '~/components/awards/Medal';
import { Bar } from '~/components/Bar';
import { BellButton } from '~/components/BellButton';
import { Button } from '~/components/Button';
import { Face } from '~/components/Face';
import { Glyph } from '~/components/Glyph';
import { arrive } from '~/components/onboarding/Option';
import { AWARD_LOOK } from '~/components/prize/Award';
import { Trophy } from '~/components/prize/Trophy';
import { page, Scene } from '~/components/Scene';
import { ShopChest } from '~/components/shop/Look';
import { Skeleton } from '~/components/Skeleton';
import { Txt } from '~/components/Txt';
import { bestWon, closest, countOf, progressLine, useAwards } from '~/lib/awards';
import { useCertificateName, useCertificates } from '~/lib/certificates';
import { daysWord, useLeague } from '~/lib/habits';
import { haptic } from '~/lib/haptics';
import { sinceLine, useProfile } from '~/lib/profile';
import { useEnrollments, useMe, useStats } from '~/lib/queries';
import { useWorn } from '~/lib/shop';
import { play } from '~/lib/sounds';
import { ART } from '~/theme/art';
import { color, shade, tint } from '~/theme/tokens';
import { useTabSpace } from '~/components/TabBar';

const go = (to: Href) => {
  haptic.tap();
  play('next');
  router.push(to);
};

export default function You() {
  const tabSpace = useTabSpace();
  const insets = useSafeAreaInsets();
  const { data: me } = useMe();
  const { data: profile } = useProfile();
  const stats = useStats();
  const worn = useWorn();
  const { data: league } = useLeague();
  const enrollments = useEnrollments();
  const s = stats.data;
  const lessons = enrollments.data?.reduce((n, e) => n + e.completedCount, 0);
  const days = s?.streakDays ?? 0;
  const best = profile?.studentProfile?.longestStreak ?? 0;
  const username = profile?.profile?.username;
  const bio = profile?.profile?.bio;
  const certificates = useCertificates().data?.filter((c) => !c.revoked).length;
  const claimable = useCertificateName().data?.earnedUnclaimed ?? 0;

  return (
    <View style={page.root}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Scene height={270} backdrop={worn.BACKGROUND}>
          <View style={styles.portrait}>
            {me && (
              <Pressable accessibilityRole="button" accessibilityLabel="Edit profile" onPress={() => go('/edit-profile')}>
                <View style={[styles.avatar, Boolean(worn.FRAME) && styles.framed]}>
                  <Face userId={me.id} url={me.avatarUrl} size={132} frame={worn.FRAME} turning />
                </View>
                <View style={styles.pen}>
                  <Glyph name="pencil" size={19} color={color.white} />
                </View>
              </Pressable>
            )}
          </View>
          <View style={[styles.bell, { top: insets.top + 6 }]}>
            <BellButton />
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Settings" onPress={() => go('/settings')} style={[styles.gear, { top: insets.top + 6 }]}>
            <Glyph name="gear" size={22} />
          </Pressable>
        </Scene>
        <View style={page.body}>
          <View style={styles.who}>
            <Txt size={32} weight="display" center leading={1.1} accessibilityRole="header">
              {me?.fullName ?? ' '}
            </Txt>
            {profile && (
              <Txt size={15} weight="bold" center color={color.textSecondary}>
                {username ? `@${username}  ·  ` : ''}
                {sinceLine(profile.createdAt)}
                {profile.profile?.location ? `  ·  ${profile.profile.location}` : ''}
              </Txt>
            )}
            {bio ? (
              <Txt weight="bold" center leading={1.4} color={color.inkSoft} style={styles.bio}>
                {bio}
              </Txt>
            ) : null}
          </View>

          {!s && stats.error !== undefined ? (
            <View style={styles.error}>
              <Txt center weight="bold" color={color.textSecondary}>
                I couldn&apos;t load your progress.
              </Txt>
              <Button label="Try again" onPress={() => void stats.mutate()} />
            </View>
          ) : (
            <>
              <Animated.View entering={arrive(0)}>
                <Pressable accessibilityRole="button" accessibilityLabel={`${days} day streak. See your calendar.`} onPress={() => go('/streak')} style={styles.streak}>
                  <View style={styles.flex}>
                    <Txt size={52} weight="display" leading={1.05} color={color.white} maxFontSizeMultiplier={1.15}>
                      {s ? days : '–'}
                    </Txt>
                    <Txt size={20} weight="display" leading={1.15} color={color.white} maxFontSizeMultiplier={1.15}>
                      day streak
                    </Txt>
                    <Txt size={14} weight="bold" color={color.white} maxFontSizeMultiplier={1.2}>
                      {best > days ? `Your best is ${daysWord(best)}.` : days === 0 ? 'One lesson today lights it.' : best === days ? 'Your longest one yet.' : 'One lesson a day keeps it burning.'}
                    </Txt>
                  </View>
                  <View style={styles.flame}>
                    <Art name={days > 0 ? 'pace20' : 'pace5'} size={96} />
                  </View>
                </Pressable>
              </Animated.View>
              <Animated.View entering={arrive(1)}>
                <Level xp={s?.xp} />
              </Animated.View>
              <Animated.View entering={arrive(2)} style={styles.three}>
                <Stat value={league?.joined ? getLeagueMeta(league.league).name.replace(/ League$/, '') : 'Not yet'} label="League" icon={<Trophy tier={league?.league ?? 'BRONZE'} size={58} />} onPress={() => go('/leagues')} />
                <Stat value={lessons?.toLocaleString() ?? '–'} label="Lessons" icon={<Art name="book" size={58} />} />
                <Stat value={s?.coins.toLocaleString() ?? '–'} label="Coins" icon={<Art name="coin" size={58} />} onPress={() => go('/shop')} />
              </Animated.View>
            </>
          )}

          <Shelf />

          <Animated.View entering={arrive(4)}>
            <Pressable accessibilityRole="button" accessibilityLabel="Certificates. See the ones you've earned." onPress={() => go('/certificates')} style={styles.paper}>
              <Art name="certificateGoal" size={92} />
              <View style={styles.flex}>
                <Txt size={24} weight="display" leading={1.1}>
                  Certificates
                </Txt>
                <Txt size={14} weight="bold" color={color.inkSoft}>
                  {claimable > 0 ? 'One is waiting for you!' : certificates === undefined ? 'One for every course you finish.' : certificates === 0 ? 'Finish a course to earn your first.' : `${certificates} earned. Share them with the world.`}
                </Txt>
              </View>
              {claimable > 0 ? <View style={styles.dot} /> : <Glyph name="chevron" size={18} color={color.inkSoft} />}
            </Pressable>
          </Animated.View>

          <Animated.View entering={arrive(5)}>
            <Pressable accessibilityRole="button" accessibilityLabel="Tey's shop. Spend your Coins." onPress={() => go('/shop')} style={styles.shop}>
              <View style={styles.flex}>
                <Txt size={26} weight="display" leading={1.1} color={color.white}>
                  Tey&apos;s shop
                </Txt>
                <Txt size={14} weight="bold" color={color.white}>
                  Frames, places and power-ups for your Coins.
                </Txt>
              </View>
              <ShopChest art="chest-gold" size={84} state="ready" />
            </Pressable>
          </Animated.View>

          <Animated.View entering={arrive(6)}>
            <Pressable accessibilityRole="button" accessibilityLabel="Bring friends. Learn together and your courses stay open." onPress={() => go('/ambassador')} style={styles.bring}>
              <View style={styles.flex}>
                <Txt size={26} weight="display" leading={1.1} color={color.white}>
                  Bring friends
                </Txt>
                <Txt size={14} weight="bold" color={color.white}>
                  Learn together, and every course stays open for you.
                </Txt>
              </View>
              <Art name="friends" size={84} />
            </Pressable>
          </Animated.View>
        </View>
        <View style={{ height: tabSpace }} />
      </ScrollView>
    </View>
  );
}

/** XP, as the level it has reached and the one after. */
function Level({ xp }: { xp: number | undefined }) {
  const l = levelProgress(xp ?? 0);
  return (
    <View style={styles.level} accessible accessibilityLabel={`Level ${l.level}. ${xp ?? 0} XP. ${l.toNext} XP to level ${l.level + 1}.`}>
      <Art name="xp" size={62} />
      <View style={styles.flex}>
        <View style={styles.ends}>
          <Txt size={22} weight="display" leading={1.1} maxFontSizeMultiplier={1.2}>
            Level {xp === undefined ? '–' : l.level}
          </Txt>
          <Txt size={15} weight="heavy" color={color.inkSoft} maxFontSizeMultiplier={1.2}>
            {xp?.toLocaleString() ?? '–'} XP
          </Txt>
        </View>
        <Bar value={l.inLevel / l.target} tone={color.gold} back={color.white} height={16} />
        <Txt size={13.5} weight="bold" color={color.inkSoft}>
          {l.toNext} XP to Level {l.level + 1}
        </Txt>
      </View>
    </View>
  );
}

function Stat({ value, label, icon, onPress }: { value: string; label: string; icon: ReactNode; onPress?: () => void }) {
  return (
    <Pressable accessibilityRole={onPress ? 'button' : 'text'} accessibilityLabel={`${label}: ${value}`} disabled={!onPress} onPress={onPress} style={styles.stat}>
      {icon}
      <Txt size={20} weight="display" center leading={1.1} numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.1} style={styles.wide}>
        {value}
      </Txt>
      <Txt size={13.5} weight="bold" center color={color.textSecondary} maxFontSizeMultiplier={1.15}>
        {label}
      </Txt>
    </Pressable>
  );
}

/** The best medals standing on a shelf, and the one that's nearly theirs. */
function Shelf() {
  const { width } = useWindowDimensions();
  const { awards, error, isValidating, mutate } = useAwards();
  if (!awards)
    return error ? (
      <View style={styles.error}>
        <Txt center weight="bold" color={color.textSecondary}>
          I couldn&apos;t load your awards.
        </Txt>
        <Button kind="quiet" busy={isValidating} label="Try again" onPress={() => void mutate()} />
      </View>
    ) : (
      <Skeleton height={210} radius={28} />
    );
  const { won, total } = countOf(awards);
  const medal = Math.min(76, (width - 40) / 4.5);
  const best = bestWon(awards).slice(0, 4);
  const standing = best.length > 0 ? best : awards.slice(0, 4);
  const near = closest(awards);
  return (
    <Animated.View entering={arrive(4)}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Awards. ${won} of ${total} won. See them all.`} onPress={() => go('/awards')} style={styles.awards}>
        <View style={styles.ends}>
          <Txt size={27} weight="display" leading={1.1}>
            Awards
          </Txt>
          <View style={styles.more}>
            <Txt size={15} weight="heavy" color={color.brandDeep}>
              {won} of {total}
            </Txt>
            <Glyph name="chevron" size={17} color={color.brandDeep} />
          </View>
        </View>
        <View>
          <View style={styles.medals}>
            {standing.map((a) => (
              <Medal key={a.id} award={a} size={medal} />
            ))}
          </View>
          <View style={styles.board} />
          <View style={styles.lip} />
        </View>
        {near?.next && (
          <View style={styles.near}>
            <Bar value={near.part} tone={AWARD_LOOK[near.id].tone} height={14} />
            <Txt size={14} weight="bold" color={color.inkSoft}>
              Next: {near.next.name}. {progressLine(near)}
            </Txt>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const WOOD = tint(ART.o, 62);

const styles = StyleSheet.create({
  flex: { flex: 1 },
  wide: { alignSelf: 'stretch' },
  portrait: { marginBottom: 44 },
  avatar: { borderRadius: 72, borderWidth: 6, borderColor: color.white, backgroundColor: color.band },
  framed: { borderWidth: 0 },
  pen: { position: 'absolute', right: -2, bottom: 2, width: 40, height: 40, borderRadius: 20, borderWidth: 4, borderColor: color.white, backgroundColor: color.brand, alignItems: 'center', justifyContent: 'center' },
  bell: { position: 'absolute', left: 12 },
  gear: { position: 'absolute', right: 12, width: 44, height: 44, borderRadius: 22, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  who: { gap: 2 },
  bio: { marginTop: 6 },
  streak: { flexDirection: 'row', alignItems: 'center', borderRadius: 28, backgroundColor: shade(ART.o, 92), paddingLeft: 22, paddingRight: 18, paddingVertical: 16 },
  flame: { width: 116, height: 116, borderRadius: 58, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  level: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 28, backgroundColor: tint(color.gold, 22), paddingLeft: 14, paddingRight: 20, paddingVertical: 14 },
  ends: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  three: { flexDirection: 'row', justifyContent: 'space-between' },
  stat: { flex: 1, alignItems: 'center', gap: 2, paddingHorizontal: 4, paddingVertical: 4 },
  awards: { gap: 10, paddingTop: 6 },
  more: { flexDirection: 'row', alignItems: 'center', gap: 2, minHeight: 32 },
  medals: { flexDirection: 'row', justifyContent: 'space-evenly', zIndex: 1, marginBottom: -5 },
  board: { height: 14, borderTopLeftRadius: 8, borderTopRightRadius: 8, backgroundColor: WOOD },
  lip: { height: 9, borderBottomLeftRadius: 8, borderBottomRightRadius: 8, backgroundColor: shade(WOOD, 76) },
  near: { gap: 5, marginTop: 4 },
  shop: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 28, backgroundColor: color.brand, paddingLeft: 22, paddingRight: 16, paddingVertical: 14 },
  bring: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 28, backgroundColor: color.purple, paddingLeft: 22, paddingRight: 16, paddingVertical: 14 },
  paper: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 28, backgroundColor: tint(color.gold, 18), paddingLeft: 14, paddingRight: 18, paddingVertical: 12 },
  dot: { width: 14, height: 14, borderRadius: 7, backgroundColor: color.wrong },
  error: { gap: 12, paddingVertical: 12 },
});
