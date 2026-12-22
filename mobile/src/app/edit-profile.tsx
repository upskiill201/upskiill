/** Edit profile: your face, name, @username and a line about you. */
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { launchImageLibraryAsync } from 'expo-image-picker';
import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { GiftModal } from '~/components/celebrate/Gift';
import { Face } from '~/components/Face';
import { Field } from '~/components/Field';
import { CountryPicker } from '~/components/profile/CountryPicker';
import { Glyph } from '~/components/Glyph';
import { LeaveSheet } from '~/components/LeaveSheet';
import { LoadFailed } from '~/components/LoadFailed';
import { Skeleton } from '~/components/Skeleton';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { cleanUsername, useNameCheck, useProfile, useSavePhoto, useSaveProfile, type Profile } from '~/lib/profile';
import { play } from '~/lib/sounds';
import { color } from '~/theme/tokens';

const BIO_MAX = 160;
const PHOTO_PX = 640;

export default function EditProfile() {
  const insets = useSafeAreaInsets();
  const { data, error, isValidating, mutate } = useProfile();
  if (data) return <Form profile={data} />;
  return (
    <View style={[styles.page, styles.body, { paddingTop: insets.top + 64 }]}>
      {error ? (
        <LoadFailed line="I couldn't load your profile. Check your connection?" busy={isValidating} onRetry={() => void mutate()} />
      ) : (
        <View style={styles.gap} accessible accessibilityLabel="Loading your profile">
          <Skeleton height={130} radius={65} width={'36%'} />
          <Skeleton height={58} />
          <Skeleton height={58} />
          <Skeleton height={120} />
        </View>
      )}
      <BackButton close />
    </View>
  );
}

function Form({ profile }: { profile: Profile }) {
  const insets = useSafeAreaInsets();
  const save = useSaveProfile();
  const savePhoto = useSavePhoto();
  const [mine] = useState({ fullName: profile.fullName ?? '', username: profile.profile?.username ?? '', bio: profile.profile?.bio ?? '', location: profile.profile?.location ?? '' });
  const [fullName, setFullName] = useState(mine.fullName);
  const [username, setUsername] = useState(mine.username);
  const [bio, setBio] = useState(mine.bio);
  const [location, setLocation] = useState(mine.location);
  const [busy, setBusy] = useState(false);
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [thanks, setThanks] = useState<number | null>(null);
  const check = useNameCheck(username, mine.username);

  const change = (set: (text: string) => void) => (text: string) => {
    setProblem(null);
    set(text);
  };
  const name = fullName.trim();
  const edit = {
    ...(name !== mine.fullName && { fullName: name }),
    ...(username !== mine.username && { username }),
    ...(bio.trim() !== mine.bio && { bio: bio.trim() }),
    ...(location !== mine.location && { location }),
  };
  const changed = Object.keys(edit).length > 0;
  const ready = changed && name.length > 0 && (check.state === 'same' || check.state === 'free');

  const keep = async () => {
    setBusy(true);
    setProblem(null);
    try {
      await save(edit);
      haptic.success();
      play('saved');
      router.back();
    } catch (e) {
      haptic.error();
      play('error');
      setProblem(e instanceof Error ? e.message : "That didn't save. Try again in a moment.");
      setBusy(false);
    }
  };

  const pickPhoto = async () => {
    setProblem(null);
    try {
      const picked = await launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 1 });
      if (picked.canceled) return;
      setSending(true);
      const image = await ImageManipulator.manipulate(picked.assets[0].uri).resize({ width: PHOTO_PX }).renderAsync();
      const { uri } = await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.85 });
      const coins = await savePhoto(uri);
      haptic.success();
      if (coins > 0) setThanks(coins);
      else play('saved');
    } catch (e) {
      haptic.error();
      play('error');
      setProblem(e instanceof Error ? e.message : "That photo didn't go through. Try another one.");
    } finally {
      setSending(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior="padding" enabled={Platform.OS === 'android'} style={styles.page}>
      <ScrollView automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={[styles.body, { paddingTop: insets.top + 8 }]}>
        <Txt size={26} weight="display" center leading={1.6} accessibilityRole="header">
          Edit profile
        </Txt>
        <View style={styles.face}>
          <Face userId={profile.id} url={profile.avatarUrl} size={132} />
          {sending && (
            <View style={styles.sending} accessibilityLabel="Sending your photo">
              <ActivityIndicator size="large" color={color.white} />
            </View>
          )}
        </View>
        <View style={styles.pair}>
          <View style={styles.flex}>
            <Button label="Character" disabled={sending} onPress={() => router.push('/character')} />
          </View>
          <View style={styles.flex}>
            <Button kind="quiet" label="Photo" disabled={sending} onPress={() => void pickPhoto()} />
          </View>
        </View>

        <Labelled label="Name" note={name.length === 0 ? 'Your name can’t be empty.' : undefined} bad>
          <Field label="Your name" value={fullName} onChangeText={change(setFullName)} maxLength={60} autoCapitalize="words" textContentType="name" />
        </Labelled>
        <Labelled
          label="Username"
          bad={check.state === 'no'}
          good={check.state === 'free'}
          note={check.state === 'no' ? check.why : check.state === 'checking' ? 'Checking…' : check.state === 'free' ? `@${username} is yours if you save.` : 'Letters, numbers and _'}
        >
          <Field label="Pick a username" value={username} onChangeText={change((t) => setUsername(cleanUsername(t)))} maxLength={30} textContentType="username" autoComplete="off" spellCheck={false} />
        </Labelled>
        <Labelled label="About you" note={`${BIO_MAX - bio.length} letters left`}>
          <Field label="What are you learning, and why?" value={bio} onChangeText={change(setBio)} maxLength={BIO_MAX} multiline autoCapitalize="sentences" autoCorrect style={styles.bio} />
        </Labelled>
        <Labelled label="Where you are" note="Shown on your profile. Leave it empty to keep it to yourself.">
          <CountryPicker value={location} onChange={change(setLocation)} />
        </Labelled>
      </ScrollView>
      <View style={[styles.foot, { paddingBottom: insets.bottom + 12 }]}>
        {problem && (
          <Txt size={14.5} weight="bold" center color={color.wrongInk} accessibilityLiveRegion="assertive">
            {problem}
          </Txt>
        )}
        <Button label="Save" busy={busy} disabled={!ready || sending} onPress={() => void keep()} />
      </View>
      <BackButton close onPress={() => (changed ? setLeaving(true) : router.back())} />
      <LeaveSheet open={leaving} line="Your changes aren't saved yet." onStay={() => setLeaving(false)} />
      <GiftModal
        gift={
          thanks === null
            ? null
            : {
                id: 'photo',
                title: 'Nice to see you!',
                openLine: 'A thank-you for showing your face.',
                doneLabel: 'Continue',
                prizes: [{ art: 'coin', label: `+${thanks} Coins` }],
                onDone: () => setThanks(null),
              }
        }
      />
    </KeyboardAvoidingView>
  );
}

function Labelled({ label, note, bad, good, children }: { label: string; note?: string; bad?: boolean; good?: boolean; children: ReactNode }) {
  return (
    <View style={styles.labelled}>
      <Txt size={19} weight="display" leading={1.15}>
        {label}
      </Txt>
      {children}
      {note && (
        <View style={styles.note} accessibilityLiveRegion="polite">
          {good && <Glyph name="check" size={16} strokeWidth={4} color={color.correctInk} />}
          <Txt size={14} weight="bold" leading={1.3} color={bad ? color.wrongInk : good ? color.correctInk : color.textSecondary} style={styles.flex}>
            {note}
          </Txt>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  body: { paddingHorizontal: 20, paddingBottom: 24, gap: 18 },
  gap: { gap: 18 },
  flex: { flex: 1 },
  face: { alignSelf: 'center', borderRadius: 72, borderWidth: 6, borderColor: color.band },
  sending: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 66, backgroundColor: color.scrim, alignItems: 'center', justifyContent: 'center' },
  pair: { flexDirection: 'row', gap: 10 },
  labelled: { gap: 6 },
  note: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingLeft: 4 },
  bio: { minHeight: 104, paddingTop: 14, paddingBottom: 14, textAlignVertical: 'top' },
  foot: { paddingHorizontal: 20, paddingTop: 10, gap: 8, borderTopWidth: 1.5, borderTopColor: color.border },
});
