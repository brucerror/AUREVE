"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Headphones,
  Loader2,
  Mail,
  MapPin,
  MessageSquareWarning,
  PackageCheck,
  Send,
} from "lucide-react";
import { Container, Section } from "@/components/layout";
import { Badge, BodyText, Button, Card, Eyebrow, Heading } from "@/components/ui";
import type { SupportCategory, SupportTicket } from "@/services/support/support.service";

const SERVICE_PLANS = [
  {
    icon: Mail,
    title: "General & Gifting Enquiries",
    sla: "Within 1 business day",
    detail:
      "Product suitability, corporate bulk gifting, and bespoke packaging requests are handled by our Kuala Lumpur concierge desk.",
  },
  {
    icon: MessageSquareWarning,
    title: "Complaints & Escalations",
    sla: "Priority review within 4 business hours",
    detail:
      "Any service, quality, or courier issue is logged with a traceable ticket ID and escalated directly to an atelier supervisor.",
  },
  {
    icon: PackageCheck,
    title: "Order Fulfilment Desk",
    sla: "Same-day dispatch cut-off 1:00 PM MYT",
    detail:
      "Each order moves through 4 tracked stages: Confirmed, Atelier Composing, Out for Delivery, and Delivered.",
  },
  {
    icon: Headphones,
    title: "After-Sales & Replacements",
    sla: "48-hour damaged-on-arrival cover",
    detail:
      "Report transit damage or missing items within 48 hours of delivery with your order number for a priority replacement or refund.",
  },
];

export function ContactWorkspace() {
  const [category, setCategory] = useState<SupportCategory>("enquiry");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] = useState<SupportTicket | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/support/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          name,
          email,
          phone: phone || undefined,
          orderNumber: orderNumber || undefined,
          subject,
          message,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message ?? "Unable to submit your request.");
        return;
      }
      setSubmittedTicket(json.data.ticket);
      setSubject("");
      setMessage("");
    } catch {
      setError("Network error while submitting support ticket.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section surface="canvas" spacing="lg" className="pt-32 sm:pt-36">
      <Container size="wide">
        <div className="mb-10 max-w-3xl space-y-3 border-b border-ivory/[0.08] pb-8">
          <Eyebrow>Customer Care · Enquiries, Complaints &amp; After-Sales</Eyebrow>
          <Heading as="h1" className="text-4xl sm:text-5xl">
            Contact &amp; Support Plan
          </Heading>
          <BodyText size="lead" muted>
            Reach our Malaysian support desk for order fulfilment updates, complaints, returns, or
            corporate gifting enquiries.
          </BodyText>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Enquiry / Complaint Form */}
          <div className="lg:col-span-7">
            <Card className="space-y-6 border-gold-500/20 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Heading as="h2" className="text-2xl sm:text-3xl">
                  Submit an Enquiry or Complaint
                </Heading>
                <Badge variant="gold">Ticketed SLA Tracking</Badge>
              </div>

              {submittedTicket && (
                <div
                  role="status"
                  className="space-y-2 rounded-[4px] border border-success/40 bg-success/10 p-4 text-xs text-ivory"
                >
                  <div className="flex items-center gap-2 font-semibold text-success">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Ticket Logged: {submittedTicket.ticketNumber}</span>
                  </div>
                  <p className="text-ivory-soft">
                    Thank you, {submittedTicket.name}. Expected response:{" "}
                    <strong>{submittedTicket.slaLabel}</strong>.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="sup-category" className="mb-1.5 block text-xs text-pearl">
                      Request Type
                    </label>
                    <select
                      id="sup-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as SupportCategory)}
                      className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory focus:border-gold-500 focus:outline-none"
                    >
                      <option value="enquiry">General Gifting Enquiry</option>
                      <option value="order_fulfilment">Order Fulfilment &amp; Delivery</option>
                      <option value="complaint">Service / Quality Complaint</option>
                      <option value="return_refund">Return, Exchange &amp; After-Sales</option>
                      <option value="corporate">Corporate &amp; Bulk Orders</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="sup-order" className="mb-1.5 block text-xs text-pearl">
                      Order Number (Optional)
                    </label>
                    <input
                      id="sup-order"
                      type="text"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e.target.value)}
                      placeholder="e.g. AUR-2026-4544"
                      className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 font-mono text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="sup-name" className="mb-1.5 block text-xs text-pearl">
                      Your Name
                    </label>
                    <input
                      id="sup-name"
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aina Nurul"
                      className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="sup-email" className="mb-1.5 block text-xs text-pearl">
                      Email Address
                    </label>
                    <input
                      id="sup-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="sup-phone" className="mb-1.5 block text-xs text-pearl">
                      Malaysian Phone (Optional)
                    </label>
                    <input
                      id="sup-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+6012-345 6789"
                      className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="sup-subject" className="mb-1.5 block text-xs text-pearl">
                      Subject
                    </label>
                    <input
                      id="sup-subject"
                      type="text"
                      required
                      minLength={3}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Brief summary of your request"
                      className="h-11 w-full rounded-[2px] border border-ivory/15 bg-canvas px-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sup-message" className="mb-1.5 block text-xs text-pearl">
                    Details
                  </label>
                  <textarea
                    id="sup-message"
                    rows={4}
                    required
                    minLength={10}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your question, order details, or issue..."
                    className="w-full rounded-[2px] border border-ivory/15 bg-canvas p-3.5 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-[4px] border border-error/40 bg-error/10 p-3 text-xs text-ivory"
                  >
                    {error}
                  </div>
                )}

                <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>Submit Support Ticket</span>
                </Button>
              </form>
            </Card>
          </div>

          {/* Right: Practical Service Plans & Atelier Desk */}
          <div className="space-y-4 lg:col-span-5">
            {SERVICE_PLANS.map((plan) => {
              const Icon = plan.icon;
              return (
                <Card key={plan.title} className="space-y-2 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-gold-500">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {plan.title}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-gold-300">SLA: {plan.sla}</p>
                  <p className="text-xs leading-relaxed text-pearl">{plan.detail}</p>
                </Card>
              );
            })}

            <Card className="space-y-2.5 border-ivory/[0.08] p-5 text-xs">
              <p className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.1em] text-ivory">
                <MapPin className="h-4 w-4 text-gold-500" aria-hidden="true" />
                Atelier Support Hours (MYT)
              </p>
              <p className="inline-flex items-center gap-2 text-pearl">
                <Clock className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
                Monday – Saturday · 9:30 AM – 6:30 PM MYT
              </p>
              <p className="text-pearl">Location: Bangsar South, 59200 Kuala Lumpur, Malaysia</p>
              <div className="pt-2">
                <Link href="/policies" className="text-gold-500 underline underline-offset-4">
                  Read Full Delivery, Fulfilment &amp; Return Policies →
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}
