/** The phone's share sheet. True when it went somewhere. Android has its own (shareSheet.android.ts). */
import { Share } from 'react-native';

export async function openShareSheet(file: string | null, words: string): Promise<boolean> {
  const r = await Share.share(file ? { url: file, message: words } : { message: words });
  return r.action === Share.sharedAction;
}
