/** "Where you are" on the profile: one of the website's countries, or not shown at all. */
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Field } from '~/components/Field';
import { Glyph } from '~/components/Glyph';
import { Sheet } from '~/components/Sheet';
import { Txt } from '~/components/Txt';
import { haptic } from '~/lib/haptics';
import { play } from '~/lib/sounds';
import { findCountries } from '~/shared/countries';
import { color } from '~/theme/tokens';


export function CountryPicker({ value, onChange }: { value: string; onChange: (country: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Where you are: ${value || 'not shown'}. Change it`}
        onPress={() => {
          haptic.tap();
          setOpen(true);
        }}
        style={styles.row}
      >
        <Txt size={16.5} weight="bold" color={value ? color.ink : color.textSecondary} style={styles.flex}>
          {value || 'Not shown'}
        </Txt>
        <Glyph name="chevron" size={18} color={color.inkSoft} />
      </Pressable>
      <Sheet open={open} onClose={() => setOpen(false)} label="Where are you?">
        <List
          value={value}
          onPick={(c) => {
            haptic.select();
            play('select');
            onChange(c);
            setOpen(false);
          }}
        />
      </Sheet>
    </>
  );
}

function List({ value, onPick }: { value: string; onPick: (country: string) => void }) {
  const { height } = useWindowDimensions();
  const [query, setQuery] = useState('');
  const found = useMemo(() => findCountries(query), [query]);
  const choices = query.trim() ? found : ['', ...found];
  return (
    <View style={styles.list}>
      <Txt size={25} weight="display" center leading={1.1} accessibilityRole="header">
        Where are you?
      </Txt>
      <Field label="Search countries" value={query} onChangeText={setQuery} autoCorrect={false} returnKeyType="search" />
      <ScrollView style={{ maxHeight: height * 0.42 }} keyboardShouldPersistTaps="handled">
        {choices.length === 0 ? (
          <Txt weight="bold" center color={color.textSecondary} style={styles.none}>
            No country called that yet.
          </Txt>
        ) : (
          choices.map((c) => {
            const on = c === value;
            return (
              <Pressable key={c || 'none'} accessibilityRole="radio" accessibilityState={{ checked: on }} onPress={() => onPick(c)} style={[styles.choice, on && styles.on]}>
                <Txt size={16.5} weight={on ? 'heavy' : 'bold'} color={on ? color.brandDeep : c ? color.ink : color.textSecondary} style={styles.flex}>
                  {c || "Don't show it"}
                </Txt>
                {on && <Glyph name="check" size={18} strokeWidth={4} color={color.brand} />}
              </Pressable>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 16, borderWidth: 2, borderColor: color.border, backgroundColor: color.section, paddingHorizontal: 16 },
  list: { gap: 12 },
  choice: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 14, paddingHorizontal: 14 },
  on: { backgroundColor: color.selectBg },
  none: { paddingVertical: 24 },
});
