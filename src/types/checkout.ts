import type { DeliveryZoneCode } from "./auth";
import type { CartItem } from "./builder";

export type PaymentMethodCode = "duitnow_qr" | "tng_ewallet" | "maybank";

export type DeliverySlotCode = "morning_10_13" | "afternoon_14_18" | "evening_18_21";

export type OrderStatusCode =
  | "confirmed"
  | "atelier_composing"
  | "out_for_delivery"
  | "delivered";

export interface ShippingAddressInput {
  recipientName: string;
  email: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postcode: string;
}

export interface CheckoutQuoteResult {
  zone: DeliveryZoneCode;
  zoneLabel: string;
  etaLabel: string;
  subtotalSen: number;
  deliveryFeeSen: number;
  freeDeliveryApplied: boolean;
  freeDeliveryThresholdSen: number | null;
  totalSen: number;
  itemCount: number;
}

export interface OrderRecord {
  orderNumber: string;
  userId?: string;
  createdAt: string;
  status: OrderStatusCode;
  paymentMethod: PaymentMethodCode;
  paymentMethodLabel: string;
  paymentReference: string;
  paymentStatus: "paid_demo";
  deliveryDate: string;
  deliverySlot: DeliverySlotCode;
  shippingAddress: ShippingAddressInput;
  quote: CheckoutQuoteResult;
  items: CartItem[];
}
