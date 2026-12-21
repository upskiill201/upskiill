/** The editor: lines that never wrap, numbered, with the keys an iPhone keyboard hides. */
import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import type { RunLanguage } from '@/lib/lesson/blocks';
import { Glyph } from '~/components/Glyph';
import { PressFace } from '~/components/PressFace';
import { Txt } from '~/components/Txt';
import { FILE, indentOf, KEYS, NAME, typed } from '~/lib/code/typing';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { color, font, shade } from '~/theme/tokens';

const LINE = 23;
const PAD = 14;

export interface EditorProps {
  language: RunLanguage;
  code: string;
  onCode: (code: string) => void;
  locked?: boolean;
  minLines?: number;
  errorLine?: number | null;
  /** What Reset goes back to. */
  resetTo?: string;
}

export function Editor({ language, code, onCode, locked, minLines = 5, errorLine, resetTo }: EditorProps) {
  const selection = useRef({ start: code.length, end: code.length });
  const sideways = useRef<ComponentRef<typeof ScrollView>>(null);
  const view = useRef({ x: 0, width: 0 });
  const [room, setRoom] = useState(0);
  const [letter, setLetter] = useState(9);

  const lines = code.split('\n');
  const height = Math.max(lines.length, minLines) * LINE + PAD * 2;
  const longest = lines.reduce((n, l) => Math.max(n, l.length), 0);

  /** Keeps the cursor in sight on a line wider than the phone. */
  const follow = () => {
    const at = selection.current.start;
    const x = (at - (code.lastIndexOf('\n', at - 1) + 1)) * letter;
    const { x: from, width } = view.current;
    if (x < from) sideways.current?.scrollTo({ x: Math.max(0, x - letter * 4), animated: true });
    else if (x > from + width - letter * 4) sideways.current?.scrollTo({ x: x - width + letter * 8, animated: true });
  };

  const insert = (text: string) => {
    haptic.select();
    play('select');
    const { start, end } = selection.current;
    onCode(code.slice(0, start) + text + code.slice(end));
    selection.current = { start: start + text.length, end: start + text.length };
  };

  return (
    <View style={styles.editor}>
      <View style={styles.bar}>
        <Txt weight="mono" size={13} color={color.textMuted} maxFontSizeMultiplier={1.15}>
          {FILE[language]}
        </Txt>
        {!locked && resetTo !== undefined && code !== resetTo && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Start again"
            hitSlop={8}
            onPress={() => {
              haptic.tap();
              play('back');
              onCode(resetTo);
            }}
            style={styles.reset}
          >
            <Glyph name="refresh" size={15} strokeWidth={2.8} color={color.white} />
            <Txt size={13} weight="heavy" color={color.white} maxFontSizeMultiplier={1.15}>
              Start again
            </Txt>
          </Pressable>
        )}
      </View>
      <View style={styles.sheet}>
        <View style={styles.gutter} accessible={false} importantForAccessibility="no-hide-descendants">
          {lines.map((_, i) => (
            <View key={i} style={[styles.number, errorLine === i + 1 && styles.bad]}>
              <Txt weight="mono" size={12} color={errorLine === i + 1 ? color.white : color.textMuted} maxFontSizeMultiplier={1}>
                {i + 1}
              </Txt>
            </View>
          ))}
        </View>
        <ScrollView
          ref={sideways}
          horizontal
          bounces={false}
          keyboardShouldPersistTaps="always"
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={32}
          onScroll={(e) => {
            view.current.x = e.nativeEvent.contentOffset.x;
          }}
          onLayout={(e) => {
            view.current.width = e.nativeEvent.layout.width;
            setRoom(e.nativeEvent.layout.width);
          }}
          style={styles.flex}
        >
          <TextInput
            style={[styles.code, { height, width: Math.max(room, (longest + 3) * letter + PAD) }]}
            multiline
            scrollEnabled={false}
            value={code}
            editable={!locked}
            onChangeText={(next) => onCode(typed(code, next, selection.current.start, language))}
            onSelectionChange={(e) => {
              selection.current = e.nativeEvent.selection;
              follow();
            }}
            accessibilityLabel={`${NAME[language]} code`}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="off"
            spellCheck={false}
            smartInsertDelete={false}
            keyboardAppearance="dark"
            selectionColor={color.gold}
            maxFontSizeMultiplier={1}
          />
        </ScrollView>
        <View style={styles.ruler} pointerEvents="none" accessible={false}>
          <Txt weight="mono" size={15} maxFontSizeMultiplier={1} onLayout={(e) => setLetter(e.nativeEvent.layout.width / 20)}>
            {'0'.repeat(20)}
          </Txt>
        </View>
      </View>
      {!locked && (
        <ScrollView horizontal keyboardShouldPersistTaps="always" showsHorizontalScrollIndicator={false} contentContainerStyle={styles.keys}>
          <Key label="Indent" shows="tab" onPress={() => insert(indentOf(language))} />
          {KEYS[language].map((k) => (
            <Key key={k} label={k} shows={k.trim()} onPress={() => insert(k)} />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const Key = ({ label, shows, onPress }: { label: string; shows: string; onPress: () => void }) => (
  <PressFace face={color.inkSoft} lip={shade(color.inkSoft)} radius={10} depth={2} label={label} onPress={onPress} style={styles.key}>
    <Txt weight="mono" size={15} color={color.white} maxFontSizeMultiplier={1}>
      {shows}
    </Txt>
  </PressFace>
);

const styles = StyleSheet.create({
  flex: { flex: 1 },
  editor: { borderRadius: 20, backgroundColor: color.ink, overflow: 'hidden' },
  bar: { minHeight: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 16, paddingRight: 8 },
  reset: { minHeight: 32, flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 16, backgroundColor: color.chip, paddingHorizontal: 12 },
  sheet: { flexDirection: 'row' },
  gutter: { paddingTop: PAD, paddingLeft: 8, width: 38 },
  number: { height: LINE, alignItems: 'flex-end', justifyContent: 'center', borderRadius: 6, paddingRight: 6 },
  bad: { backgroundColor: color.wrong },
  code: { paddingTop: PAD, paddingBottom: PAD, paddingLeft: 6, paddingRight: 0, fontFamily: font.mono, fontSize: 15, lineHeight: LINE, color: color.white, textAlignVertical: 'top' },
  ruler: { position: 'absolute', opacity: 0, left: 0, top: 0 },
  keys: { gap: 6, paddingHorizontal: 12, paddingTop: 2, paddingBottom: 12 },
  key: { minWidth: 42, height: 40, paddingHorizontal: 11, alignItems: 'center', justifyContent: 'center' },
});
