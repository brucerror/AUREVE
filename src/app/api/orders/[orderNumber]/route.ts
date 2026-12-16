import { NextRequest, NextResponse } from "next/server";
import { CheckoutService } from "@/services/checkout/checkout.service";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ orderNumber: string }> }
) {
  const { orderNumber } = await context.params;
  const order = CheckoutService.getOrderByNumber(orderNumber);

  if (!order) {
    return NextResponse.json(
      { data: null, error: { code: "ORDER_NOT_FOUND", message: "Order not found." } },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: { order }, error: null }, { status: 200 });
}
