/** One conversation with the people at Teyro. */
import { useLocalSearchParams } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton, TopStrip } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { Problem } from '~/components/friends/Bits';
import { Glyph } from '~/components/Glyph';
import { LoadFailed } from '~/components/LoadFailed';
import { PressFace } from '~/components/PressFace';
import { Skeleton } from '~/components/Skeleton';
import { Tey, TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { ApiError } from '~/lib/api';
import { haptic } from '~/lib/haptics';
import { kindOf, useHelpActions, useThread } from '~/lib/help';
import { ago, useTry } from '~/lib/network';
import { play } from '~/lib/sounds';
import { color, font, shade } from '~/theme/tokens';

export default function Conversation() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { data: t, error, isValidating, mutate } = useThread(id);
  const { reply, solve } = useHelpActions();
  const { busy, problem, run } = useTry();
  const [text, setText] = useState('');
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);

  const ready = text.trim().length > 0;
  const gone = !t && error instanceof ApiError && error.status === 404;
  const send = () =>
    void run('send', async () => {
      await reply(id, text.trim());
      haptic.success();
      play('sent');
      setText('');
    });

  return (
    <KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        ref={scroll}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: false })}
        contentContainerStyle={[styles.body, { paddingTop: insets.top + 68 }]}
      >
        {t ? (
          <>
            <View style={styles.head}>
              <Txt size={26} weight="display" center leading={1.12} accessibilityRole="header">
                {t.subject}
              </Txt>
              <Txt size={14} weight="bold" center color={color.textSecondary}>
                {kindOf(t.kind).label}  ·  {t.publicId}
              </Txt>
            </View>
            {t.replies.map((r) => (
              <Animated.View key={r.id} entering={FadeInDown.duration(200)} style={r.fromTeyro ? styles.theirs : styles.mine} accessible>
                {r.fromTeyro && (
                  <View style={styles.tey}>
                    <Tey pose="cheering" size={38} still />
                  </View>
                )}
                <View style={styles.shrink}>
                  <View style={[styles.bubble, r.fromTeyro ? styles.said : styles.wrote]}>
                    <Txt size={16.5} weight="semibold" leading={1.45} selectable color={r.fromTeyro ? color.ink : color.white}>
                      {r.message}
                    </Txt>
                  </View>
                  <Txt size={13} weight="bold" color={color.textSecondary} style={[styles.time, !r.fromTeyro && styles.right]}>
                    {r.fromTeyro ? `Teyro, ${ago(r.createdAt)}` : ago(r.createdAt)}
                  </Txt>
                </View>
              </Animated.View>
            ))}
            {t.status === 'OPEN' && <TeySays pose="cheering" lineKey="got" line="We got it! Someone at Teyro will read this and answer right here. I'll put it in your news." />}
            {t.status === 'CLOSED' && <TeySays pose="waving" lineKey="solved" line="Solved! If it comes back, write here and we'll pick it up again." />}
          </>
        ) : gone ? (
          <TeySays pose="thinking" lineKey="gone" line="I can't find that message any more." />
        ) : error ? (
          <LoadFailed line="I couldn't open this. Check your connection?" busy={isValidating} onRetry={() => void mutate()} />
        ) : (
          <View style={styles.bones} accessible accessibilityLabel="Opening your message">
            <Skeleton height={32} width="70%" radius={12} />
            <Skeleton height={96} radius={24} />
            <Skeleton height={70} width="80%" radius={24} />
          </View>
        )}
      </ScrollView>
      {t && (
        <View style={[styles.bar, { paddingBottom: insets.bottom + 10 }]}>
          <Problem>{problem}</Problem>
          {t.status === 'ANSWERED' && !ready && (
            <Button
              kind="quiet"
              tone={color.correctInk}
              label="That solved it"
              busy={busy === 'solve'}
              onPress={() =>
                void run('solve', async () => {
                  await solve(t);
                  haptic.success();
                  play('saved');
                })
              }
            />
          )}
          <View style={styles.write}>
            <TextInput value={text} onChangeText={setText} multiline maxLength={4000} maxFontSizeMultiplier={1.3} placeholder="Write back" accessibilityLabel="Your message" placeholderTextColor={color.textMuted} style={styles.input} />
            <PressFace face={ready ? color.brand : color.section} lip={ready ? shade(color.brand) : color.border} radius={22} depth={3} label="Send" state={{ busy: busy === 'send' }} disabled={!ready || busy !== null} onPress={send} style={styles.send}>
              {busy === 'send' ? <ActivityIndicator size="small" color={color.white} /> : <Glyph name="send" size={21} color={ready ? color.white : color.textMuted} />}
            </PressFace>
          </View>
        </View>
      )}
      <TopStrip />
      <BackButton />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  body: { paddingHorizontal: 18, paddingBottom: 22, gap: 14 },
  head: { gap: 4, paddingHorizontal: 20, paddingBottom: 4 },
  shrink: { flexShrink: 1 },
  theirs: { alignSelf: 'flex-start', maxWidth: '90%', flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  mine: { alignSelf: 'flex-end', maxWidth: '82%' },
  tey: { width: 46, height: 46, borderRadius: 23, backgroundColor: color.band, alignItems: 'center', overflow: 'hidden', paddingTop: 2 },
  bubble: { borderRadius: 22, paddingHorizontal: 16, paddingVertical: 12 },
  said: { backgroundColor: color.section, borderTopLeftRadius: 6 },
  wrote: { backgroundColor: color.brand, borderBottomRightRadius: 6 },
  time: { marginTop: 4, marginHorizontal: 6 },
  right: { textAlign: 'right' },
  bones: { alignItems: 'center', gap: 14 },
  bar: { gap: 10, paddingHorizontal: 14, paddingTop: 10, borderTopWidth: 1.5, borderTopColor: color.section, backgroundColor: color.white },
  write: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  input: { flex: 1, minHeight: 46, maxHeight: 130, borderRadius: 23, backgroundColor: color.section, paddingHorizontal: 18, paddingTop: 12, paddingBottom: 12, fontFamily: font.bold, fontSize: 16, color: color.ink },
  send: { width: 46, height: 43, alignItems: 'center', justifyContent: 'center' },
});
