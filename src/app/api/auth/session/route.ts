import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { AUREVE_SESSION_COOKIE, AuthService } from "@/services/auth/auth.service";
import { CheckoutService } from "@/services/checkout/checkout.service";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUREVE_SESSION_COOKIE)?.value;
  const { user, addresses } = AuthService.getSessionByToken(token);
  const orders = user ? CheckoutService.listOrdersForUser(user.id, user.email) : [];

  return NextResponse.json(
    {
      data: { user, addresses, orders },
      error: null,
    },
    { status: 200 }
  );
}
