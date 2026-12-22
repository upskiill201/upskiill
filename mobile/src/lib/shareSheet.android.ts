/**
 * Android's share sheet. React Native's own drops pictures here, so a picture
 * goes by itself; without one, the words and the link go. Android never says
 * whether anything was sent, so opening the sheet counts.
 */
import { shareAsync } from 'expo-sharing';
import { Share } from 'react-native';

export async function openShareSheet(file: string | null, words: string): Promise<boolean> {
  if (file) await shareAsync(file, { mimeType: 'image/png', dialogTitle: 'Share' });
  else await Share.share({ message: words });
  return true;
}
