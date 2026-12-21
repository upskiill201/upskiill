/**
 * Every request goes through the website's own /api, so the app and any
 * Teyro page opened inside it share one session cookie. iOS keeps that
 * httpOnly cookie in its native store; the app never sees or saves the token.
 */

const ORIGIN = process.env.EXPO_PUBLIC_API_URL;
if (!ORIGIN) throw new Error('EXPO_PUBLIC_API_URL is not set. See mobile/README.md.');

export const apiOrigin: string = ORIGIN.replace(/\/$/, '');
const TIMEOUT_MS = 25_000;

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly body: Record<string, unknown> | null,
  ) {
    super(message);
  }
}

/** The request never got an answer (offline, timed out). Safe to try again later. */
export class OfflineError extends Error {
  constructor() {
    super("You're offline. Check your connection and try again.");
  }
}

let onUnauthorized: () => void = () => undefined;
export function setUnauthorizedHandler(fn: () => void): void {
  onUnauthorized = fn;
}

function messageFrom(body: Record<string, unknown> | null): string {
  const err = body?.error as { message?: unknown } | string | undefined;
  const raw = typeof err === 'object' ? err?.message : (body?.message ?? err);
  if (Array.isArray(raw)) return raw.map(String).join(', ');
  return typeof raw === 'string' && raw.trim() ? raw : "That didn't work. Try again in a moment.";
}

export async function api<T>(
  path: string,
  init: { method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'; body?: unknown; /** Files, sent as they are. */ form?: FormData; isAuthCall?: boolean } = {},
): Promise<T> {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
  let res: Response;
  let text: string;
  try {
    res = await fetch(`${apiOrigin}${path}`, {
      method: init.method ?? 'GET',
      credentials: 'include',
      headers: { Accept: 'application/json', ...(init.body !== undefined && { 'Content-Type': 'application/json' }) },
      body: init.form ?? (init.body === undefined ? undefined : JSON.stringify(init.body)),
      signal: abort.signal,
    });
    text = await res.text();
  } catch {
    throw new OfflineError();
  } finally {
    clearTimeout(timer);
  }

  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    // Not JSON: a proxy error page. Handled by status below.
  }
  if (!res.ok) {
    if (res.status === 401 && !init.isAuthCall) onUnauthorized();
    const record = body && typeof body === 'object' ? (body as Record<string, unknown>) : null;
    throw new ApiError(messageFrom(record), res.status, record);
  }
  return body as T;
}

export const tz = () => new Date().getTimezoneOffset();
