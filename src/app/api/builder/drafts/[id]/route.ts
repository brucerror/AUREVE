import { NextRequest, NextResponse } from "next/server";
import { BuilderStorageService } from "@/services/builder/storage.service";

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const drafts = BuilderStorageService.deleteDraft(id);
  return NextResponse.json({ data: { drafts }, error: null }, { status: 200 });
}
