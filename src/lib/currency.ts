/**
 * Formats integer Malaysian Sen into standard MYR display format.
 * Example: 18900 -> "RM 189.00"
 */
export function formatMYR(sen: number): string {
  const safeSen = Number.isFinite(sen) ? Math.round(sen) : 0;
  const ringgit = safeSen / 100;
  return `RM ${ringgit.toLocaleString("en-MY", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Converts Ringgit amount to integer Malaysian Sen.
 * Example: 189.5 -> 18950
 */
export function rmToSen(rm: number): number {
  if (!Number.isFinite(rm)) return 0;
  return Math.round(rm * 100);
}
