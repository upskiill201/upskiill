/** The "more" menu on anything a person wrote: take it down if it's yours, report it or block them if it isn't. */
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Button } from '~/components/Button';
import { Glyph, type GlyphName } from '~/components/Glyph';
import { Sheet } from '~/components/Sheet';
import { TeySays } from '~/components/Tey';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { first, report, useFriendActions, useTry, type ReportReason, type ReportTarget } from '~/lib/network';
import type { Person } from '~/shared/network-types';
import { color } from '~/theme/tokens';
import { Problem } from './Bits';

export interface About {
  target: ReportTarget;
  id: string;
  /** "this post", "Ana" */
  thing: string;
  who?: Person;
  /** Theirs to take down: what the button says, and what it does. */
  remove?: { label: string; warn: string; run: () => Promise<unknown> };
}

const REASONS: { id: ReportReason; label: string }[] = [
  { id: 'UNKIND', label: 'It’s unkind or bullying' },
  { id: 'SPAM', label: 'It’s spam, or selling something' },
  { id: 'UNSAFE', label: 'It’s not safe or okay for learners' },
  { id: 'OTHER', label: 'Something else' },
];

type Step = 'menu' | 'why' | 'thanks' | 'block' | 'remove';

export function SafetySheet({ about, onClose, onGone }: { about: About | null; onClose: () => void; /** They were blocked, or it was taken down. */ onGone?: () => void }) {
  return (
    <Sheet open={about !== null} onClose={onClose} label="More">
      {about && <Body key={about.id} about={about} onClose={onClose} onGone={onGone} />}
    </Sheet>
  );
}

function Body({ about, onClose, onGone }: { about: About; onClose: () => void; onGone?: () => void }) {
  const { block } = useFriendActions();
  const { busy, problem, run } = useTry();
  const { who, remove } = about;
  const [step, setStep] = useState<Step>('menu');
  const gone = () => {
    onClose();
    onGone?.();
  };

  if (step === 'why')
    return (
      <View style={styles.box}>
        <Title>What&apos;s wrong?</Title>
        <View>
          {REASONS.map((r) => (
            <Line key={r.id} label={r.label} disabled={busy !== null} onPress={() => void run(r.id, () => report(about.target, about.id, r.id)).then((ok) => ok && setStep('thanks'))} />
          ))}
        </View>
        <Problem>{problem}</Problem>
      </View>
    );
  if (step === 'thanks')
    return (
      <View style={styles.box}>
        <TeySays pose="waving" lineKey="thanks" line="Thank you for telling us. A real person at Teyro will look at it." />
        {who && <Button kind="quiet" tone={color.wrongInk} label={`Block ${first(who.name)}`} onPress={() => setStep('block')} />}
        <Button label="Done" onPress={onClose} />
      </View>
    );
  if (step === 'block' && who)
    return (
      <View style={styles.box}>
        <Title>{`Block ${first(who.name)}?`}</Title>
        <Txt weight="bold" center color={color.inkSoft}>
          You won&apos;t see each other as friends any more, and you won&apos;t see what they post. They aren&apos;t told.
        </Txt>
        <Problem>{problem}</Problem>
        <Button tone={color.wrong} label="Block" busy={busy !== null} onPress={() => void run('block', () => block(who)).then((ok) => ok && gone())} />
        <Button kind="quiet" label="Cancel" onPress={onClose} />
      </View>
    );
  if (step === 'remove' && remove)
    return (
      <View style={styles.box}>
        <Title>{`${remove.label}?`}</Title>
        <Txt weight="bold" center color={color.inkSoft}>
          {remove.warn}
        </Txt>
        <Problem>{problem}</Problem>
        <Button tone={color.wrong} label={remove.label} busy={busy !== null} onPress={() => void run('remove', remove.run).then((ok) => ok && gone())} />
        <Button kind="quiet" label="Keep it" onPress={onClose} />
      </View>
    );
  return (
    <View>
      {remove && <Line icon="close" label={remove.label} tone={color.wrongInk} onPress={() => setStep('remove')} />}
      {who && <Line icon="flag" label={`Report ${about.thing}`} onPress={() => setStep('why')} />}
      {who && <Line icon="lock" label={`Block ${first(who.name)}`} tone={color.wrongInk} onPress={() => setStep('block')} />}
    </View>
  );
}

const Title = ({ children }: { children: React.ReactNode }) => (
  <Txt size={26} weight="display" center leading={1.12} accessibilityRole="header">
    {children}
  </Txt>
);

function Line({ icon, label, tone = color.ink, disabled, onPress }: { icon?: GlyphName; label: string; tone?: string; disabled?: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={() => {
        haptic.tap();
        onPress();
      }}
      style={({ pressed }) => [styles.line, (pressed || disabled) && styles.faint]}
    >
      {icon && <Glyph name={icon} size={22} color={tone} />}
      <Txt size={17} weight="heavy" color={tone} style={styles.flex}>
        {label}
      </Txt>
      {!icon && <Glyph name="chevron" size={17} color={color.textMuted} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  box: { gap: 12 },
  line: { minHeight: 58, flexDirection: 'row', alignItems: 'center', gap: 14, borderBottomWidth: 1.5, borderBottomColor: color.section },
  faint: { opacity: 0.5 },
});
