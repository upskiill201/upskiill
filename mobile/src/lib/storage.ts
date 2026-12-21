/** On-device storage (SQLite). Synchronous reads, so screens paint from it on their first frame. */
import Storage from 'expo-sqlite/kv-store';

export const storage = {
  get(key: string): string | null {
    try {
      return Storage.getItemSync(key);
    } catch {
      return null;
    }
  },
  /** Written off the main path: a failed write only costs a refetch. */
  set(key: string, value: string): void {
    void Storage.setItem(key, value).catch(() => undefined);
  },
  remove(key: string): void {
    void Storage.removeItem(key).catch(() => undefined);
  },
  clear(): void {
    try {
      Storage.clearSync();
    } catch {
      // Nothing stored yet.
    }
  },
};
