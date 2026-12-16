import { z } from "zod";

const PublicEnvSchema = z.object({
  NEXT_PUBLIC_APP_MODE: z.enum(["prototype", "production"]).default("prototype"),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_SUPABASE_URL: z.string().optional().default(""),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional().default(""),
});

const ServerEnvSchema = PublicEnvSchema.extend({
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional().default(""),
  GEMINI_API_KEY: z.string().optional().default(""),
  PAYMENT_PROVIDER: z.enum(["simulated_tng", "tng_production"]).default("simulated_tng"),
  PAYMENT_WEBHOOK_SECRET: z.string().optional().default(""),
  CART_COOKIE_SECRET: z
    .string()
    .min(16)
    .default("dev-prototype-cart-secret-change-in-production"),
});

export type PublicEnv = z.infer<typeof PublicEnvSchema>;
export type ServerEnv = z.infer<typeof ServerEnvSchema>;

function emptyToUndefined(value: string | undefined): string | undefined {
  if (value === undefined || value.trim() === "") return undefined;
  return value;
}

export function getPublicEnv(): PublicEnv {
  return PublicEnvSchema.parse({
    NEXT_PUBLIC_APP_MODE: emptyToUndefined(process.env.NEXT_PUBLIC_APP_MODE),
    NEXT_PUBLIC_APP_URL: emptyToUndefined(process.env.NEXT_PUBLIC_APP_URL),
    NEXT_PUBLIC_SUPABASE_URL: emptyToUndefined(process.env.NEXT_PUBLIC_SUPABASE_URL) ?? "",
    NEXT_PUBLIC_SUPABASE_ANON_KEY:
      emptyToUndefined(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) ?? "",
  });
}

export function getServerEnv(): ServerEnv {
  const parsed = ServerEnvSchema.parse({
    NEXT_PUBLIC_APP_MODE: emptyToUndefined(process.env.NEXT_PUBLIC_APP_MODE),
    NEXT_PUBLIC_APP_URL: emptyToUndefined(process.env.NEXT_PUBLIC_APP_URL),
    NEXT_PUBLIC_SUPABASE_URL: emptyToUndefined(process.env.NEXT_PUBLIC_SUPABASE_URL) ?? "",
    NEXT_PUBLIC_SUPABASE_ANON_KEY:
      emptyToUndefined(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) ?? "",
    SUPABASE_SERVICE_ROLE_KEY: emptyToUndefined(process.env.SUPABASE_SERVICE_ROLE_KEY) ?? "",
    GEMINI_API_KEY: emptyToUndefined(process.env.GEMINI_API_KEY) ?? "",
    PAYMENT_PROVIDER: emptyToUndefined(process.env.PAYMENT_PROVIDER),
    PAYMENT_WEBHOOK_SECRET: emptyToUndefined(process.env.PAYMENT_WEBHOOK_SECRET) ?? "",
    CART_COOKIE_SECRET: emptyToUndefined(process.env.CART_COOKIE_SECRET),
  });

  if (parsed.NEXT_PUBLIC_APP_MODE === "production") {
    if (!parsed.NEXT_PUBLIC_SUPABASE_URL || !parsed.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      throw new Error("Production mode requires NEXT_PUBLIC_SUPABASE_URL and ANON_KEY.");
    }
    if (!parsed.SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error("Production mode requires SUPABASE_SERVICE_ROLE_KEY.");
    }
  }

  return parsed;
}

export function isSupabaseConfigured(): boolean {
  const env = getPublicEnv();
  return Boolean(env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

export function isGeminiConfigured(): boolean {
  return Boolean(emptyToUndefined(process.env.GEMINI_API_KEY));
}
