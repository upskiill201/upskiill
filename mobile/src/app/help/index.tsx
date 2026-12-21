/** Help: four ways to write to us, what we've said to each other, and the quick answers. */
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Art } from '~/components/Art';
import { BackButton } from '~/components/BackButton';
import { Heading } from '~/components/friends/Bits';
import { Glyph } from '~/components/Glyph';
import { LoadFailed } from '~/components/LoadFailed';
import { arrive } from '~/components/onboarding/Option';
import { PressFace } from '~/components/PressFace';
import { page, Scene } from '~/components/Scene';
import { Skeleton } from '~/components/Skeleton';
import { Tey } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { ANSWERS, ASKS, kindOf, STATUS, useTickets, type Ticket } from '~/lib/help';
import { ago } from '~/lib/network';
import { play, playTap } from '~/lib/sounds';
import { color, shade, tint } from '~/theme/tokens';

export default function Help() {
  const insets = useSafeAreaInsets();
  const { data, error, isValidating, mutate } = useTickets();
  return (
    <View style={page.root}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom }}>
        <Scene height={222}>
          <View style={styles.tey}>
            <Tey pose="waving" size={150} />
          </View>
        </Scene>
        <View style={page.body}>
          <View style={styles.words}>
            <Txt size={32} weight="display" center leading={1.08} accessibilityRole="header">
              How can we help?
            </Txt>
            <Txt size={16} weight="bold" center color={color.inkSoft}>
              Real people read every message, and answer you right here.
            </Txt>
          </View>
          <View style={styles.asks}>
            {ASKS.map((a, i) => (
              <Animated.View key={a.kind} entering={arrive(i)} style={styles.half}>
                <PressFace
                  face={a.tone}
                  lip={shade(a.tone)}
                  radius={26}
                  depth={5}
                  label={a.label}
                  onPress={() => {
                    haptic.press();
                    playTap();
                    router.push({ pathname: '/help/new', params: { kind: a.kind } });
                  }}
                  style={styles.ask}
                >
                  <View style={styles.askArt}>
                    <Art name={a.art} size={54} />
                  </View>
                  <Txt size={18} weight="display" center leading={1.12} color={color.white} maxFontSizeMultiplier={1.15}>
                    {a.label}
                  </Txt>
                </PressFace>
              </Animated.View>
            ))}
          </View>

          {data ? (
            data.length > 0 && (
              <>
                <Heading>Your messages</Heading>
                {data.map((t) => (
                  <Message key={t.id} t={t} />
                ))}
              </>
            )
          ) : error ? (
            <LoadFailed line="I couldn't load your messages. Check your connection?" busy={isValidating} onRetry={() => void mutate()} />
          ) : (
            <View accessible accessibilityLabel="Loading your messages">
              <Skeleton height={84} radius={24} />
            </View>
          )}

          <Heading>Quick answers</Heading>
          <View>
            {ANSWERS.map((a) => (
              <Answer key={a.q} {...a} />
            ))}
          </View>
        </View>
      </ScrollView>
      <BackButton />
    </View>
  );
}

function Message({ t }: { t: Ticket }) {
  const look = kindOf(t.kind);
  const status = STATUS[t.status];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${t.userUnread ? 'New answer. ' : ''}${t.subject}. ${status.label}.`}
      onPress={() => {
        haptic.tap();
        play('next');
        router.push({ pathname: '/help/[id]', params: { id: t.id } });
      }}
      style={({ pressed }) => [styles.message, t.userUnread && { backgroundColor: color.correctBg }, pressed && styles.pressed]}
    >
      <View style={[styles.messageArt, { backgroundColor: t.userUnread ? color.white : tint(look.tone, 13) }]}>
        <Art name={look.art} size={34} />
      </View>
      <View style={styles.flex}>
        <Txt size={17} weight="heavy" numberOfLines={1} leading={1.25}>
          {t.subject}
        </Txt>
        {t.preview && (
          <Txt size={15} weight="bold" numberOfLines={1} color={color.inkSoft}>
            {t.preview.fromTeyro ? 'Teyro: ' : 'You: '}
            {t.preview.text}
          </Txt>
        )}
        <Txt size={13.5} weight="heavy" color={status.tone}>
          {status.label}, {ago(t.lastActivityAt)}
        </Txt>
      </View>
      <Glyph name="chevron" size={18} color={color.textMuted} />
    </Pressable>
  );
}

function Answer({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.answer}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => {
          haptic.select();
          play(open ? 'sheetClose' : 'sheetOpen');
          setOpen(!open);
        }}
        style={styles.q}
      >
        <Txt size={17} weight="heavy" leading={1.3} style={styles.flex}>
          {q}
        </Txt>
        <Glyph name={open ? 'chevronUp' : 'chevronDown'} size={18} color={open ? color.brand : color.textMuted} />
      </Pressable>
      {open && (
        <Animated.View entering={FadeInDown.duration(180)}>
          <Txt size={16} weight="semibold" leading={1.5} color={color.inkSoft} style={styles.a}>
            {a}
          </Txt>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  tey: { marginBottom: 22 },
  words: { gap: 6 },
  asks: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  half: { flexBasis: '46%', flexGrow: 1 },
  ask: { minHeight: 138, alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 8, paddingVertical: 14 },
  askArt: { width: 76, height: 76, borderRadius: 38, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  message: { flexDirection: 'row', alignItems: 'center', gap: 13, borderRadius: 24, backgroundColor: color.section, paddingHorizontal: 14, paddingVertical: 13 },
  messageArt: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6 },
  answer: { borderBottomWidth: 1.5, borderBottomColor: color.section },
  q: { minHeight: 60, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  a: { paddingBottom: 18, paddingRight: 24 },
});
