/** Every certificate they've earned, the one that's closest, and the name they're printed with. */
import { Image } from 'expo-image';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { Linking, Pressable, RefreshControl, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CERTIFICATE_SIZE, credentialId, formatCertificateDate, linkedInAddUrl, practiceTime, verifyUrl, type Certificate } from '@/lib/certificates/types';
import { Art } from '~/components/Art';
import { BackButton } from '~/components/BackButton';
import { Bar } from '~/components/Bar';
import { Button } from '~/components/Button';
import { Halo } from '~/components/celebrate/Glory';
import { NamePage } from '~/components/certificates/NamePage';
import { Problem } from '~/components/friends/Bits';
import { Glyph } from '~/components/Glyph';
import { LoadFailed } from '~/components/LoadFailed';
import { arrive } from '~/components/onboarding/Option';
import { Pill } from '~/components/Pill';
import { Living } from '~/components/prize/Living';
import { page } from '~/components/Scene';
import { Skeleton } from '~/components/Skeleton';
import { Txt } from '~/components/Txt';
import { apiOrigin } from '~/lib/api';
import { certificatePicture, nameMode, shareCertificate, useCertificateName, useCertificates } from '~/lib/certificates';
import { haptic } from '~/lib/haptics';
import { useTry } from '~/lib/network';
import { useEnrollments } from '~/lib/queries';
import { play } from '~/lib/sounds';
import { color, mix, tint } from '~/theme/tokens';

const ROOM = mix(color.brandDeep, 60, color.ink);

export default function Certificates() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const list = useCertificates();
  const name = useCertificateName();
  const { data: courses } = useEnrollments();
  const [naming, setNaming] = useState(false);
  const [pulling, setPulling] = useState(false);
  const held = list.data?.filter((c) => !c.revoked);
  const waiting = name.data && !name.data.confirmedAt ? name.data.earnedUnclaimed : 0;
  const have = new Set(held?.map((c) => c.courseId));
  // The one that takes the fewest lessons from here.
  const near = courses
    ?.filter((e) => !have.has(e.courseId) && e.course.totalLessons > e.completedCount)
    .sort((a, b) => a.course.totalLessons - a.completedCount - (b.course.totalLessons - b.completedCount))[0];
  const toGo = near ? near.course.totalLessons - near.completedCount : 0;
  const top = Math.min(210, width * 0.5);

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
              void Promise.allSettled([list.mutate(), name.mutate()]).then(() => setPulling(false));
            }}
          />
        }
      >
        <View style={[styles.hero, { paddingTop: insets.top + 10 }]}>
          <View style={styles.above} />
          <Txt size={32} weight="display" center leading={1.1} color={color.white} accessibilityRole="header">
            Certificates
          </Txt>
          <Txt size={16} weight="heavy" center color={color.onColorSoft}>
            {held ? (held.length === 0 ? 'Proof of what you can do' : `${held.length} earned`) : ' '}
          </Txt>
          <View style={styles.top}>
            <Halo size={top * 1.9} c={held?.length ? color.gold : color.white} />
            <Living size={top}>
              <Art name="certificateGoal" size={top} />
            </Living>
          </View>
        </View>
        <View style={page.body}>
          {waiting > 0 && (
            <Animated.View entering={arrive(0)} style={styles.waiting}>
              <Txt size={25} weight="display" center leading={1.12}>
                {waiting === 1 ? 'A certificate is waiting for you!' : `${waiting} certificates are waiting for you!`}
              </Txt>
              <Txt weight="bold" center color={color.inkSoft}>
                Tell me the name to print, and {waiting === 1 ? "it's" : "they're"} yours.
              </Txt>
              <Button label={waiting === 1 ? 'Claim it' : 'Claim them'} onPress={() => setNaming(true)} />
            </Animated.View>
          )}
          {!held && list.error ? (
            <LoadFailed line="I couldn't load your certificates. Check your connection?" busy={list.isValidating} onRetry={() => void list.mutate()} />
          ) : !held ? (
            <View style={styles.gap} accessible accessibilityLabel="Loading your certificates">
              <Skeleton height={230} radius={18} />
              <Skeleton height={60} radius={18} />
            </View>
          ) : (
            held.map((c, i) => (
              <Animated.View key={c.code} entering={arrive(Math.min(i + 1, 5))}>
                <One certificate={c} width={width - 40} />
              </Animated.View>
            ))
          )}
          {held && near && (
            <View style={styles.near} accessible accessibilityLabel={`${held.length === 0 ? 'Your first one' : 'Your next one'}: ${near.course.title}. ${toGo} ${toGo === 1 ? 'lesson' : 'lessons'} to go.`}>
              <Txt size={22} weight="display" leading={1.12}>
                {held.length === 0 ? 'Your first one' : 'Your next one'}
              </Txt>
              <Txt weight="heavy" color={color.inkSoft}>
                {near.course.title}
              </Txt>
              <Bar value={near.completedCount / near.course.totalLessons} tone={color.gold} back={color.white} height={18} />
              <Txt size={14.5} weight="bold" color={color.inkSoft}>
                {toGo === 1 ? 'One lesson to go!' : `${toGo} lessons to go`}
              </Txt>
            </View>
          )}
          {name.data && held && held.length > 0 && (
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                haptic.tap();
                setNaming(true);
              }}
              style={styles.name}
            >
              <View style={styles.flex}>
                <Txt size={14} weight="bold" color={color.textSecondary}>
                  {nameMode(name.data) === 'confirm' ? 'Is this your real name?' : 'Printed as'}
                </Txt>
                <Txt size={18} weight="heavy">
                  {name.data.name ?? name.data.suggested}
                </Txt>
              </View>
              <Glyph name="chevron" size={18} color={color.textSecondary} />
            </Pressable>
          )}
        </View>
      </ScrollView>
      <BackButton tone={mix(color.ink, 30, ROOM)} />
      <NamePage open={naming} state={name.data} onClose={() => setNaming(false)} />
    </View>
  );
}

function One({ certificate: c, width }: { certificate: Certificate; width: number }) {
  const { busy, problem, run } = useTry();
  const [ready, setReady] = useState(false);
  const height = (width * CERTIFICATE_SIZE.height) / CERTIFICATE_SIZE.width;
  const see = () => {
    haptic.tap();
    play('next');
    void WebBrowser.openBrowserAsync(verifyUrl(c.code, apiOrigin));
  };
  return (
    <View style={styles.one}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Certificate for ${c.data.courseTitle}. Open its page.`} onPress={see} style={[styles.picture, { width, height }]}>
        {!ready && <Skeleton height={height} width={width} radius={14} />}
        <Image source={certificatePicture(c)} style={StyleSheet.absoluteFill} contentFit="cover" transition={200} onLoad={() => setReady(true)} />
      </Pressable>
      <View>
        <Txt size={23} weight="display" leading={1.14}>
          {c.data.courseTitle}
        </Txt>
        <Txt size={14.5} weight="bold" color={color.textSecondary}>
          {formatCertificateDate(c.completedAt)} · {c.data.lessons} lessons · {practiceTime(c.data.minutes)} of practice
        </Txt>
        <Txt size={14.5} weight="bold" color={color.textSecondary}>
          {credentialId(c.code)}
        </Txt>
      </View>
      <View style={styles.row}>
        <Pill icon="share" label="Share" says={`Share your certificate for ${c.data.courseTitle}`} busy={busy === 'share'} onPress={() => void run('share', () => shareCertificate(c))} />
        <Pill quiet label="Add to LinkedIn" busy={busy === 'in'} onPress={() => void run('in', () => Linking.openURL(linkedInAddUrl(c)))} />
      </View>
      <Problem>{problem}</Problem>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  gap: { gap: 14 },
  hero: { backgroundColor: ROOM, paddingBottom: 46 },
  // Pulling down shows more of the room, not the white page.
  above: { position: 'absolute', left: 0, right: 0, top: -600, height: 600, backgroundColor: ROOM },
  top: { alignItems: 'center', marginTop: 10 },
  waiting: { gap: 10, borderRadius: 28, backgroundColor: tint(color.gold, 24), padding: 20 },
  one: { gap: 12, marginBottom: 14 },
  picture: { borderRadius: 14, overflow: 'hidden', backgroundColor: color.section },
  row: { flexDirection: 'row', gap: 10 },
  near: { gap: 8, borderRadius: 28, backgroundColor: tint(color.gold, 18), padding: 20 },
  name: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 64, borderRadius: 20, backgroundColor: color.section, paddingHorizontal: 18, paddingVertical: 10 },
});
