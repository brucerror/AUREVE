import { NextResponse } from "next/server";
import { AUREVE_SESSION_COOKIE, AuthService } from "@/services/auth/auth.service";
import { CheckoutService } from "@/services/checkout/checkout.service";

export async function POST() {
  const { user, session, addresses } = AuthService.signInWithGoogleDemo();
  const orders = CheckoutService.listOrdersForUser(user.id, user.email);

  const response = NextResponse.json(
    {
      data: { user, addresses, orders },
      error: null,
    },
    { status: 200 }
  );

  response.cookies.set(AUREVE_SESSION_COOKIE, session.token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}
