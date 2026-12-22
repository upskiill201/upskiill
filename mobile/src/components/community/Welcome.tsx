/** Shown once, after a lesson: the people you have been learning beside since you started. */
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { useReducedMotion, ZoomIn } from 'react-native-reanimated';
import { Art } from '~/components/Art';
import { Button } from '~/components/Button';
import { OnPodium, Title } from '~/components/celebrate/Glory';
import { Impact } from '~/components/celebrate/Reveal';
import { Stage } from '~/components/celebrate/Stage';
import { Confetti } from '~/components/Confetti';
import { Face } from '~/components/Face';
import { Txt } from '~/components/Txt';
import { countOf, roomOf } from '~/lib/community';
import { haptic } from '~/lib/haptics';
import { useHidden } from '~/lib/network';
import { play } from '~/lib/sounds';
import { say } from '~/lib/voice';
import type { CommunityUnlock } from '~/shared/community-types';
import { lively } from '~/theme/motion';
import { color } from '~/theme/tokens';

export function Welcome({ room, onDone }: { room: CommunityUnlock; onDone: () => void }) {
  const reduce = useReducedMotion();
  const { height } = useWindowDimensions();
  const hidden = useHidden();
  const { art, tone } = roomOf(room.topic);
  const faces = room.members.filter((m) => !hidden.has(m.id)).slice(0, 5);
  const [line] = useState(() => say.room(room.name));
  useEffect(() => {
    play('friend');
    haptic.success();
  }, []);
  return (
    <Stage
      tone={tone}
      at={0.32}
      says={{ line, act: 'hey' }}
      footer={
        <View>
          <Button
            kind="inverted"
            tone={tone}
            label="Say hello"
            onPress={() => {
              // Closing the lesson first, so "back" from the room lands on the map.
              onDone();
              router.push({ pathname: '/community/[courseId]', params: { courseId: room.courseId } });
            }}
          />
          <Button kind="plain" label="Later" onPress={onDone} />
        </View>
      }
    >
      <Impact at={0.3} />
      <Confetti pieces={36} top={0.28} />
      <OnPodium size={Math.min(170, height * 0.2)} tone={tone} blaze={color.white}>
        <Art name={art} size={Math.min(170, height * 0.2)} />
      </OnPodium>
      <View>
        <Title size={36} tone={tone}>{`Meet your ${room.name} people`}</Title>
        <Txt size={17} weight="bold" center color={color.onColorSoft}>
          {countOf(room.memberCount, 'learner')} on the same topic as you
        </Txt>
      </View>
      <View style={styles.faces}>
        {faces.map((m, i) => (
          <Animated.View key={m.id} entering={reduce ? undefined : lively(ZoomIn.delay(350 + i * 110))} style={[styles.face, i > 0 && styles.over]}>
            <Face userId={m.id} url={m.avatarUrl} size={60} />
          </Animated.View>
        ))}
      </View>
    </Stage>
  );
}

const styles = StyleSheet.create({
  faces: { flexDirection: 'row', justifyContent: 'center', marginTop: 16 },
  face: { borderRadius: 36, borderWidth: 4, borderColor: color.white },
  over: { marginLeft: -14 },
});
