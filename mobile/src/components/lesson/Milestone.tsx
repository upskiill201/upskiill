/** A whole chapter done, or the whole course: the biggest moment there is, and its certificate. */
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import type { ArtName } from '~/components/Art';
import { Art } from '~/components/Art';
import { Bar } from '~/components/Bar';
import { Button } from '~/components/Button';
import { Chunky, OnPodium, Title } from '~/components/celebrate/Glory';
import { Buildup, hitMs, Impact, Quake, Slam, useHit } from '~/components/celebrate/Reveal';
import { Stage } from '~/components/celebrate/Stage';
import { NamePage } from '~/components/certificates/NamePage';
import { Confetti } from '~/components/Confetti';
import { ShareButton } from '~/components/share/ShareButton';
import { Txt } from '~/components/Txt';
import { useCertificateName, useCourseCertificate } from '~/lib/certificates';
import { useMusic } from '~/lib/music';
import type { Milestone as What } from '~/lib/share';
import { say } from '~/lib/voice';
import { lively } from '~/theme/motion';
import { color } from '~/theme/tokens';

export function Milestone(props: MilestoneProps) {
  const course = props.what.kind === 'course';
  const name = course ? 'course' : 'promoted';
  const hit = useHit(name);
  const tone = course ? color.brandDeep : color.purple;
  useMusic('glow');
  return (
    <Quake tone={tone} on={hit} big>
      {hit ? (
        <Reached {...props} />
      ) : (
        <View style={[styles.fill, { backgroundColor: tone }]}>
          <Buildup tone={tone} ms={hitMs(name)} lights={12}>
            <Art name={course ? 'mortarboard' : 'books'} size={110} />
          </Buildup>
        </View>
      )}
    </Quake>
  );
}

interface MilestoneProps { what: What; courseId: string; /** The course's own picture. */ art: ArtName; onDone: () => void;
}
function Reached({ what, courseId, art, onDone }: MilestoneProps) {
  const { height } = useWindowDimensions();
  const course = what.kind === 'course';
  const tone = course ? color.brandDeep : color.purple;
  const [line] = useState(() => (course ? say.course() : say.chapter()));
  const [naming, setNaming] = useState(false);
  const { data: paper } = useCourseCertificate(course ? courseId : null);
  const name = useCertificateName(course);

  const claim = paper?.status === 'NAME_REQUIRED' && name.data !== undefined;
  const issued = paper?.status === 'ISSUED';
  const size = Math.round(Math.max(120, Math.min(course ? 240 : 210, height * 0.27)));
  return (
    <Stage corner={<ShareButton card={what.card} tone={tone} />}
      tone={tone}
      at={0.36}
      says={{ line, act: course ? 'bow' : 'dab', wait: 1300 }}
      footer={
        claim || issued ? (
          <View>
            <Button
              kind="inverted"
              tone={tone}
              label={claim ? 'Claim my certificate' : 'See my certificate'}
              onPress={() => {
                if (claim) setNaming(true);
                else router.push('/certificates');
              }}
            />
            <Button kind="plain" label="Continue" onPress={onDone} />
          </View>
        ) : (
          <Button kind="inverted" tone={tone} label="Continue" onPress={onDone} />
        )
      }
    >
      <Impact at={0.34} big />
      <Confetti pieces={course ? 110 : 80} top={0.32} />
      <Slam from={2.6}>
        <OnPodium size={size} tone={tone} blaze={color.gold}>
          <Art name={course ? 'certificateGoal' : art} size={size} />
        </OnPodium>
      </Slam>
      <Animated.View entering={lively(FadeInDown.delay(380))} style={styles.words}>
        {course ? (
          <Title tone={tone}>Course complete!</Title>
        ) : (
          <View style={styles.center}>
            <Chunky size={height < 640 ? 38 : 48}>{`Chapter ${what.number}`}</Chunky>
            <Txt size={24} weight="display" center leading={1.15} color={color.white} accessibilityRole="header">
              complete!
            </Txt>
          </View>
        )}
        <Txt size={18} weight="heavy" center color={color.white}>
          {what.title}
        </Txt>
        {!course && (
          <View style={styles.bar}>
            <Bar value={what.part} from={0} tone={color.gold} back={color.chip} height={18} delay={700} />
            <Txt size={15} weight="heavy" center color={color.onColorSoft}>
              {Math.max(1, Math.round(what.part * 100))}% of the course is yours
            </Txt>
          </View>
        )}
      </Animated.View>
      <NamePage open={naming} state={name.data} course={what.title} onClose={() => setNaming(false)} />
    </Stage>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  words: { alignSelf: 'stretch', gap: 6 },
  center: { alignItems: 'center' },
  bar: { gap: 6, marginTop: 4, marginHorizontal: 24 },
});
