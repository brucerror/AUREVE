import { NextRequest, NextResponse } from "next/server";
import { BuilderStorageService } from "@/services/builder/storage.service";

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const items = BuilderStorageService.removeCartItem(id);
  const subtotalSen = items.reduce(
    (sum, item) =>
      sum + (item.type === "custom_gift_box" ? item.evaluation.pricing.totalSen : item.lineTotalSen),
    0
  );
  return NextResponse.json(
    { data: { items, itemCount: items.length, subtotalSen }, error: null },
    { status: 200 }
  );
}
