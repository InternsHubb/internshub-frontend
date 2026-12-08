/**
 * Local timezone formatting utilities shared across scheduling and session features.
 */
export function getLocalTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

export function getShortTimezoneLabel(date: Date = new Date()): string {
  const zone = getLocalTimeZone();
  try {
    const parts = new Intl.DateTimeFormat(undefined, { timeZoneName: 'short' }).formatToParts(date);
    const tzName = parts.find((p) => p.type === 'timeZoneName')?.value ?? '';
    return tzName ? `${zone} (${tzName})` : zone;
  } catch {
    return zone;
  }
}
