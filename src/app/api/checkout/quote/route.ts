import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { BuilderStorageService } from "@/services/builder/storage.service";
import { CheckoutService } from "@/services/checkout/checkout.service";

const QuoteSchema = z.object({
  postcode: z.string().default("59200"),
  state: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = QuoteSchema.safeParse(body);
    const postcode = parsed.success ? parsed.data.postcode : "59200";
    const state = parsed.success ? parsed.data.state : undefined;

    const cartItems = BuilderStorageService.listCart();
    const quote = CheckoutService.calculateQuote(cartItems, postcode, state);

    return NextResponse.json({ data: { quote }, error: null }, { status: 200 });
  } catch {
    return NextResponse.json(
      { data: null, error: { code: "INVALID_JSON", message: "Malformed JSON request." } },
      { status: 400 }
    );
  }
}
