import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AUREVE_SESSION_COOKIE, AuthService } from "@/services/auth/auth.service";

const AddressSchema = z.object({
  label: z.string().trim().min(1).max(40),
  recipientName: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(8).max(24),
  line1: z.string().trim().min(4).max(160),
  line2: z.string().trim().max(120).optional(),
  city: z.string().trim().min(2).max(60),
  state: z.string().trim().min(2).max(60),
  postcode: z.string().regex(/^\d{5}$/, "Malaysian postcode must be 5 digits"),
  isDefault: z.boolean().default(false),
});

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUREVE_SESSION_COOKIE)?.value;
  const { user } = AuthService.getSessionByToken(token);

  if (!user) {
    return NextResponse.json(
      { data: null, error: { code: "UNAUTHORIZED", message: "Sign in to save addresses." } },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const parsed = AddressSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "INVALID_ADDRESS",
            message: "Please provide a complete Malaysian address with a 5-digit postcode.",
          },
        },
        { status: 400 }
      );
    }

    const addresses = AuthService.addAddress(user.id, parsed.data);
    return NextResponse.json({ data: { addresses }, error: null }, { status: 201 });
  } catch {
    return NextResponse.json(
      { data: null, error: { code: "INVALID_JSON", message: "Malformed JSON request." } },
      { status: 400 }
    );
  }
}
