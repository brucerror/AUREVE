import fs from "node:fs";
import path from "node:path";

export type SupportCategory =
  | "enquiry"
  | "order_fulfilment"
  | "complaint"
  | "return_refund"
  | "corporate";

export interface SupportTicket {
  ticketNumber: string;
  category: SupportCategory;
  name: string;
  email: string;
  phone?: string;
  orderNumber?: string;
  subject: string;
  message: string;
  slaLabel: string;
  status: "open";
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), ".aureve-data");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");

let memoryTickets: SupportTicket[] = [];

function readTickets(): SupportTicket[] {
  try {
    if (!fs.existsSync(ENQUIRIES_FILE)) return memoryTickets;
    const raw = fs.readFileSync(ENQUIRIES_FILE, "utf8");
    const parsed = JSON.parse(raw) as SupportTicket[];
    memoryTickets = parsed;
    return parsed;
  } catch {
    return memoryTickets;
  }
}

function writeTickets(tickets: SupportTicket[]): void {
  memoryTickets = tickets;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(tickets, null, 2), "utf8");
  } catch {
    // Fallback to memory store
  }
}

const SLA_BY_CATEGORY: Record<SupportCategory, string> = {
  complaint: "Priority review within 4 business hours",
  order_fulfilment: "Fulfilment desk response within 4 business hours",
  return_refund: "After-sales resolution within 1 business day",
  corporate: "Concierge proposal within 1 business day",
  enquiry: "Atelier response within 1 business day",
};

export const SupportService = {
  createTicket(input: {
    category: SupportCategory;
    name: string;
    email: string;
    phone?: string;
    orderNumber?: string;
    subject: string;
    message: string;
  }): SupportTicket {
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const ticket: SupportTicket = {
      ticketNumber: `SUP-2026-${randomDigits}`,
      category: input.category,
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      phone: input.phone?.trim() || undefined,
      orderNumber: input.orderNumber?.trim() || undefined,
      subject: input.subject.trim(),
      message: input.message.trim(),
      slaLabel: SLA_BY_CATEGORY[input.category],
      status: "open",
      createdAt: new Date().toISOString(),
    };

    const existing = readTickets();
    writeTickets([ticket, ...existing].slice(0, 100));
    return ticket;
  },

  listTickets(): SupportTicket[] {
    return readTickets();
  },
};
