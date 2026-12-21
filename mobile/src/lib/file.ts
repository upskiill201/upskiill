/** A picked photo as something FormData can send. */
import { File, Paths } from 'expo-file-system';

// Expo's File has everything a Blob needs to be sent, but isn't typed as one.
export const fileFrom = async (uri: string): Promise<Blob> => new File(uri) as unknown as Blob;

/** A picture from the web, kept on the phone long enough to be shared. Always fetched fresh: a corrected name redraws it. */
export const keepPicture = async (url: string, name: string): Promise<string> => (await File.downloadFileAsync(url, new File(Paths.cache, name), { idempotent: true })).uri;
