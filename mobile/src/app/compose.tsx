/** Writing to a community: what kind it is, the words, pictures or a poll. */
import { Image } from 'expo-image';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { launchImageLibraryAsync } from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Art } from '~/components/Art';
import { BackButton } from '~/components/BackButton';
import { Button } from '~/components/Button';
import { Field } from '~/components/Field';
import { Tap } from '~/components/Tap';
import { Problem } from '~/components/friends/Bits';
import { Glyph } from '~/components/Glyph';
import { LeaveSheet } from '~/components/LeaveSheet';
import { Txt } from '~/components/Txt';
import { communityOf, lookOf, POST_TYPES, roomOf, uploadPicture, useCommunityActions, useMyCommunities } from '~/lib/community';
import { haptic } from '~/lib/haptics';
import { useTry } from '~/lib/network';
import { play } from '~/lib/sounds';
import { color, font, mix, tint } from '~/theme/tokens';

const PICTURES = 4;
const OPTIONS = 6;
/** Sharp on any phone, small enough to send on a slow line. */
const PICTURE_PX = 1440;

export default function Compose() {
  const params = useLocalSearchParams<{ communityId?: string; type?: string; courseId?: string; courseTitle?: string; lessonId?: string; lessonTitle?: string }>();
  const insets = useSafeAreaInsets();
  const { publish } = useCommunityActions();
  // From the feed there's no community yet, so they choose one.
  const rooms = useMyCommunities().data?.communities;
  const choose = !params.communityId && !params.courseId;
  const [chosen, setChosen] = useState<string | null>(null);
  const roomId = params.communityId ?? (choose ? (chosen ?? rooms?.[0]?.id) : undefined);
  const { busy, problem, run } = useTry();
  const [type, setType] = useState(params.type && params.type in POST_TYPES ? params.type : choose ? 'WIN' : 'QUESTION');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [pictures, setPictures] = useState<string[]>([]);
  const [options, setOptions] = useState(['', '']);
  const [leaving, setLeaving] = useState(false);

  const look = lookOf(type);
  const poll = type === 'POLL';
  const filled = options.map((o) => o.trim()).filter(Boolean);
  const started = Boolean(title.trim() || body.trim() || pictures.length || filled.length);
  // A poll is its question; everything else needs something said.
  const ready = poll ? title.trim().length > 2 && filled.length >= 2 : body.trim().length > 0;
  const about = params.lessonTitle ?? params.courseTitle;

  const addPictures = () =>
    void run('pictures', async () => {
      const room = PICTURES - pictures.length;
      const picked = await launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: true, selectionLimit: room, quality: 1 });
      if (picked.canceled) return;
      const small: string[] = [];
      for (const a of picked.assets.slice(0, room)) {
        const task = ImageManipulator.manipulate(a.uri);
        if (Math.max(a.width, a.height) > PICTURE_PX) task.resize(a.width >= a.height ? { width: PICTURE_PX } : { height: PICTURE_PX });
        small.push((await (await task.renderAsync()).saveAsync({ format: SaveFormat.JPEG, compress: 0.8 })).uri);
      }
      setPictures((p) => [...p, ...small]);
      play('plant');
    });

  const send = () =>
    void run('send', async () => {
      const images = poll ? [] : await Promise.all(pictures.map(uploadPicture));
      // From inside a lesson there's only the course: its topic's community is the one.
      const room = roomId ?? (params.courseId ? await communityOf(params.courseId) : null);
      if (!room) throw new Error("I couldn't find your course's community. Try again?");
      const made = await publish(room, {
        postType: type,
        contentText: (poll ? '' : body.trim()) || title.trim(),
        ...(title.trim() && { title: title.trim() }),
        ...(images.length > 0 && { images }),
        ...(poll && { pollOptions: filled.map((text) => ({ text })) }),
        ...(params.lessonId ? { lessonId: params.lessonId } : params.courseId && { courseId: params.courseId }),
      });
      haptic.success();
      play('sent');
      router.replace({ pathname: '/post/[id]', params: { id: made.id } });
    });

  return (
    <KeyboardAvoidingView style={styles.page} behavior="padding">
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={[styles.body, { paddingTop: insets.top + 10 }]}>
        <View style={styles.hero}>
          <Art name={look.art} size={76} />
        </View>
        {choose && rooms && rooms.length > 1 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.rooms} accessibilityRole="radiogroup" accessibilityLabel="Where to post it">
            {rooms.map((r) => {
              const on = r.id === roomId;
              const look = roomOf(r.topic);
              return (
                <Tap key={r.id} accessibilityRole="radio" accessibilityState={{ checked: on }} feel="select" sound="select" onPress={() => setChosen(r.id)} style={[styles.room, on && { borderColor: look.tone, backgroundColor: tint(look.tone, 12) }]}>
                  <Art name={look.art} size={26} />
                  <Txt size={15} weight="heavy" color={on ? color.ink : color.textSecondary} maxFontSizeMultiplier={1.15}>
                    {r.name}
                  </Txt>
                </Tap>
              );
            })}
          </ScrollView>
        )}
        <View style={styles.types} accessibilityRole="radiogroup">
          {Object.entries(POST_TYPES).map(([k, t]) => {
            const on = k === type;
            return (
              <Tap
                key={k}
                accessibilityRole="radio"
                accessibilityState={{ checked: on }}
                feel="select"
                sound="select"
                onPress={() => {
                  setType(k);
                }}
                style={[styles.type, on && { backgroundColor: tint(t.tone, 22) }]}
              >
                <Txt size={15.5} weight="heavy" color={on ? mix(t.tone, 70, color.ink) : color.textSecondary} maxFontSizeMultiplier={1.15}>
                  {t.label}
                </Txt>
              </Tap>
            );
          })}
        </View>
        <TextInput
          value={title}
          onChangeText={setTitle}
          maxLength={150}
          multiline
          submitBehavior="blurAndSubmit"
          maxFontSizeMultiplier={1.2}
          placeholder={poll ? 'What do you want to ask?' : 'Title, if you like'}
          accessibilityLabel={poll ? 'Your question' : 'Title'}
          placeholderTextColor={color.textMuted}
          style={styles.title}
        />
        {poll ? (
          <View style={styles.options}>
            {options.map((o, i) => (
              <Field key={i} label={`Choice ${i + 1}`} value={o} maxLength={100} autoCapitalize="sentences" autoCorrect onChangeText={(v) => setOptions(options.map((x, j) => (j === i ? v : x)))} />
            ))}
            {options.length < OPTIONS && (
              <Tap
                accessibilityRole="button"
                sound="plant"
                onPress={() => {
                  setOptions([...options, '']);
                }}
                style={styles.add}
              >
                <Glyph name="plus" size={20} color={color.brand} />
                <Txt weight="heavy" color={color.brandDeep}>
                  Another choice
                </Txt>
              </Tap>
            )}
          </View>
        ) : (
          <TextInput value={body} onChangeText={setBody} multiline scrollEnabled={false} maxLength={8000} maxFontSizeMultiplier={1.3} placeholder={look.hint} accessibilityLabel="Your post" placeholderTextColor={color.textMuted} style={styles.words} />
        )}
        {!poll && pictures.length > 0 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pictures}>
            {pictures.map((u, i) => (
              <View key={u}>
                <Image source={u} style={styles.picture} contentFit="cover" />
                <Tap
                  accessibilityRole="button"
                  accessibilityLabel={`Take out picture ${i + 1}`}
                  hitSlop={8}
                  onPress={() => {
                    setPictures(pictures.filter((x) => x !== u));
                  }}
                  style={styles.out}
                >
                  <Glyph name="close" size={16} color={color.white} />
                </Tap>
              </View>
            ))}
          </ScrollView>
        )}
        {about && (
          <View style={styles.where}>
            <Glyph name="book" size={17} color={color.brand} />
            <Txt size={14} weight="heavy" numberOfLines={1} color={color.brandDeep} style={styles.shrink}>
              {about}
            </Txt>
          </View>
        )}
      </ScrollView>
      <View style={[styles.foot, { paddingBottom: insets.bottom + 12 }]}>
        <Problem>{problem}</Problem>
        <View style={styles.send}>
          {!poll && (
            <Tap accessibilityRole="button" accessibilityLabel="Add pictures" disabled={busy !== null || pictures.length >= PICTURES} onPress={addPictures} style={[styles.camera, pictures.length >= PICTURES && styles.faint]}>
              {busy === 'pictures' ? <ActivityIndicator color={color.brand} /> : <Glyph name="image" size={28} color={color.brand} />}
            </Tap>
          )}
          <View style={styles.flex}>
            <Button label={type === 'QUESTION' ? 'Ask everyone' : 'Post it'} disabled={!ready || busy === 'pictures'} busy={busy === 'send'} onPress={send} />
          </View>
        </View>
      </View>
      <BackButton close onPress={() => (started ? setLeaving(true) : router.back())} />
      <LeaveSheet open={leaving} line="What you wrote will be gone." onStay={() => setLeaving(false)} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  shrink: { flexShrink: 1 },
  page: { flex: 1, backgroundColor: color.white },
  body: { paddingHorizontal: 20, paddingBottom: 24, gap: 14 },
  hero: { alignItems: 'center', minHeight: 80 },
  bleed: { marginHorizontal: -20, flexGrow: 0 },
  rooms: { gap: 8, paddingHorizontal: 20 },
  room: { minHeight: 46, flexDirection: 'row', alignItems: 'center', gap: 7, borderRadius: 23, borderWidth: 2, borderColor: color.border, paddingLeft: 10, paddingRight: 15 },
  types: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  type: { minHeight: 44, justifyContent: 'center', borderRadius: 22, backgroundColor: color.section, paddingHorizontal: 17 },
  title: { fontFamily: font.display, fontSize: 27, lineHeight: 34, color: color.ink, paddingVertical: 4, marginTop: 6 },
  words: { fontFamily: font.medium, fontSize: 18, lineHeight: 28, color: color.ink, minHeight: 170, textAlignVertical: 'top' },
  options: { gap: 10 },
  add: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 6 },
  pictures: { gap: 12, paddingTop: 8, paddingRight: 8 },
  picture: { width: 116, height: 116, borderRadius: 22, backgroundColor: color.section },
  out: { position: 'absolute', right: -7, top: -7, width: 30, height: 30, borderRadius: 15, backgroundColor: color.ink, borderWidth: 2.5, borderColor: color.white, alignItems: 'center', justifyContent: 'center' },
  where: { alignSelf: 'flex-start', maxWidth: '100%', flexDirection: 'row', alignItems: 'center', gap: 7, borderRadius: 14, backgroundColor: color.band, paddingHorizontal: 12, paddingVertical: 8 },
  foot: { gap: 8, paddingHorizontal: 20, paddingTop: 10, borderTopWidth: 1.5, borderTopColor: color.section },
  send: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  camera: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center' },
  faint: { opacity: 0.35 },
});
