import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, Package, ShieldCheck } from "lucide-react";
import { Container, Section, SiteShell } from "@/components/layout";
import { Badge, BodyText, Button, Card, Eyebrow, Heading, PriceText } from "@/components/ui";
import { CheckoutService } from "@/services/checkout/checkout.service";

const TIMELINE_STEPS = [
  { key: "confirmed", label: "Order Confirmed", note: "Payment verified & logged" },
  { key: "atelier_composing", label: "Atelier Composing", note: "Box assembly & ribbon finishing" },
  { key: "out_for_delivery", label: "Out for Delivery", note: "Dispatched via Malaysian courier" },
  { key: "delivered", label: "Delivered", note: "Signed & unboxed" },
];

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const order = CheckoutService.getOrderByNumber(orderNumber);

  if (!order) {
    notFound();
  }

  return (
    <SiteShell>
      <Section surface="canvas" spacing="lg" className="pt-32 sm:pt-36">
        <Container size="wide">
          <div className="mx-auto max-w-3xl space-y-8">
            {/* Header Banner */}
            <div className="space-y-3 border-b border-ivory/[0.08] pb-6">
              <div className="flex flex-wrap items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-success" aria-hidden="true" />
                <Eyebrow>Order Confirmation · Prototype Receipt</Eyebrow>
              </div>
              <Heading as="h1" className="text-4xl sm:text-5xl">
                Thank you, {order.shippingAddress.recipientName}.
              </Heading>
              <BodyText size="sm" muted>
                Order <strong className="font-mono text-gold-300">{order.orderNumber}</strong> has
                been confirmed via <strong>{order.paymentMethodLabel}</strong> (Ref:{" "}
                <span className="font-mono">{order.paymentReference}</span>).
              </BodyText>
            </div>

            {/* 4-Stage Tracking Timeline */}
            <Card className="p-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                Fulfilment Tracking
              </p>
              <div className="grid gap-4 sm:grid-cols-4">
                {TIMELINE_STEPS.map((st, idx) => {
                  const active = idx === 0;
                  return (
                    <div
                      key={st.key}
                      className={`rounded-[4px] border p-3 ${
                        active
                          ? "border-gold-500 bg-surface-hover"
                          : "border-ivory/[0.08] bg-canvas opacity-60"
                      }`}
                    >
                      <p className="font-mono text-[11px] text-gold-500">0{idx + 1}</p>
                      <p className="mt-1 text-xs font-semibold text-ivory">{st.label}</p>
                      <p className="mt-0.5 text-[11px] text-pearl">{st.note}</p>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Shipping & Payment Details */}
            <div className="grid gap-6 sm:grid-cols-2">
              <Card className="space-y-2 p-5 text-xs">
                <p className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.1em] text-gold-500">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Malaysian Delivery
                </p>
                <p className="text-sm font-semibold text-ivory">
                  {order.shippingAddress.recipientName}
                </p>
                <p className="text-pearl">{order.shippingAddress.phone}</p>
                <p className="text-pearl">{order.shippingAddress.line1}</p>
                <p className="text-pearl">
                  {order.shippingAddress.postcode} {order.shippingAddress.city},{" "}
                  {order.shippingAddress.state}
                </p>
                <p className="pt-1 font-mono text-gold-300">
                  Scheduled: {order.deliveryDate} · {order.quote.zoneLabel}
                </p>
              </Card>

              <Card className="space-y-2 p-5 text-xs">
                <p className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.1em] text-gold-500">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Payment Summary
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-pearl">Method</span>
                  <Badge variant="gold">{order.paymentMethodLabel}</Badge>
                </div>
                <div className="flex justify-between text-pearl">
                  <span>Reference</span>
                  <span className="font-mono text-ivory">{order.paymentReference}</span>
                </div>
                <div className="flex justify-between text-pearl">
                  <span>Subtotal</span>
                  <PriceText sen={order.quote.subtotalSen} className="text-xs" />
                </div>
                <div className="flex justify-between text-pearl">
                  <span>Delivery</span>
                  <PriceText sen={order.quote.deliveryFeeSen} className="text-xs" />
                </div>
                <div className="flex justify-between border-t border-ivory/[0.08] pt-2 text-sm font-semibold text-ivory">
                  <span>Total Paid (MYR)</span>
                  <PriceText sen={order.quote.totalSen} className="text-base" />
                </div>
              </Card>
            </div>

            {/* Items */}
            <Card className="space-y-3 p-6">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">
                <Package className="h-4 w-4" aria-hidden="true" />
                Composed Items ({order.items.length})
              </p>
              <ul className="space-y-2 text-xs">
                {order.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex justify-between gap-4 border-b border-ivory/[0.06] pb-2"
                  >
                    <span className="text-ivory-soft">
                      {item.type === "custom_gift_box"
                        ? `${item.evaluation.box.name} (${item.evaluation.items.map((i) => i.name).join(", ")})`
                        : `${item.quantity}× ${item.name}`}
                    </span>
                    <PriceText
                      sen={
                        item.type === "custom_gift_box"
                          ? item.evaluation.pricing.totalSen
                          : item.lineTotalSen
                      }
                      className="shrink-0 text-xs"
                    />
                  </li>
                ))}
              </ul>
            </Card>

            <div className="flex flex-wrap gap-3">
              <Link href="/account">
                <Button variant="primary">View Order in Account</Button>
              </Link>
              <Link href="/shop">
                <Button variant="secondary">Continue Shopping</Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
