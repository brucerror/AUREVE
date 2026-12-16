import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AUREVE_SESSION_COOKIE, AuthService } from "@/services/auth/auth.service";

const RegisterSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(6).max(80),
  phone: z.string().max(24).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = RegisterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "INVALID_INPUT",
            message: "Name, valid email, and password (min 6 characters) are required.",
          },
        },
        { status: 400 }
      );
    }

    const res = AuthService.registerWithEmail(parsed.data);
    if (!res.user || !res.session) {
      return NextResponse.json(
        {
          data: null,
          error: { code: "REGISTER_FAILED", message: res.error ?? "Unable to create account." },
        },
        { status: 409 }
      );
    }

    const response = NextResponse.json(
      { data: { user: res.user, addresses: [], orders: [] }, error: null },
      { status: 201 }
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
