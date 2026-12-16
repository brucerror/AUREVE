import { describe, expect, it } from "vitest";
import { formatMYR, rmToSen } from "@/lib/currency";
import { getPublicEnv } from "@/lib/env";

describe("currency utilities", () => {
  it("formats Malaysian Sen into RM with two decimals", () => {
    expect(formatMYR(18900)).toBe("RM 189.00");
    expect(formatMYR(0)).toBe("RM 0.00");
    expect(formatMYR(24550)).toBe("RM 245.50");
  });

  it("converts Ringgit to integer Sen safely", () => {
    expect(rmToSen(189.5)).toBe(18950);
    expect(rmToSen(19.99)).toBe(1999);
  });
});

describe("environment configuration", () => {
  it("defaults safely to prototype mode when optional env vars are omitted", () => {
    const env = getPublicEnv();
    expect(env.NEXT_PUBLIC_APP_MODE).toBe("prototype");
    expect(env.NEXT_PUBLIC_APP_URL).toBe("http://localhost:3000");
  });
});
