/** The learner's own page or app, alive on the screen: tap it, type in it. */
import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Glyph } from '~/components/Glyph';
import { Txt } from '~/components/Txt';
import { createLink, type Link } from '~/lib/code/link';
import { ENGINE_PAGE } from '~/lib/code/page';
import type { EngineCommand, EngineEvent } from '~/lib/code/protocol';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { color } from '~/theme/tokens';
import { WebFrame, type FrameHandle } from './WebFrame';

const STUCK_MS = 15_000;

export interface StageHandle {
  /** Resolves null when what it was showing got stuck; it starts afresh by itself. */
  show: <T>(command: EngineCommand) => Promise<T | null>;
}

export interface LiveStageProps {
  kind: 'page' | 'phone';
  ref: Ref<StageHandle>;
  height: number;
  /** It just opened, or opened again: show something on it. */
  onOpen: () => void;
  onEvent?: (e: EngineEvent) => void;
  title: string;
  hint?: string;
  busy?: boolean;
  /** Beside the title. */
  action?: { label: string; onPress: () => void };
  /** Covers the screen, e.g. an error. */
  children?: ReactNode;
}

export function LiveStage({ kind, ref, height, onOpen, onEvent, title, hint, busy, action, children }: LiveStageProps) {
  const frame = useRef<FrameHandle>(null);
  const link = useRef<Link | null>(null);
  const [view, setView] = useState(1);
  const [up, setUp] = useState(false);

  const close = () => {
    link.current?.drop();
    link.current = null;
    setUp(false);
  };
  useImperativeHandle(ref, () => ({
    show: async <T,>(command: EngineCommand) => {
      if (!link.current) return null;
      const answer = await link.current.ask<T>(command, STUCK_MS);
      if (answer === null) {
        link.current = null;
        setUp(false);
        setView((v) => v + 1);
      }
      return answer;
    },
  }));
  useEffect(() => () => link.current?.drop(), []);

  return (
    <View style={[styles.box, kind === 'phone' && styles.phoneBox]}>
      <View style={styles.bar}>
        <Txt size={17} weight="display" leading={1.2} color={kind === 'phone' ? color.white : color.ink}>
          {title}
        </Txt>
        {hint && (
          <Txt size={13} weight="bold" color={color.textSecondary} maxFontSizeMultiplier={1.15}>
            {hint}
          </Txt>
        )}
        {action && (
          <Pressable
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => {
              haptic.tap();
              play('tab');
              action.onPress();
            }}
            style={[styles.action, kind === 'phone' && styles.actionDark]}
          >
            {kind === 'phone' && <Glyph name="refresh" size={15} strokeWidth={2.8} color={color.white} />}
            <Txt size={13.5} weight="heavy" color={kind === 'phone' ? color.white : color.brand} maxFontSizeMultiplier={1.15}>
              {action.label}
            </Txt>
          </Pressable>
        )}
      </View>
      <View style={kind === 'phone' ? styles.phone : styles.page}>
        <View style={[kind === 'phone' ? styles.screen : styles.sheet, { height }]}>
          <WebFrame
            key={view}
            ref={frame}
            html={ENGINE_PAGE}
            onLost={close}
            onEvent={(e) => {
              if (e.type === 'up') {
                link.current = createLink((id, c) => frame.current?.send(id, c));
                setUp(true);
                onOpen();
              } else if (e.type === 'answer') link.current?.hear(e);
              else if (e.type !== 'status') onEvent?.(e);
            }}
          />
          {(busy || !up) && (
            <View style={styles.wait} accessibilityLabel="Getting it ready">
              <ActivityIndicator size="large" color={color.brand} />
              {kind === 'phone' && (
                <Txt size={15} weight="bold" center color={color.inkSoft}>
                  Getting your phone ready. Only the first time is slow.
                </Txt>
              )}
            </View>
          )}
          {children}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: 22, backgroundColor: color.section, overflow: 'hidden' },
  phoneBox: { backgroundColor: color.indigo },
  bar: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingHorizontal: 16 },
  action: { minHeight: 34, flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 17, backgroundColor: color.white, paddingHorizontal: 13 },
  actionDark: { backgroundColor: color.chip },
  page: { paddingHorizontal: 8, paddingBottom: 8 },
  sheet: { borderRadius: 16, backgroundColor: color.white, overflow: 'hidden' },
  phone: { alignSelf: 'center', maxWidth: '92%', marginBottom: 20, marginTop: 4, borderRadius: 40, backgroundColor: color.ink, padding: 9 },
  screen: { width: 270, maxWidth: '100%', borderRadius: 32, backgroundColor: color.white, overflow: 'hidden' },
  wait: { position: 'absolute', right: 0, left: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', gap: 14, padding: 20, backgroundColor: color.white },
});
