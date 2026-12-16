import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AUREVE_SESSION_COOKIE, AuthService } from "@/services/auth/auth.service";
import { CheckoutService } from "@/services/checkout/checkout.service";

const PaySchema = z.object({
  paymentMethod: z.enum(["duitnow_qr", "tng_ewallet", "maybank"]),
  deliveryDate: z.string().min(8).max(20),
  deliverySlot: z.enum(["morning_10_13", "afternoon_14_18", "evening_18_21"]),
  shippingAddress: z.object({
    recipientName: z.string().trim().min(2).max(80),
    email: z.string().email(),
    phone: z.string().trim().min(8).max(24),
    line1: z.string().trim().min(4).max(160),
    line2: z.string().trim().max(120).optional(),
    city: z.string().trim().min(2).max(60),
    state: z.string().trim().min(2).max(60),
    postcode: z.string().regex(/^\d{5}$/, "Malaysian postcode must be 5 digits"),
  }),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = PaySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "INVALID_CHECKOUT_PAYLOAD",
            message:
              "Please complete all Malaysian delivery fields (including a valid 5-digit postcode) and select a payment method.",
            details: parsed.error.flatten(),
          },
        },
        { status: 400 }
      );
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(AUREVE_SESSION_COOKIE)?.value;
    const { user } = AuthService.getSessionByToken(token);

    const res = CheckoutService.createOrderAndClearCart({
      userId: user?.id,
      shippingAddress: parsed.data.shippingAddress,
      deliveryDate: parsed.data.deliveryDate,
      deliverySlot: parsed.data.deliverySlot,
      paymentMethod: parsed.data.paymentMethod,
    });

    if (!res.order) {
      return NextResponse.json(
        {
          data: null,
          error: { code: "EMPTY_CART", message: res.error ?? "Unable to create order." },
        },
        { status: 422 }
      );
    }

    return NextResponse.json({ data: { order: res.order }, error: null }, { status: 201 });
  } catch {
    return NextResponse.json(
      { data: null, error: { code: "INVALID_JSON", message: "Malformed JSON request." } },
      { status: 400 }
    );
  }
}
