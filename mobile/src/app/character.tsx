/** Build your character. Every choice is shown on you, so you see it before you tap it. */
import { router } from 'expo-router';
import { memo, useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import Animated, { FadeIn, useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AVATAR_PARTS, avatarFromUrl, builtAvatarUrl, encodeAvatar, randomAvatar, seedAvatar, type AvatarConfig, type AvatarPart } from '@/lib/avatar/avatar';
import { AVATAR_BG, AVATAR_CLOSE_PARTS, AVATAR_HAIR, AVATAR_SHIRT, AVATAR_SKIN, avatarSvg } from '@/lib/avatar/draw';
import { PERSONAS } from '@/lib/avatar/personas';
import { BackButton } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { Glyph } from '~/components/Glyph';
import { LeaveSheet } from '~/components/LeaveSheet';
import { Tap } from '~/components/Tap';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { useSaveProfile } from '~/lib/profile';
import { useMe } from '~/lib/queries';
import { play } from '~/lib/sounds';
import { LIVELY } from '~/theme/motion';
import { color } from '~/theme/tokens';

interface Section {
  part: AvatarPart;
  title: string;
  /** A colour each, instead of a face each. */
  dots?: string[];
}

const TABS: { label: string; sections: Section[] }[] = [
  { label: 'Characters', sections: [] },
  {
    label: 'Face',
    sections: [
      { part: 'skin', title: 'Skin', dots: AVATAR_SKIN },
      { part: 'head', title: 'Face shape' },
      { part: 'blush', title: 'Cheeks' },
    ],
  },
  {
    label: 'Hair',
    sections: [
      { part: 'hairColor', title: 'Color', dots: AVATAR_HAIR },
      { part: 'hair', title: 'Style' },
    ],
  },
  {
    label: 'Eyes',
    sections: [
      { part: 'eyes', title: 'Eyes' },
      { part: 'brows', title: 'Brows' },
      { part: 'glasses', title: 'Glasses' },
    ],
  },
  {
    label: 'Mouth',
    sections: [
      { part: 'mouth', title: 'Mouth' },
      { part: 'beard', title: 'Facial hair' },
    ],
  },
  {
    label: 'Style',
    sections: [
      { part: 'shirt', title: 'Color', dots: AVATAR_SHIRT },
      { part: 'outfit', title: 'Outfit' },
      { part: 'extra', title: 'Extras' },
      { part: 'bg', title: 'Background', dots: AVATAR_BG },
    ],
  },
];

const GAP = 12;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export default function Character() {
  const { data: me } = useMe();
  return me ? <Builder start={avatarFromUrl(me.avatarUrl) ?? seedAvatar(me.id)} /> : <View style={styles.page} />;
}

function Builder({ start }: { start: AvatarConfig }) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const save = useSaveProfile();
  const [first] = useState(start);
  const [look, setLook] = useState(start);
  const [tab, setTab] = useState(0);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);
  const code = encodeAvatar(look);
  const changed = code !== encodeAvatar(first);
  const persona = useMemo(() => PERSONAS.find((p) => encodeAvatar(p.config) === code), [code]);
  const list = useRef<ComponentRef<typeof ScrollView>>(null);
  const big = Math.min(250, height * 0.27, width - 40);
  const tile = Math.floor((width - 40 - GAP * 2) / 3);

  const wear = (next: AvatarConfig) => {
    setProblem(null);
    setLook(next);
  };
  const keep = async () => {
    setBusy(true);
    setProblem(null);
    try {
      await save({ avatarUrl: builtAvatarUrl(look) });
      haptic.success();
      play('saved');
      router.back();
    } catch (e) {
      setProblem(e instanceof Error ? e.message : "That didn't save. Try again in a moment.");
      setBusy(false);
    }
  };

  return (
    <View style={styles.page}>
      <View style={[styles.stage, { backgroundColor: AVATAR_BG[look.bg], paddingTop: insets.top + 48 }]}>
        <Bouncing code={code}>
          <Look look={look} size={big} />
        </Bouncing>
      </View>

      <View style={styles.words} accessibilityLiveRegion="polite">
        <Txt size={22} weight="display" center leading={1.1} numberOfLines={1}>
          {persona ? persona.name : 'Your character'}
        </Txt>
        <Txt size={14.5} weight="bold" center color={color.inkSoft} numberOfLines={1}>
          {persona ? persona.line : 'Tap anything to change it.'}
        </Txt>
      </View>

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs} accessibilityRole="tablist">
          {TABS.map((t, i) => (
            <Tap
              key={t.label}
              accessibilityRole="tab"
              accessibilityState={{ selected: i === tab }}
              feel="select"
              sound="next"
              onPress={() => {
                setTab(i);
                list.current?.scrollTo({ y: 0, animated: false });
              }}
              style={[styles.tab, i === tab && styles.tabOn]}
            >
              <Txt size={15.5} weight="heavy" color={i === tab ? color.white : color.inkSoft} maxFontSizeMultiplier={1.2}>
                {t.label}
              </Txt>
            </Tap>
          ))}
        </ScrollView>
      </View>

      <ScrollView ref={list} style={styles.flex} showsVerticalScrollIndicator={false} contentContainerStyle={styles.options}>
        <Animated.View key={tab} entering={FadeIn.duration(160)} style={styles.sections}>
          {tab === 0 ? (
            <View style={styles.grid}>
              {PERSONAS.map((p) => {
                const on = encodeAvatar(p.config) === code;
                return (
                  <Tap feel="select" sound="next" key={p.id} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={`${p.name}. ${p.vibe}`} onPress={() => wear(p.config)} style={[styles.persona, { width: tile }]}>
                    <View style={[styles.ring, on && styles.ringOn]}>
                      <Look look={p.config} size={tile - 12} />
                    </View>
                    <Txt size={13.5} weight="heavy" center leading={1.2} maxFontSizeMultiplier={1.15}>
                      {p.name}
                    </Txt>
                    <Txt size={12.5} weight="bold" center color={color.textSecondary} leading={1.2} maxFontSizeMultiplier={1.15}>
                      {p.vibe}
                    </Txt>
                  </Tap>
                );
              })}
            </View>
          ) : (
            TABS[tab].sections.map((s) => (
              <View key={s.part} style={styles.section}>
                <Txt size={19} weight="display" leading={1.15}>
                  {s.title}
                </Txt>
                <View style={styles.grid}>
                  {range(AVATAR_PARTS[s.part]).map((v) => {
                    const on = look[s.part] === v;
                    return (
                      <Tap
                        key={v}
                        accessibilityRole="radio"
                        accessibilityState={{ checked: on }}
                        accessibilityLabel={`${s.title} ${v + 1}`}
                        feel="select"
                        sound="next"
                        onPress={() => wear({ ...look, [s.part]: v })}
                        style={[s.dots ? styles.dotRing : styles.ring, on && styles.ringOn]}
                      >
                        {s.dots ? <View style={[styles.dot, { backgroundColor: s.dots[v] }]} /> : <Look look={{ ...look, [s.part]: v }} close={AVATAR_CLOSE_PARTS.has(s.part)} size={tile - 12} />}
                      </Tap>
                    );
                  })}
                </View>
              </View>
            ))
          )}
        </Animated.View>
      </ScrollView>

      <View style={[styles.foot, { paddingBottom: insets.bottom + 12 }]}>
        {problem && (
          <Txt size={14.5} weight="bold" center color={color.wrongInk} accessibilityLiveRegion="assertive">
            {problem}
          </Txt>
        )}
        <Button label="That's me" busy={busy} disabled={!changed} onPress={() => void keep()} />
      </View>

      <BackButton close onPress={() => (changed ? setLeaving(true) : router.back())} />
      <Tap
        accessibilityRole="button"
        accessibilityLabel="Surprise me"
        feel="press"
        sound="plant"
        onPress={() => {
          setProblem(null);
          setLook(randomAvatar());
        }}
        style={[styles.shuffle, { top: insets.top + 6 }]}
      >
        <Glyph name="refresh" size={20} />
        <Txt size={15} weight="heavy" maxFontSizeMultiplier={1.15}>
          Surprise me
        </Txt>
      </Tap>
      <LeaveSheet open={leaving} line="Your new look isn't saved yet." onStay={() => setLeaving(false)} />
    </View>
  );
}

/** A character on their own colour, edge to edge. `close` comes in on the face. */
const Look = memo(
  function Look({ look, size, close }: { look: AvatarConfig; size: number; close?: boolean }) {
    return (
      <View style={[styles.look, { width: size, height: size, backgroundColor: AVATAR_BG[look.bg] }]} accessible={false}>
        <SvgXml xml={avatarSvg(look, { shape: 'bare', close })} width={size} height={size} />
      </View>
    );
  },
  (a, b) => a.size === b.size && a.close === b.close && encodeAvatar(a.look) === encodeAvatar(b.look),
);

/** A small hop whenever something changes. */
function Bouncing({ code, children }: { code: string; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const t = useSharedValue(1);
  const was = useRef(code);
  useEffect(() => {
    if (was.current === code) return;
    was.current = code;
    if (!reduce) t.set(withSequence(withTiming(0.95, { duration: 70 }), withSpring(1, LIVELY)));
  }, [code, reduce, t]);
  const hop = useAnimatedStyle(() => ({ transform: [{ scale: t.get() }] }));
  return <Animated.View style={[styles.hop, hop]}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  flex: { flex: 1 },
  stage: { alignItems: 'center', overflow: 'hidden' },
  hop: { transformOrigin: 'bottom' },
  look: { overflow: 'hidden', borderRadius: 18 },
  words: { paddingHorizontal: 20, paddingTop: 12, gap: 2 },
  tabs: { gap: 8, paddingHorizontal: 20, paddingVertical: 12 },
  tab: { minHeight: 44, justifyContent: 'center', borderRadius: 22, backgroundColor: color.section, paddingHorizontal: 16 },
  tabOn: { backgroundColor: color.brand },
  options: { paddingHorizontal: 20, paddingBottom: 24 },
  sections: { gap: 22 },
  section: { gap: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
  persona: { alignItems: 'center', gap: 2, paddingBottom: 8 },
  ring: { borderRadius: 24, borderWidth: 4, borderColor: color.white, padding: 2 },
  dotRing: { borderRadius: 999, borderWidth: 4, borderColor: color.white, padding: 1 },
  ringOn: { borderColor: color.brand },
  dot: { width: 50, height: 50, borderRadius: 25, borderWidth: 1.5, borderColor: color.border },
  foot: { paddingHorizontal: 20, paddingTop: 10, gap: 8, borderTopWidth: 1.5, borderTopColor: color.border },
  shuffle: { position: 'absolute', right: 12, height: 44, flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 22, borderWidth: 2, borderColor: color.border, backgroundColor: color.white, paddingHorizontal: 14 },
});
