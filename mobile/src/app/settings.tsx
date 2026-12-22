/** Sounds and vibration, the plan, the small print, and the way out. */
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Art } from '~/components/Art';
import { BackButton } from '~/components/BackButton';
import { Glyph } from '~/components/Glyph';
import { Tap } from '~/components/Tap';
import { SettingRow } from '~/components/Toggle';
import { Txt } from '~/components/Txt';
import { apiOrigin } from '~/lib/api';
import { planLine, useProStatus } from '~/lib/pro';
import { useMe } from '~/lib/queries';
import { useSession } from '~/lib/session';
import { color } from '~/theme/tokens';

export default function Settings() {
  const insets = useSafeAreaInsets();
  const { signOut } = useSession();
  const { data: pro } = useProStatus();
  const { data: me } = useMe();
  return (
    <View style={styles.page}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.body, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 24 }]}>
        <Txt size={26} weight="display" center leading={1.6} accessibilityRole="header">
          Settings
        </Txt>
        {pro?.isPro && (
          <View style={styles.plan} accessible>
            <Art name="badge" size={46} />
            <View style={styles.flex}>
              <Txt size={20} weight="display" leading={1.15} color={color.white}>
                Your plan
              </Txt>
              <Txt size={14} weight="bold" color={color.onColorSoft}>
                {planLine(pro)}
              </Txt>
            </View>
          </View>
        )}
        <View style={styles.links}>
          <SettingRow setting="sounds" label="Sounds" art="bell" />
          <SettingRow setting="music" label="Music" art="mic" />
          <SettingRow setting="vibration" label="Vibration" art="phone" />
          <SettingRow last setting="reminders" label="Reminders" art="clock" />
        </View>
        <View style={styles.links}>
          <Row label="Help" onPress={() => router.push('/help')} />
          <Row label="Blocked people" onPress={() => router.push('/blocked')} />
          <Row label="Terms" onPress={() => void WebBrowser.openBrowserAsync(`${apiOrigin}/terms`)} />
          <Row label="Privacy" onPress={() => void WebBrowser.openBrowserAsync(`${apiOrigin}/privacy`)} />
          <Row
            last
            label="Log out"
            tone={color.wrongInk}
            onPress={() =>
              Alert.alert('Log out?', 'Your progress is safe in your account.', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Log out', style: 'destructive', onPress: () => void signOut() },
              ])
            }
          />
        </View>
        {me && (
          <Txt size={14} weight="bold" center color={color.textSecondary}>
            Logged in as {me.email}
          </Txt>
        )}
        <Tap accessibilityRole="button" onPress={() => router.push('/delete-account')} style={styles.leave}>
          <Txt size={15} weight="heavy" center color={color.textSecondary}>
            Delete my account
          </Txt>
        </Tap>
      </ScrollView>
      <BackButton />
    </View>
  );
}

function Row({ label, tone = color.ink, last, onPress }: { label: string; tone?: string; last?: boolean; onPress: () => void }) {
  return (
    <Tap accessibilityRole="button" onPress={onPress} style={[styles.row, !last && styles.rowLine]}>
      <Txt weight="heavy" color={tone} style={styles.flex}>
        {label}
      </Txt>
      <Glyph name="chevron" size={18} color={color.textMuted} />
    </Tap>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.white },
  body: { paddingHorizontal: 20, gap: 16 },
  flex: { flex: 1 },
  plan: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 24, backgroundColor: color.ink, paddingHorizontal: 18, paddingVertical: 16 },
  links: { borderRadius: 24, backgroundColor: color.section, paddingHorizontal: 18 },
  leave: { minHeight: 48, justifyContent: 'center' },
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center' },
  rowLine: { borderBottomWidth: 1.5, borderBottomColor: color.border },
});
