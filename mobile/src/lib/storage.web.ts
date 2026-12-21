/** Browser stand-in, used only to check screens on a computer. */
const ls = () => (typeof window === 'undefined' ? null : window.localStorage);

export const storage = {
  get: (key: string): string | null => ls()?.getItem(key) ?? null,
  set: (key: string, value: string): void => ls()?.setItem(key, value),
  remove: (key: string): void => ls()?.removeItem(key),
  clear: (): void => ls()?.clear(),
};
