export interface PrivacyRedactionResult {
  sanitizedText: string;
  redactedCount: number;
}

/**
 * Protects private customer information before storing conversation logs or calling external AI:
 * redacts Malaysian MyKad/NRIC, payment card numbers, email addresses, and phone numbers.
 */
export function redactPrivateInfo(text: string): PrivacyRedactionResult {
  let sanitizedText = text;
  let redactedCount = 0;

  const patterns: { regex: RegExp; replacement: string }[] = [
    // Malaysian MyKad / NRIC: 950101-14-5678
    { regex: /\b\d{6}-\d{2}-\d{4}\b/g, replacement: "[REDACTED_NRIC]" },
    // Payment card numbers (13-19 digits with optional spaces/dashes)
    { regex: /\b(?:\d[ -]*?){13,19}\b/g, replacement: "[REDACTED_CARD]" },
    // Email addresses
    {
      regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
      replacement: "[REDACTED_EMAIL]",
    },
    // Malaysian phone numbers (+601x..., 601x..., 01x-xxxxxxx)
    {
      regex: /(?:\+?60|0)1\d(?:[\s-]?\d){7,8}\b/g,
      replacement: "[REDACTED_PHONE]",
    },
  ];

  for (const { regex, replacement } of patterns) {
    sanitizedText = sanitizedText.replace(regex, () => {
      redactedCount += 1;
      return replacement;
    });
  }

  return { sanitizedText, redactedCount };
}
