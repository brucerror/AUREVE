import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AUREVE_SESSION_COOKIE, AuthService } from "@/services/auth/auth.service";

const UpdateProfileSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().email(),
  phone: z.string().trim().max(24).optional(),
  dateOfBirth: z.string().trim().max(20).optional(),
  gender: z.enum(["female", "male", "prefer_not_to_say"]).optional(),
  defaultGiftSignOff: z.string().trim().max(60).optional(),
  newsletterOptIn: z.boolean().optional(),
});

export async function PATCH(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUREVE_SESSION_COOKIE)?.value;
  const { user } = AuthService.getSessionByToken(token);

  if (!user) {
    return NextResponse.json(
      { data: null, error: { code: "UNAUTHORIZED", message: "Sign in to update your profile." } },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const parsed = UpdateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "INVALID_PROFILE_INPUT",
            message: "Please provide a valid full name and email address.",
            details: parsed.error.flatten(),
          },
        },
        { status: 400 }
      );
    }

    const res = AuthService.updateProfile(user.id, parsed.data);
    if (!res.user) {
      return NextResponse.json(
        { data: null, error: { code: "PROFILE_UPDATE_FAILED", message: res.error ?? "Update failed." } },
        { status: 409 }
      );
    }

    return NextResponse.json({ data: { user: res.user }, error: null }, { status: 200 });
  } catch {
    return NextResponse.json(
      { data: null, error: { code: "INVALID_JSON", message: "Malformed JSON request." } },
      { status: 400 }
    );
  }
}
