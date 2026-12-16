import { NextRequest, NextResponse } from "next/server";
import { BuilderConfigInputSchema, BuilderService } from "@/services/builder/builder.service";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = BuilderConfigInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "INVALID_BUILDER_CONFIG",
            message: "Invalid gift builder configuration payload.",
            details: parsed.error.flatten(),
          },
        },
        { status: 400 }
      );
    }

    const evaluation = BuilderService.evaluateConfiguration(parsed.data);

    return NextResponse.json(
      {
        data: { evaluation },
        error: null,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INVALID_JSON",
          message: "Malformed JSON request body.",
        },
      },
      { status: 400 }
    );
  }
}
