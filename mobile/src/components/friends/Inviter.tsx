/** The invited friend's side: sit down with whoever brought you, or say who that was. */
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from '~/components/Button';
import { Face } from '~/components/Face';
import { Field } from '~/components/Field';
import { Pill } from '~/components/Pill';
import { Sheet } from '~/components/Sheet';
import { Txt } from '~/components/Txt';
import { inviteCode, isInviteCode, useAmbassadorActions, useInviter } from '~/lib/ambassador';
import { haptic } from '~/lib/haptics';
import { useTry } from '~/lib/network';
import { useProfile } from '~/lib/profile';
import { play } from '~/lib/sounds';
import { color } from '~/theme/tokens';
import { Problem } from './Bits';

/** The server takes a code this soon after signing up, and no later. */
const NEW_MS = 7 * 86_400_000;

export function Inviter() {
  const { data, error } = useInviter();
  const { data: profile } = useProfile();
  const [now] = useState(() => Date.now());
  const { learnWith } = useAmbassadorActions();
  const { busy, problem, run } = useTry();
  const [done, setDone] = useState<string | null>(null);
  if (!data || error) return null;
  const { inviter, together } = data;
  if (!inviter) return profile && now - new Date(profile.createdAt).getTime() < NEW_MS ? <Code /> : null;
  if (!done && together?.buddies) return null;
  return (
    <View style={styles.card}>
      <Face userId={inviter.id} url={inviter.avatarUrl} size={60} />
      <View style={styles.flex}>
        <Txt size={18} weight="heavy" leading={1.25}>
          {done ? 'Learning together!' : `${inviter.firstName} invited you`}
        </Txt>
        <Txt size={14.5} weight="bold" color={color.inkSoft}>
          {problem ?? done ?? (inviter.squadName ? `Sit together, and join ${inviter.squadName}.` : 'Sit together and keep each other going.')}
        </Txt>
      </View>
      {!done && (
        <Pill
          label="Let's go"
          says={`Learn with ${inviter.firstName}`}
          busy={busy !== null}
          onPress={() =>
            void run('with', async () => {
              const r = await learnWith();
              setDone(r.squad ? `You're both in ${r.squad} now.` : `${inviter.firstName} is at your fire now.`);
              haptic.success();
              play('friend');
            })
          }
        />
      )}
    </View>
  );
}

function Code() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const { claimCode } = useAmbassadorActions();
  const { busy, problem, run } = useTry();
  const code = inviteCode(text);
  return (
    <>
      <Button kind="quiet" label="A friend invited me" onPress={() => setOpen(true)} />
      <Sheet open={open} onClose={() => setOpen(false)} label="Who invited you?">
        <View style={styles.sheet}>
          <Txt size={27} weight="display" center leading={1.1} accessibilityRole="header">
            Who invited you?
          </Txt>
          <Txt weight="bold" center color={color.inkSoft}>
            Put in their code, or paste their link. You both get a reward.
          </Txt>
          <Field label="Invite code" value={text} onChangeText={setText} autoCapitalize="characters" returnKeyType="done" />
          <Problem>{problem}</Problem>
          <Button
            label="That's them"
            disabled={!isInviteCode(code)}
            busy={busy !== null}
            onPress={() =>
              void run('code', () => claimCode(code)).then((ok) => {
                if (!ok) return;
                haptic.success();
                play('friend');
                setOpen(false);
              })
            }
          />
        </View>
      </Sheet>
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 26, backgroundColor: color.band, padding: 16 },
  sheet: { gap: 12 },
});
