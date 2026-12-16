import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { SupportService } from "@/services/support/support.service";

const EnquirySchema = z.object({
  category: z.enum(["enquiry", "order_fulfilment", "complaint", "return_refund", "corporate"]),
  name: z.string().trim().min(2).max(80),
  email: z.string().email(),
  phone: z.string().trim().max(24).optional(),
  orderNumber: z.string().trim().max(40).optional(),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(1200),
});

export async function GET() {
  const tickets = SupportService.listTickets();
  return NextResponse.json({ data: { tickets }, error: null }, { status: 200 });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = EnquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "INVALID_ENQUIRY",
            message:
              "Please provide your name, valid email, subject, and at least 10 characters describing your enquiry or feedback.",
            details: parsed.error.flatten(),
          },
        },
        { status: 400 }
      );
    }

    const ticket = SupportService.createTicket(parsed.data);
    return NextResponse.json({ data: { ticket }, error: null }, { status: 201 });
  } catch {
    return NextResponse.json(
      { data: null, error: { code: "INVALID_JSON", message: "Malformed JSON request." } },
      { status: 400 }
    );
  }
}
