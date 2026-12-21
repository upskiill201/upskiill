/** Code anything you like, or take on a challenge. */
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RunLanguage } from '@/lib/lesson/blocks';
import { Art } from '~/components/Art';
import { BackButton, TopStrip } from '~/components/BackButton';
import { CodePad } from '~/components/code/CodePad';
import { Switch } from '~/components/friends/Bits';
import { Glyph } from '~/components/Glyph';
import { arrive } from '~/components/onboarding/Option';
import { Txt } from '~/components/Txt';
import { CHALLENGES, LANGUAGES, STARTERS } from '~/lib/code/examples';
import { useSolved } from '~/lib/code/solved';
import { NAME } from '~/lib/code/typing';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { storage } from '~/lib/storage';
import { color } from '~/theme/tokens';

const LANGUAGE = 'code:language';
const draft = (l: RunLanguage) => `code:draft:${l}`;

export default function Code() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<'free' | 'challenges'>('free');
  const [language, setLanguage] = useState<RunLanguage>(() => {
    const last = storage.get(LANGUAGE);
    return LANGUAGES.find((l) => l === last) ?? 'python';
  });
  return (
    <KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={[styles.body, { paddingTop: insets.top + 66, paddingBottom: insets.bottom + 32 }]}>
        <View style={styles.hero}>
          <Art name="laptop" size={92} />
          <Txt size={32} weight="display" center leading={1.08} accessibilityRole="header">
            Code anything
          </Txt>
        </View>
        <Switch
          options={[
            { id: 'free', label: 'Your own' },
            { id: 'challenges', label: 'Challenges' },
          ]}
          value={mode}
          onChange={setMode}
        />
        {mode === 'challenges' ? (
          <Challenges />
        ) : (
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.chips} accessibilityRole="tablist">
              {LANGUAGES.map((l) => {
                const on = l === language;
                return (
                  <Pressable
                    key={l}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: on }}
                    onPress={() => {
                      if (on) return;
                      haptic.select();
                      play('tab');
                      storage.set(LANGUAGE, l);
                      setLanguage(l);
                    }}
                    style={[styles.chip, on && styles.chipOn]}
                  >
                    <Txt size={15.5} weight="heavy" color={on ? color.white : color.textSecondary} maxFontSizeMultiplier={1.15}>
                      {l === 'html' ? 'HTML & CSS' : NAME[l]}
                    </Txt>
                  </Pressable>
                );
              })}
            </ScrollView>
            <Own key={language} language={language} />
          </>
        )}
      </ScrollView>
      <TopStrip />
      <BackButton />
    </KeyboardAvoidingView>
  );
}

function Own({ language }: { language: RunLanguage }) {
  const starters = STARTERS[language];
  const [code, setCode] = useState(() => storage.get(draft(language)) ?? starters[0].code);
  // A fresh pad for each starter: nothing is left over from the last program.
  const [round, setRound] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => storage.set(draft(language), code), 400);
    return () => clearTimeout(timer);
  }, [code, language]);
  const from = (text: string) => {
    haptic.select();
    play('select');
    setCode(text);
    setRound(round + 1);
  };
  return (
    <>
      <CodePad key={round} language={language} code={code} onCode={setCode} minLines={9} />
      <Txt size={18} weight="display" leading={1.2} style={styles.from}>
        Start from
      </Txt>
      <View style={styles.starters}>
        {[...starters, { id: 'blank', label: 'An empty page', code: '' }].map((s) => (
          <Pressable key={s.id} accessibilityRole="button" onPress={() => from(s.code)} style={({ pressed }) => [styles.starter, pressed && styles.pressed]}>
            <Txt size={15} weight="heavy" color={color.brandDeep} maxFontSizeMultiplier={1.15}>
              {s.label}
            </Txt>
          </Pressable>
        ))}
      </View>
    </>
  );
}

function Challenges() {
  const { solved } = useSolved();
  const next = CHALLENGES.findIndex((c) => !solved.includes(c.id));
  return (
    <View>
      <Txt size={16.5} weight="bold" center color={color.inkSoft} style={styles.count}>
        {next === -1 ? 'You solved them all!' : `${solved.length} of ${CHALLENGES.length} solved, all in Python`}
      </Txt>
      {CHALLENGES.map((c, i) => {
        const done = solved.includes(c.id);
        return (
          <Animated.View key={c.id} entering={arrive(i)}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${c.title}. ${c.task}${done ? ' Solved.' : ''}`}
              onPress={() => {
                haptic.tap();
                play('next');
                router.push({ pathname: '/code/[id]', params: { id: c.id } });
              }}
              style={({ pressed }) => [styles.row, i === next && styles.nextRow, pressed && styles.pressed]}
            >
              <View style={[styles.number, done ? styles.done : i === next && styles.now]}>
                {done ? (
                  <Glyph name="check" size={22} strokeWidth={4.2} color={color.white} />
                ) : (
                  <Txt size={20} weight="display" leading={1.2} color={i === next ? color.white : color.textSecondary} maxFontSizeMultiplier={1}>
                    {i + 1}
                  </Txt>
                )}
              </View>
              <View style={styles.flex}>
                <Txt size={18} weight="display" leading={1.2}>
                  {c.title}
                </Txt>
                <Txt size={15} weight="bold" leading={1.3} color={color.inkSoft} numberOfLines={2}>
                  {c.task}
                </Txt>
              </View>
              <Glyph name="chevron" size={18} color={color.textMuted} />
            </Pressable>
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  page: { flex: 1, backgroundColor: color.white },
  body: { paddingHorizontal: 16, gap: 16 },
  hero: { alignItems: 'center', gap: 4 },
  bleed: { marginHorizontal: -16, flexGrow: 0 },
  chips: { gap: 8, paddingHorizontal: 16 },
  chip: { minHeight: 44, justifyContent: 'center', borderRadius: 22, backgroundColor: color.section, paddingHorizontal: 17 },
  chipOn: { backgroundColor: color.ink },
  from: { marginTop: 6 },
  starters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: -6 },
  starter: { minHeight: 44, justifyContent: 'center', borderRadius: 22, backgroundColor: color.band, paddingHorizontal: 16 },
  pressed: { opacity: 0.6 },
  count: { marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 80, borderRadius: 24, paddingHorizontal: 12, paddingVertical: 12 },
  nextRow: { backgroundColor: color.band },
  number: { width: 48, height: 48, borderRadius: 24, backgroundColor: color.section, alignItems: 'center', justifyContent: 'center' },
  now: { backgroundColor: color.brand },
  done: { backgroundColor: color.correct },
});
