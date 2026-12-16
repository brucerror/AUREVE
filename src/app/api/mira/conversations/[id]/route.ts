import { NextRequest, NextResponse } from "next/server";
import { MiraStorageService } from "@/services/mira/mira.storage";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const state = MiraStorageService.get(id);
  return NextResponse.json({ data: { state }, error: null }, { status: 200 });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  MiraStorageService.delete(id);
  return NextResponse.json({ data: { cleared: true }, error: null }, { status: 200 });
}
