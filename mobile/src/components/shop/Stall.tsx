/** Tey's shop: a striped stall on a hill, with Tey behind the counter. */
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { Scene } from '~/components/Scene';
import { Freeze } from '~/components/prize/Everyday';
import { POTIONS } from '~/components/prize/Potions';
import { Tey } from '~/components/Tey';
import { color, mix, shade, tint } from '~/theme/tokens';
import { ShopChest } from './Look';

const W = 300;
const STRIPES = 8;
const wood = mix(color.amber, 62, color.ink);
const plank = tint(color.amber, 62);
const step = W / STRIPES;

const Awning = () => (
  <Svg width={W} height={74} viewBox={`0 0 ${W} 74`} style={styles.awning}>
    {Array.from({ length: STRIPES }, (_, i) => {
      const tone = i % 2 ? color.white : color.wrong;
      const x = i * step;
      // Each stripe leans out from the top, then hangs in a scallop.
      const top = 18 + (x / W) * (W - 36);
      const next = 18 + ((x + step) / W) * (W - 36);
      return (
        <G key={i}>
          <Path d={`M${x} 46h${step}v8a${step / 2} 16 0 0 1 ${-step} 0Z`} fill={shade(tone, 84)} transform="translate(0 4)" />
          <Path d={`M${x} 46h${step}v8a${step / 2} 16 0 0 1 ${-step} 0Z`} fill={shade(tone, 94)} />
          <Path d={`M${top} 4H${next}L${x + step} 47H${x}Z`} fill={tone} />
        </G>
      );
    })}
    <Path d={`M18 4H${W - 18}L${W - 20} 11H16Z`} fill={color.white} opacity={0.35} />
  </Svg>
);

const Counter = () => (
  <Svg width={W + 20} height={74} viewBox={`0 0 ${W + 20} 74`} style={styles.counter}>
    <Ellipse cx={(W + 20) / 2} cy="70" rx={W / 2} ry="5" fill={color.ink} opacity={0.16} />
    <Rect x="16" y="12" width={W - 12} height="56" rx="8" fill={shade(plank, 82)} />
    {[0, 1, 2, 3, 4].map((i) => (
      <Rect key={i} x={20 + i * 56.5} y="16" width="54" height="50" rx="5" fill={i % 2 ? plank : tint(color.amber, 54)} />
    ))}
    <Rect x="2" y="4" width={W + 16} height="16" rx="8" fill={shade(wood, 74)} />
    <Rect x="2" y="0" width={W + 16} height="16" rx="8" fill={wood} />
    <Rect x="12" y="3" width={W - 4} height="3.6" rx="1.8" fill={color.white} opacity={0.3} />
    <Circle cx={(W + 20) / 2} cy="43" r="19" fill={color.white} />
    <G transform={`translate(${(W + 20) / 2 - 15} 27)`}>
      <Path d="M18 2L6 18H14L10 30L25 12H17L21 2Z" fill={color.gold} stroke={color.gold} strokeWidth={2.4} strokeLinejoin="round" />
    </G>
  </Svg>
);

export function Stall() {
  const Potion = POTIONS['boost-xp'];
  return (
    <Scene height={268}>
      <View style={styles.stall} accessible={false}>
        {[14, W - 24].map((left) => (
          <View key={left} style={[styles.post, { left }]} />
        ))}
        <View style={styles.back} />
        <View style={styles.tey}>
          <Tey pose="waving" size={128} />
        </View>
        <View style={[styles.goods, { left: 22 }]}>
          <Potion size={46} />
        </View>
        <View style={[styles.goods, { left: 62 }]}>
          <Freeze size={42} />
        </View>
        <View style={[styles.goods, { right: 22 }]}>
          <ShopChest art="chest-gold" size={62} />
        </View>
        <Counter />
        <Awning />
      </View>
    </Scene>
  );
}

const styles = StyleSheet.create({
  stall: { width: W, height: 232, marginBottom: 36 },
  awning: { position: 'absolute', top: 0, left: 0 },
  counter: { position: 'absolute', bottom: 0, left: -10 },
  post: { position: 'absolute', top: 40, bottom: 20, width: 10, borderRadius: 5, backgroundColor: wood },
  back: { position: 'absolute', left: 22, right: 22, top: 20, bottom: 40, backgroundColor: mix(color.brandDeep, 62, color.ink) },
  tey: { position: 'absolute', left: 0, right: 0, bottom: 34, alignItems: 'center' },
  goods: { position: 'absolute', bottom: 60 },
});
