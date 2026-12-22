/** Where the road ends: the certificate, faint from far off and lit once it's earned. */
import { router } from 'expo-router';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import type { CertificateGoal } from '@/lib/path/model';
import { Art } from '~/components/Art';
import { Tap } from '~/components/Tap';
import { Halo } from '~/components/celebrate/Glory';
import { Living } from '~/components/prize/Living';
import { Txt } from '~/components/Txt';
import { color } from '~/theme/tokens';

export function Goal({ goal, height, ground, dark }: { goal: CertificateGoal; height: number; ground: string; /** A land that needs white words. */ dark: boolean }) {
  const { width } = useWindowDimensions();
  const { state, left, testedOutLeft } = goal;
  const size = Math.round(Math.min(height - 90, width * 0.62));
  const earned = state === 'earned';
  const line = earned ? 'Earned! Tap to see it.' : testedOutLeft === left ? `Finish the ${left} you jumped over` : `${left} ${left === 1 ? 'lesson' : 'lessons'} to go`;
  const art = <Art name="certificateGoal" size={size} />;
  return (
    <Tap
      accessibilityRole={earned ? 'button' : 'text'}
      accessibilityLabel={`Your certificate. ${line}`}
      disabled={!earned}
      sound="next"
      onPress={() => {
        router.push('/certificates');
      }}
      style={[styles.row, { height, backgroundColor: ground }]}
    >
      <View style={state === 'far' && styles.far}>
        {state !== 'far' && <Halo size={size * 1.5} c={color.gold} />}
        {earned ? <Living size={size}>{art}</Living> : art}
      </View>
      <Txt size={24} weight="display" center leading={1.1} color={dark ? color.white : color.ink}>
        Your certificate
      </Txt>
      <Txt size={15} weight="heavy" center color={dark ? color.onColorSoft : color.inkSoft}>
        {line}
      </Txt>
    </Tap>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  far: { opacity: 0.6 },
});
