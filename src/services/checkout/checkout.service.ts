import fs from "node:fs";
import path from "node:path";
import { BuilderStorageService } from "@/services/builder/storage.service";
import type { DeliveryZoneCode } from "@/types/auth";
import type { CartItem } from "@/types/builder";
import type {
  CheckoutQuoteResult,
  DeliverySlotCode,
  OrderRecord,
  PaymentMethodCode,
  ShippingAddressInput,
} from "@/types/checkout";

const DATA_DIR = path.join(process.cwd(), ".aureve-data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

let memoryOrders: OrderRecord[] = [];

function readOrders(): OrderRecord[] {
  try {
    if (!fs.existsSync(ORDERS_FILE)) return memoryOrders;
    const raw = fs.readFileSync(ORDERS_FILE, "utf8");
    const parsed = JSON.parse(raw) as OrderRecord[];
    memoryOrders = parsed;
    return parsed;
  } catch {
    return memoryOrders;
  }
}

function writeOrders(orders: OrderRecord[]): void {
  memoryOrders = orders;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf8");
  } catch {
    // Fallback to memory store
  }
}

export const PAYMENT_METHOD_LABELS: Record<PaymentMethodCode, string> = {
  duitnow_qr: "DuitNow QR (Demo)",
  tng_ewallet: "Touch 'n Go eWallet (Demo)",
  maybank: "Maybank2u / MAE Account (Demo)",
};

export function resolveDeliveryZone(
  postcode: string,
  state?: string
): {
  zone: DeliveryZoneCode;
  zoneLabel: string;
  etaLabel: string;
  baseFeeSen: number;
  freeThresholdSen: number | null;
} {
  const numeric = parseInt(postcode.replace(/\D/g, ""), 10);
  const stateLower = (state ?? "").toLowerCase();

  // East Malaysia: Sabah (88xxx-91xxx), Labuan (87xxx), Sarawak (93xxx-98xxx)
  if (
    (numeric >= 87000 && numeric <= 98999) ||
    stateLower.includes("sabah") ||
    stateLower.includes("sarawak") ||
    stateLower.includes("labuan")
  ) {
    return {
      zone: "east_malaysia",
      zoneLabel: "Sabah, Sarawak & Labuan",
      etaLabel: "3–5 Business Days Air Courier",
      baseFeeSen: 2800,
      freeThresholdSen: null,
    };
  }

  // Klang Valley: Selangor (40000-48999), KL (50000-60999), Putrajaya/Cyberjaya/Cheras/Ampang (62000-68999)
  if (
    (numeric >= 40000 && numeric <= 48999) ||
    (numeric >= 50000 && numeric <= 60999) ||
    (numeric >= 62000 && numeric <= 68999) ||
    stateLower.includes("kuala lumpur") ||
    stateLower.includes("putrajaya") ||
    stateLower.includes("selangor")
  ) {
    return {
      zone: "klang_valley",
      zoneLabel: "Klang Valley (KL · Selangor · Putrajaya)",
      etaLabel: "Same-Day / Next-Day Express",
      baseFeeSen: 1200,
      freeThresholdSen: 30000,
    };
  }

  return {
    zone: "peninsular",
    zoneLabel: "Peninsular Malaysia (Outstation)",
    etaLabel: "1–3 Business Days Courier",
    baseFeeSen: 1800,
    freeThresholdSen: 35000,
  };
}

export const CheckoutService = {
  calculateQuote(
    cartItems: CartItem[],
    postcode: string,
    state?: string
  ): CheckoutQuoteResult {
    const subtotalSen = cartItems.reduce(
      (sum, item) =>
        sum +
        (item.type === "custom_gift_box" ? item.evaluation.pricing.totalSen : item.lineTotalSen),
      0
    );

    const zoneInfo = resolveDeliveryZone(postcode, state);
    const freeDeliveryApplied =
      cartItems.length > 0 &&
      zoneInfo.freeThresholdSen !== null &&
      subtotalSen >= zoneInfo.freeThresholdSen;

    const deliveryFeeSen = cartItems.length === 0 ? 0 : freeDeliveryApplied ? 0 : zoneInfo.baseFeeSen;

    return {
      zone: zoneInfo.zone,
      zoneLabel: zoneInfo.zoneLabel,
      etaLabel: zoneInfo.etaLabel,
      subtotalSen,
      deliveryFeeSen,
      freeDeliveryApplied,
      freeDeliveryThresholdSen: zoneInfo.freeThresholdSen,
      totalSen: subtotalSen + deliveryFeeSen,
      itemCount: cartItems.length,
    };
  },

  createOrderAndClearCart(input: {
    userId?: string;
    shippingAddress: ShippingAddressInput;
    deliveryDate: string;
    deliverySlot: DeliverySlotCode;
    paymentMethod: PaymentMethodCode;
  }): { order?: OrderRecord; error?: string } {
    const cartItems = BuilderStorageService.listCart();
    if (cartItems.length === 0) {
      return { error: "Your shopping bag is empty. Add a gift box or product before paying." };
    }

    const quote = this.calculateQuote(
      cartItems,
      input.shippingAddress.postcode,
      input.shippingAddress.state
    );

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `AUR-2026-${randomDigits}`;
    const prefix =
      input.paymentMethod === "duitnow_qr"
        ? "DQR"
        : input.paymentMethod === "tng_ewallet"
          ? "TNG"
          : "MBB";
    const paymentReference = `${prefix}-${Date.now().toString().slice(-6)}-${randomDigits}`;

    const order: OrderRecord = {
      orderNumber,
      userId: input.userId,
      createdAt: new Date().toISOString(),
      status: "confirmed",
      paymentMethod: input.paymentMethod,
      paymentMethodLabel: PAYMENT_METHOD_LABELS[input.paymentMethod],
      paymentReference,
      paymentStatus: "paid_demo",
      deliveryDate: input.deliveryDate,
      deliverySlot: input.deliverySlot,
      shippingAddress: input.shippingAddress,
      quote,
      items: cartItems,
    };

    const existing = readOrders();
    writeOrders([order, ...existing]);
    BuilderStorageService.clearCart();

    return { order };
  },

  getOrderByNumber(orderNumber: string): OrderRecord | null {
    return (
      readOrders().find(
        (o) => o.orderNumber.toUpperCase() === orderNumber.trim().toUpperCase()
      ) ?? null
    );
  },

  listOrdersForUser(userId?: string, email?: string): OrderRecord[] {
    if (!userId && !email) return [];
    const normalizedEmail = email?.trim().toLowerCase();
    return readOrders().filter(
      (o) =>
        (userId && o.userId === userId) ||
        (normalizedEmail && o.shippingAddress.email.toLowerCase() === normalizedEmail)
    );
  },
};
