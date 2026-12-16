import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { MiraEngine } from "@/services/mira/mira.engine";

const MiraChatSchema = z.object({
  conversationId: z.string().min(3).max(80),
  message: z.string().max(800).optional(),
  confirmActionId: z.string().max(80).optional(),
  cancelConfirmation: z.boolean().optional(),
  requestAddToCartOptionId: z.string().max(80).optional(),
  requestSaveDraftOptionId: z.string().max(80).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = MiraChatSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "INVALID_MIRA_REQUEST",
            message: "Invalid Mira concierge request.",
            details: parsed.error.flatten(),
          },
        },
        { status: 400 }
      );
    }

    const result = await MiraEngine.handleTurn(parsed.data);

    return NextResponse.json(
      {
        data: result,
        error: null,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "MIRA_SERVER_ERROR",
          message: "Unable to process Mira concierge request.",
        },
      },
      { status: 500 }
    );
  }
}
