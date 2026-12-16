import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AUREVE_SESSION_COOKIE, AuthService } from "@/services/auth/auth.service";

const PatchAddressSchema = z.object({
  label: z.string().trim().min(1).max(40).optional(),
  recipientName: z.string().trim().min(2).max(80).optional(),
  phone: z.string().trim().min(8).max(24).optional(),
  line1: z.string().trim().min(4).max(160).optional(),
  line2: z.string().trim().max(120).optional(),
  city: z.string().trim().min(2).max(60).optional(),
  state: z.string().trim().min(2).max(60).optional(),
  postcode: z.string().regex(/^\d{5}$/, "Malaysian postcode must be 5 digits").optional(),
  isDefault: z.boolean().optional(),
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUREVE_SESSION_COOKIE)?.value;
  const { user } = AuthService.getSessionByToken(token);

  if (!user) {
    return NextResponse.json(
      { data: null, error: { code: "UNAUTHORIZED", message: "Sign in required." } },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const parsed = PatchAddressSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          error: { code: "INVALID_ADDRESS", message: "Invalid address update fields." },
        },
        { status: 400 }
      );
    }

    const { id } = await context.params;
    const addresses = AuthService.updateAddress(user.id, id, parsed.data);
    return NextResponse.json({ data: { addresses }, error: null }, { status: 200 });
  } catch {
    return NextResponse.json(
      { data: null, error: { code: "INVALID_JSON", message: "Malformed JSON request." } },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUREVE_SESSION_COOKIE)?.value;
  const { user } = AuthService.getSessionByToken(token);

  if (!user) {
    return NextResponse.json(
      { data: null, error: { code: "UNAUTHORIZED", message: "Sign in required." } },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const addresses = AuthService.deleteAddress(user.id, id);
  return NextResponse.json({ data: { addresses }, error: null }, { status: 200 });
}
