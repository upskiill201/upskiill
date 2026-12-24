/** Addresses that are the team's own (lower-cased), from HQ_INTERNAL_EMAILS. */
export function internalEmails(raw = process.env.HQ_INTERNAL_EMAILS ?? ''): string[] {
  return raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter((e) => e.includes('@'));
}
