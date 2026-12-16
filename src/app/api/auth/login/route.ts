import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AUREVE_SESSION_COOKIE, AuthService } from "@/services/auth/auth.service";
import { CheckoutService } from "@/services/checkout/checkout.service";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = LoginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          error: { code: "INVALID_INPUT", message: "Please provide a valid email and password." },
        },
        { status: 400 }
      );
    }

    const res = AuthService.loginWithEmail(parsed.data);
    if (!res.user || !res.session) {
      return NextResponse.json(
        { data: null, error: { code: "AUTH_FAILED", message: res.error ?? "Login failed." } },
        { status: 401 }
      );
    }

    const orders = CheckoutService.listOrdersForUser(res.user.id, res.user.email);
    const response = NextResponse.json(
      { data: { user: res.user, addresses: res.addresses ?? [], orders }, error: null },
      { status: 200 }
    );
    response.cookies.set(AUREVE_SESSION_COOKIE, res.session.token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json(
      { data: null, error: { code: "INVALID_JSON", message: "Malformed JSON request." } },
      { status: 400 }
    );
  }
}
