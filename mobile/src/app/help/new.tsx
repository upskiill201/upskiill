/** Writing to us. */
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Art } from '~/components/Art';
import { BackButton } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { Problem } from '~/components/friends/Bits';
import { LeaveSheet } from '~/components/LeaveSheet';
import { MoodFace, MOODS } from '~/components/MoodFace';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { ASKS, TOPICS, useHelpActions, type Kind } from '~/lib/help';
import { useTry } from '~/lib/network';
import { play } from '~/lib/sounds';
import { color, font, mix, tint } from '~/theme/tokens';

export default function NewMessage() {
  const params = useLocalSearchParams<{ kind?: string }>();
  const insets = useSafeAreaInsets();
  const { send } = useHelpActions();
  const { busy, problem, run } = useTry();
  const [topic, setTopic] = useState<Kind>(TOPICS.some((t) => t.kind === params.kind) ? (params.kind as Kind) : 'HELP');
  const [mood, setMood] = useState<number | null>(null);
  const [text, setText] = useState('');
  const [leaving, setLeaving] = useState(false);

  const ask = ASKS.find((a) => a.kind === params.kind) ?? ASKS[0];
  const said = text.trim();
  const post = () =>
    void run('send', async () => {
      const id = await send(ask.kind === 'HELP' ? topic : ask.kind, said, ask.kind === 'FEEDBACK' && mood ? mood : undefined);
      haptic.success();
      play('sent');
      router.replace({ pathname: '/help/[id]', params: { id } });
    });

  return (
    <KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={[styles.body, { paddingTop: insets.top + 12 }]}>
        <View style={styles.hero}>
          <Art name={ask.art} size={88} />
          <Txt size={30} weight="display" center leading={1.1} accessibilityRole="header">
            {ask.title}
          </Txt>
        </View>
        {ask.kind === 'FEEDBACK' && (
          <View style={styles.moods} accessibilityRole="radiogroup">
            {MOODS.map((m) => {
              const on = mood === m.value;
              return (
                <Pressable
                  key={m.value}
                  accessibilityRole="radio"
                  accessibilityLabel={m.label}
                  accessibilityState={{ checked: on }}
                  onPress={() => {
                    haptic.select();
                    play('select');
                    setMood(m.value);
                  }}
                  style={[styles.mood, mood !== null && !on && styles.faint]}
                >
                  <View style={on && styles.grown}>
                    <MoodFace value={m.value} size={54} />
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
        {ask.kind === 'FEEDBACK' && mood !== null && (
          <Txt size={19} weight="display" center leading={1.2} accessibilityLiveRegion="polite">
            {MOODS[mood - 1].label}
          </Txt>
        )}
        {ask.kind === 'HELP' && (
          <View style={styles.topics} accessibilityRole="radiogroup">
            {TOPICS.map((t) => {
              const on = t.kind === topic;
              return (
                <Pressable
                  key={t.kind}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: on }}
                  onPress={() => {
                    haptic.select();
                    play('select');
                    setTopic(t.kind);
                  }}
                  style={[styles.topic, on && { backgroundColor: tint(ask.tone, 22) }]}
                >
                  <Txt size={15.5} weight="heavy" color={on ? mix(ask.tone, 70, color.ink) : color.textSecondary} maxFontSizeMultiplier={1.15}>
                    {t.label}
                  </Txt>
                </Pressable>
              );
            })}
          </View>
        )}
        <TextInput value={text} onChangeText={setText} multiline scrollEnabled={false} maxLength={4000} maxFontSizeMultiplier={1.3} placeholder={ask.hint} accessibilityLabel="Your message" placeholderTextColor={color.textMuted} style={styles.words} />
      </ScrollView>
      <View style={[styles.foot, { paddingBottom: insets.bottom + 12 }]}>
        <Problem>{problem}</Problem>
        <Button label="Send" disabled={said.length < 5} busy={busy !== null} onPress={post} />
      </View>
      <BackButton close onPress={() => (said ? setLeaving(true) : router.back())} />
      <LeaveSheet open={leaving} line="What you wrote will be gone." onStay={() => setLeaving(false)} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  body: { paddingHorizontal: 20, paddingBottom: 24, gap: 18 },
  hero: { alignItems: 'center', gap: 8, paddingHorizontal: 30 },
  moods: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  mood: { width: 62, height: 72, alignItems: 'center', justifyContent: 'center' },
  faint: { opacity: 0.4 },
  grown: { transform: [{ scale: 1.18 }] },
  topics: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  topic: { minHeight: 44, justifyContent: 'center', borderRadius: 22, backgroundColor: color.section, paddingHorizontal: 17 },
  words: { minHeight: 190, borderRadius: 24, backgroundColor: color.section, paddingHorizontal: 18, paddingTop: 16, paddingBottom: 16, textAlignVertical: 'top', fontFamily: font.bold, fontSize: 17, lineHeight: 25, color: color.ink },
  foot: { gap: 8, paddingHorizontal: 20, paddingTop: 12 },
});
