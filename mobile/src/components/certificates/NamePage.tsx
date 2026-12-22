/** The real name for a learner's certificates: typed once, seen on the paper as it's typed, then confirmed. */
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Modal, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CERTIFICATE_NAME_MAX, certificateNameProblem, normaliseCertificateName, type CertificateNameState } from '@/lib/certificates/name';
import { BackButton } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { Field } from '~/components/Field';
import { Tap } from '~/components/Tap';
import { Problem } from '~/components/friends/Bits';
import { Glyph } from '~/components/Glyph';
import { Txt } from '~/components/Txt';
import { nameMode, useSaveCertificateName, type NameMode } from '~/lib/certificates';
import { haptic } from '~/lib/haptics';
import { useTry } from '~/lib/network';
import { play } from '~/lib/sounds';
import { lively } from '~/theme/motion';
import { color, tint } from '~/theme/tokens';
import { Paper } from './Paper';

const TITLE: Record<NameMode, string> = { claim: 'Claim your certificate', confirm: 'Is this your real name?', edit: 'Correct your certificate name', locked: 'Your certificate name' };
const DO: Record<NameMode, string> = { claim: 'Claim my certificate', confirm: 'Confirm my name', edit: 'Save correction', locked: '' };
const day = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'long' });

interface NamePageProps {
  open: boolean;
  state: CertificateNameState | undefined;
  /** The course just finished. */
  course?: string;
  onClose: () => void;
}

export function NamePage({ open, state, ...rest }: NamePageProps) {
  return (
    <Modal visible={open && state !== undefined} animationType="slide" onRequestClose={rest.onClose}>
      {open && state && <Body {...rest} state={state} />}
    </Modal>
  );
}

function Body({ state, course, onClose }: { state: CertificateNameState; course?: string; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  // Fixed on arrival: saving changes the state, not the page it was saved from.
  const [was] = useState(state);
  const mode = nameMode(was);
  const save = useSaveCertificateName();
  const { busy, problem, run } = useTry();
  const [value, setValue] = useState(() => {
    const start = normaliseCertificateName(was.name ?? was.suggested);
    return certificateNameProblem(start) ? '' : start;
  });
  const [left, setLeft] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const name = normaliseCertificateName(value);
  const wrong = certificateNameProblem(name);
  const same = mode === 'edit' && name === was.name;
  const intro = {
    claim: course ? `You finished ${course}. Which name should I print?` : "You've earned a certificate. Which name should I print?",
    confirm: `Your certificates say "${was.suggested}". Confirm it, or fix it so employers see your real name.`,
    edit: 'You can correct it once. After that, our team can change it for you.',
    locked: 'This is the name on all your certificates.',
  }[mode];

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.page}>
      <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive" showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content, { paddingTop: insets.top + 58 }]}>
        <View style={styles.words}>
          <Txt size={30} weight="display" center leading={1.1} accessibilityRole="header">
            {TITLE[mode]}
          </Txt>
          <Txt weight="bold" center color={color.inkSoft}>
            {intro}
          </Txt>
        </View>
        <Animated.View entering={lively(ZoomIn)} style={styles.paper}>
          <Paper name={mode === 'locked' ? (was.name ?? '') : name} course={course} width={Math.min(width - 40, height * 0.5)} />
        </Animated.View>
        {mode === 'locked' ? (
          <View style={styles.box}>
            <Txt weight="heavy">Confirmed{was.confirmedAt ? ` on ${day(was.confirmedAt)}` : ''}</Txt>
            <Txt weight="bold" color={color.inkSoft}>
              Spelled wrong, or has your name changed? Our team can update it on every certificate.
            </Txt>
          </View>
        ) : (
          <>
            <View style={styles.gap}>
              <Field
                label="First name and surname"
                value={value}
                onChangeText={setValue}
                onBlur={() => {
                  setLeft(true);
                  setValue(name);
                }}
                maxLength={CERTIFICATE_NAME_MAX + 10}
                autoCapitalize="words"
                autoComplete="name"
                textContentType="name"
                returnKeyType="done"
              />
              <Txt size={14} weight="bold" color={left && wrong ? color.wrongInk : color.textSecondary}>
                {left && wrong ? wrong : 'Exactly as it is on your ID. Employers may check it.'}
              </Txt>
            </View>
            <Tap
              accessibilityRole="checkbox"
              accessibilityState={{ checked: agreed }}
              accessibilityLabel="I confirm this is my real name."
              feel="select"
              sound={agreed ? 'toggleOff' : 'toggleOn'}
              onPress={() => {
                setAgreed(!agreed);
              }}
              style={[styles.agree, agreed && styles.agreed]}
            >
              <View style={[styles.tick, agreed && styles.ticked]}>{agreed && <Glyph name="check" size={17} strokeWidth={4} color={color.white} />}</View>
              <Txt weight="heavy" style={styles.flex}>
                I confirm this is my real name.
              </Txt>
            </Tap>
            <Txt size={14} weight="bold" center color={color.textSecondary}>
              {mode === 'edit' && was.editableUntil ? `This is your one correction, open until ${day(was.editableUntil)}.` : 'You can correct it once within 7 days.'}
              {was.held > 0 && mode !== 'claim' ? ' It updates every certificate you have.' : ''}
            </Txt>
          </>
        )}
      </ScrollView>
      <View style={[styles.foot, { paddingBottom: insets.bottom + 12 }]}>
        <Problem>{problem}</Problem>
        {mode === 'locked' ? (
          <Button
            label="Contact our team"
            onPress={() => {
              onClose();
              router.push('/help');
            }}
          />
        ) : (
          <Button
            label={DO[mode]}
            disabled={wrong !== null || !agreed || same}
            busy={busy !== null}
            onPress={() =>
              void run('save', () => save(name)).then((ok) => {
                if (!ok) return;
                haptic.success();
                play('award');
                onClose();
              })
            }
          />
        )}
      </View>
      <BackButton close onPress={onClose} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  flex: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 20, gap: 18 },
  words: { gap: 4 },
  paper: { alignItems: 'center' },
  gap: { gap: 6 },
  box: { gap: 4, borderRadius: 22, backgroundColor: color.band, padding: 18 },
  agree: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, borderRadius: 18, backgroundColor: color.section, paddingHorizontal: 16 },
  agreed: { backgroundColor: tint(color.correct, 16) },
  tick: { width: 28, height: 28, borderRadius: 9, borderWidth: 2.5, borderColor: color.borderStrong, backgroundColor: color.white, alignItems: 'center', justifyContent: 'center' },
  ticked: { borderColor: color.correct, backgroundColor: color.correct },
  foot: { gap: 8, paddingHorizontal: 20, paddingTop: 10, backgroundColor: color.white },
});
