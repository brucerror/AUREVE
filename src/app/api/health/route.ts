import { NextResponse } from "next/server";
import { getServerEnv, isGeminiConfigured, isSupabaseConfigured } from "@/lib/env";

export async function GET() {
  const env = getServerEnv();

  return NextResponse.json(
    {
      data: {
        status: "ok",
        brand: "AUREVE",
        mode: env.NEXT_PUBLIC_APP_MODE,
        supabaseConfigured: isSupabaseConfigured(),
        miraMode: isGeminiConfigured() ? "gemini_live" : "deterministic_live_db",
        paymentProvider: env.PAYMENT_PROVIDER,
      },
      error: null,
    },
    { status: 200 }
  );
}
