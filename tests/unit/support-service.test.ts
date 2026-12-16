import { describe, expect, it } from "vitest";
import { SupportService } from "@/services/support/support.service";

describe("SupportService", () => {
  it("logs enquiries and complaints with SLA tracking and persists them", () => {
    const complaint = SupportService.createTicket({
      category: "complaint",
      name: "Haziq Rahman",
      email: "haziq@example.com",
      orderNumber: "AUR-2026-4544",
      subject: "Delayed courier handoff",
      message: "Checking on courier pickup status for my Klang Valley delivery.",
    });

    expect(complaint.ticketNumber).toMatch(/^SUP-2026-\d{4}$/);
    expect(complaint.slaLabel).toContain("4 business hours");
    expect(complaint.status).toBe("open");

    const enquiry = SupportService.createTicket({
      category: "enquiry",
      name: "Mei Ling",
      email: "meiling@example.com",
      subject: "Corporate festive boxes",
      message: "Would like to enquire about 15 curated boxes for Penang office.",
    });
    expect(enquiry.slaLabel).toContain("1 business day");

    const list = SupportService.listTickets();
    expect(list.some((t) => t.ticketNumber === complaint.ticketNumber)).toBe(true);
    expect(list.some((t) => t.ticketNumber === enquiry.ticketNumber)).toBe(true);
  });
});
