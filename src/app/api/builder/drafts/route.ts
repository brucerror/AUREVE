import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { BuilderConfigInputSchema, BuilderService } from "@/services/builder/builder.service";
import { BuilderStorageService } from "@/services/builder/storage.service";

const SaveDraftSchema = z.object({
  id: z.string().min(1).max(64).optional(),
  name: z.string().trim().min(1).max(80).optional(),
  config: BuilderConfigInputSchema,
});

export async function GET() {
  const drafts = BuilderStorageService.listDrafts().map((draft) => ({
    ...draft,
    evaluation: BuilderService.evaluateConfiguration(draft.config),
  }));

  return NextResponse.json({ data: { drafts }, error: null }, { status: 200 });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = SaveDraftSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "INVALID_DRAFT_PAYLOAD",
            message: "Unable to save gift draft due to invalid configuration.",
            details: parsed.error.flatten(),
          },
        },
        { status: 400 }
      );
    }

    const evaluation = BuilderService.evaluateConfiguration(parsed.data.config);
    const now = new Date().toISOString();
    const id = parsed.data.id ?? `draft-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const defaultName = `${evaluation.box.name} · ${parsed.data.config.recipient.toUpperCase()} (${parsed.data.config.occasion})`;

    const draft = {
      id,
      name: parsed.data.name || defaultName,
      createdAt: now,
      updatedAt: now,
      config: parsed.data.config,
      evaluation,
    };

    const drafts = BuilderStorageService.saveDraft(draft);

    return NextResponse.json({ data: { draft, drafts }, error: null }, { status: 201 });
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
