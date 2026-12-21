/** What something costs, or where it stands with you. */
import { StyleSheet, View } from 'react-native';
import { Art } from '~/components/Art';
import { Glyph } from '~/components/Glyph';
import { Txt } from '~/components/Txt';
import { timeLeft } from '~/lib/habits';
import { stateOf, type ShopItem } from '~/lib/shop';
import { color } from '~/theme/tokens';

const n = (x: number) => x.toLocaleString('en-US');

export function Price({ item, size = 15, ink = color.ink }: { item: ShopItem; size?: number; ink?: string }) {
  return (
    <View style={styles.row} accessible accessibilityLabel={item.discountPercent > 0 ? `${n(item.price)} Coins, was ${n(item.basePrice)}` : `${n(item.price)} Coins`}>
      <Art name="coin" size={size * 1.25} />
      <Txt size={size} weight="heavy" leading={1.25} color={ink} maxFontSizeMultiplier={1.15}>
        {n(item.price)}
      </Txt>
      {item.discountPercent > 0 && (
        <Txt size={size * 0.86} weight="bold" leading={1.25} color={ink} style={styles.was} maxFontSizeMultiplier={1.15}>
          {n(item.basePrice)}
        </Txt>
      )}
    </View>
  );
}

/** The line under a thing on a shelf. */
export function Tag({ item, now, xp, size = 14 }: { item: ShopItem; now: number; xp: number; size?: number }) {
  const s = stateOf(item, { now, xp });
  const word = (text: string, tone: string, icon?: 'check' | 'lock') => (
    <View style={styles.row}>
      {icon && <Glyph name={icon} size={size} strokeWidth={3.6} color={tone} />}
      <Txt size={size} weight="heavy" leading={1.25} color={tone} numberOfLines={1} maxFontSizeMultiplier={1.1}>
        {text}
      </Txt>
    </View>
  );
  switch (s.kind) {
    case 'worn':
      return word('Wearing', color.correctInk, 'check');
    case 'wear':
    case 'owned':
      return word('Yours', color.brandDeep, 'check');
    case 'running':
      return word(`${timeLeft(s.until, now) ?? '1m'} left`, color.correctInk);
    case 'full':
      return word('Full', color.textSecondary);
    case 'locked':
      return word(s.short, color.textSecondary, 'lock');
    case 'prize':
      return word('Set prize', color.textSecondary, 'lock');
    case 'repair':
      return word('See my streak', color.brandDeep);
    default:
      return <Price item={item} size={size} />;
  }
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  was: { textDecorationLine: 'line-through', opacity: 0.6, marginLeft: 2 },
});
