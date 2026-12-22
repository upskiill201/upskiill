/** Leaving for good: what goes, said plainly, then one clear way to do it and one to stay. */
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Art, type ArtName } from '~/components/Art';
import { BackButton } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { Field } from '~/components/Field';
import { Problem } from '~/components/friends/Bits';
import { Tey } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { api, ApiError } from '~/lib/api';
import { useTry } from '~/lib/network';
import { useProStatus } from '~/lib/pro';
import { useEnrollments, useMe, useStats } from '~/lib/queries';
import { useBack } from '~/lib/back';
import { useSession } from '~/lib/session';
import { color } from '~/theme/tokens';

const WORD = 'DELETE';

export default function DeleteAccount() {
  const insets = useSafeAreaInsets();
  const { forget } = useSession();
  const { data: me } = useMe();
  const { data: stats } = useStats();
  const { data: courses } = useEnrollments();
  const { data: pro } = useProStatus();
  const { busy, problem, run } = useTry();
  // Once it's being deleted there's no stepping back out.
  useBack(() => undefined, busy !== null);
  const [typed, setTyped] = useState('');
  const [teaches, setTeaches] = useState(false);

  const lessons = courses?.reduce((n, c) => n + c.completedCount, 0) ?? 0;
  const days = stats?.streakDays ?? 0;
  const coins = stats?.coins ?? 0;
  const paying = pro?.isPro === true && pro.source !== 'AMBASSADOR';
  const goes: { art: ArtName; text: string }[] = [
    { art: 'book', text: lessons > 0 ? `${lessons.toLocaleString()} finished ${lessons === 1 ? 'lesson' : 'lessons'} and all your courses` : 'Your courses and progress' },
    { art: 'pace20', text: days > 0 ? `Your ${days}-day streak, your league and your awards` : 'Your streak, league and awards' },
    { art: 'coin', text: coins > 0 ? `${coins.toLocaleString()} Coins and everything from the shop` : 'Your Coins and everything from the shop' },
    { art: 'friends', text: 'Your friends, posts, answers and pictures' },
    ...(paying ? [{ art: 'card' as const, text: "Your plan. It stops today, and you won't be charged again" }] : []),
  ];

  const remove = () =>
    void run('delete', async () => {
      try {
        await api('/api/profile', { method: 'DELETE' });
      } catch (e) {
        setTeaches(e instanceof ApiError && e.status === 409);
        throw e;
      }
      await forget();
      Alert.alert('Your account is deleted', 'Thank you for learning with us. The door is always open.');
    });

  return (
    <KeyboardAvoidingView style={styles.page} behavior="padding">
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={[styles.body, { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 20 }]}>
        <View style={styles.hero}>
          <Tey act="sad" size={136} />
          <Txt size={32} weight="display" center leading={1.08} accessibilityRole="header">
            Delete your account?
          </Txt>
          <Txt size={16.5} weight="bold" center color={color.inkSoft}>
            This can&apos;t be undone. Here&apos;s what goes, for good:
          </Txt>
        </View>
        <View style={styles.goes}>
          {goes.map((g) => (
            <View key={g.art} style={styles.item} accessible>
              <Art name={g.art} size={40} />
              <Txt size={16.5} weight="heavy" leading={1.3} style={styles.flex}>
                {g.text}
              </Txt>
            </View>
          ))}
        </View>
        <Txt size={14} weight="bold" center color={color.textSecondary}>
          {me ? `You're deleting ${me.email}. ` : ''}We keep records of past payments for our accounts.
        </Txt>
        <View style={styles.sure}>
          <Field label={`Type ${WORD} to confirm`} value={typed} onChangeText={setTyped} autoCapitalize="characters" autoComplete="off" editable={busy === null} style={styles.typed} />
          <Problem>{problem}</Problem>
          {teaches ? (
            <Button label="Write to us" onPress={() => router.push({ pathname: '/help/new', params: { kind: 'ACCOUNT' } })} />
          ) : (
            <Button tone={color.wrong} label="Delete forever" disabled={typed.trim().toUpperCase() !== WORD} busy={busy !== null} onPress={remove} />
          )}
          <Button kind="quiet" label="Keep my account" disabled={busy !== null} onPress={() => router.back()} />
        </View>
      </ScrollView>
      {busy === null && <BackButton />}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  page: { flex: 1, backgroundColor: color.white },
  body: { paddingHorizontal: 20, gap: 18 },
  hero: { alignItems: 'center', gap: 6 },
  goes: { borderRadius: 26, backgroundColor: color.section, paddingHorizontal: 18, paddingVertical: 8 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 60, paddingVertical: 6 },
  sure: { gap: 12 },
  typed: { textAlign: 'center' },
});
