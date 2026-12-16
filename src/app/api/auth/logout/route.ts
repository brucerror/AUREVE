import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { AUREVE_SESSION_COOKIE, AuthService } from "@/services/auth/auth.service";

export async function POST() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUREVE_SESSION_COOKIE)?.value;
  AuthService.logoutSession(token);

  const response = NextResponse.json({ data: { signedOut: true }, error: null }, { status: 200 });
  response.cookies.delete(AUREVE_SESSION_COOKIE);
  return response;
}
