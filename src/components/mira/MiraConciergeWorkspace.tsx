"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bookmark,
  Check,
  Loader2,
  RotateCcw,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { Container, Section } from "@/components/layout";
import { Badge, BodyText, Button, Card, Eyebrow, Heading, PriceText } from "@/components/ui";
import { useCart } from "@/components/cart/CartProvider";
import type { MiraConversationState } from "@/types/mira";

const STARTER_PROMPTS = [
  "Birthday gift for him under RM 350 with fragrance and watch",
  "Romantic anniversary gift for my wife around RM 500",
  "Appreciation gift for my parents under RM 280",
  "Strictly under RM 150 for my best friend's birthday",
  "I don't know what to get, help me choose",
  "Compare men's watches available",
];

function createConversationId() {
  return `mira-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function renderBoldText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-ivory">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function MiraConciergeWorkspace({ initialPrompt }: { initialPrompt?: string }) {
  const { refreshCart, openCart } = useCart();

  const [conversationId, setConversationId] = useState<string>("");
  const [state, setState] = useState<MiraConversationState | null>(null);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.sessionStorage.getItem("aureve_mira_conv_id");
    } catch {
      // Ignore restricted sessionStorage in private/in-app browsers
    }
    const cid = stored || createConversationId();
    try {
      window.sessionStorage.setItem("aureve_mira_conv_id", cid);
    } catch {
      // Ignore restricted sessionStorage in private/in-app browsers
    }
    setConversationId(cid);

    void (async () => {
      try {
        const res = await fetch(`/api/mira/conversations/${encodeURIComponent(cid)}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const json = await res.json();
          if (json?.data?.state) {
            setState(json.data.state);
          }
        }
      } catch {
        // Fresh conversation
      }
    })();
  }, []);

  const sendPayload = useCallback(
    async (payload: Record<string, unknown>) => {
      if (!conversationId) return;
      setIsSending(true);
      setErrorMsg(null);
      try {
        const res = await fetch("/api/mira/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ conversationId, ...payload }),
        });
        const json = await res.json();
        if (!res.ok) {
          setErrorMsg(json?.error?.message ?? "Mira could not process your request.");
          return;
        }
        if (json?.data?.state) {
          setState(json.data.state);
        }
        if (json?.data?.cartUpdated) {
          await refreshCart();
          openCart();
        }
      } catch {
        setErrorMsg("Network error while contacting Mira.");
      } finally {
        setIsSending(false);
      }
    },
    [conversationId, refreshCart, openCart]
  );

  // Auto-send initial prompt if passed from homepage ?prompt=...
  useEffect(() => {
    if (initialPrompt && conversationId && state === null && !isSending) {
      void sendPayload({ message: initialPrompt });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt, conversationId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;
    setInput("");
    void sendPayload({ message: trimmed });
  };

  const handleResetConversation = async () => {
    if (conversationId) {
      await fetch(`/api/mira/conversations/${encodeURIComponent(conversationId)}`, {
        method: "DELETE",
      }).catch(() => {});
    }
    const freshId = createConversationId();
    try {
      window.sessionStorage.setItem("aureve_mira_conv_id", freshId);
    } catch {
      // Ignore restricted sessionStorage in private/in-app browsers
    }
    setConversationId(freshId);
    setState(null);
    setErrorMsg(null);
  };

  const messages = state?.messages ?? [];

  return (
    <Section surface="canvas" spacing="lg" className="overflow-x-clip pt-32 sm:pt-36">
      <Container size="wide">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-ivory/[0.08] pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <Eyebrow>AUREVÉ · Intelligent Gifting Concierge</Eyebrow>
            <Heading as="h1" className="text-4xl sm:text-5xl">
              Meet Mira.
            </Heading>
            <BodyText size="sm" muted>
              Grounded strictly in live catalogue stock and server-side RM pricing. Mira never
              fabricates products, inventory, or delivery promises, and always asks before
              modifying your bag.
            </BodyText>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="success">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Zero-Fabrication &amp; PII Protected
            </Badge>
            <Button variant="ghost" size="sm" onClick={() => void handleResetConversation()}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>New Session</span>
            </Button>
          </div>
        </div>

        {/* Main 2-Column Concierge Workspace */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Conversation Thread */}
          <div className="min-w-0 space-y-6 lg:col-span-8">
            {/* Starter Prompts */}
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-pearl">
                Try a Gifting Request
              </p>
              <div className="flex flex-wrap gap-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isSending}
                    onClick={() => void sendPayload({ message: prompt })}
                    className="rounded-full border border-ivory/15 bg-surface px-3.5 py-1.5 text-xs text-ivory-soft transition-colors hover:border-gold-500 hover:text-ivory disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Thread Box */}
            <div className="space-y-6 rounded-[6px] border border-ivory/[0.08] bg-elevated p-5 sm:p-7">
              {messages.length === 0 ? (
                <div className="border-l-2 border-gold-500 pl-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-gold-300">
                    Mira · Ready
                  </p>
                  <BodyText size="sm" className="mt-2 text-ivory-soft">
                    Good evening. Tell me who you are gifting, the occasion, and your MYR budget—or
                    tap any starter prompt above—and I will compose real, stock-verified options for
                    you.
                  </BodyText>
                </div>
              ) : (
                messages.map((msg) =>
                  msg.role === "user" ? (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-lg rounded-[4px] border border-ivory/15 bg-surface px-4 py-3 text-sm text-ivory">
                        {msg.content}
                      </div>
                    </div>
                  ) : (
                    <div key={msg.id} className="space-y-4 border-l-2 border-gold-500 pl-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-gold-300">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          Mira
                        </span>

                        {msg.toolTraces && msg.toolTraces.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {msg.toolTraces.map((trace, idx) => (
                              <span
                                key={`${trace.tool}-${idx}`}
                                title={trace.summary}
                                className={`inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 font-mono text-[10px] ${
                                  trace.ok
                                    ? "border-gold-500/30 bg-surface text-pearl"
                                    : "border-warning/40 bg-warning/10 text-warning"
                                }`}
                              >
                                <Wrench className="h-2.5 w-2.5 text-gold-500" aria-hidden="true" />
                                {trace.tool}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="whitespace-pre-line text-sm leading-relaxed text-ivory-soft">
                        {renderBoldText(msg.content)}
                      </div>

                      {/* Follow-up Questions */}
                      {msg.followUpQuestions && msg.followUpQuestions.length > 0 && (
                        <ul className="space-y-1.5 rounded-[4px] border border-ivory/[0.08] bg-surface p-3.5 text-xs text-pearl">
                          {msg.followUpQuestions.map((q) => (
                            <li key={q} className="flex items-start gap-2">
                              <span className="text-gold-500">•</span>
                              <span>{q}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Product Comparison Table */}
                      {msg.comparison && msg.comparison.length > 0 && (
                        <div className="grid gap-3 sm:grid-cols-3">
                          {msg.comparison.map((row) => (
                            <div
                              key={row.productId}
                              className="space-y-2 rounded-[4px] border border-ivory/[0.08] bg-surface p-3"
                            >
                              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-elevated">
                                <Image
                                  src={row.imageUrl}
                                  alt={row.name}
                                  fill
                                  sizes="200px"
                                  className="object-cover"
                                />
                              </div>
                              <p className="font-serif text-lg text-ivory">{row.name}</p>
                              <PriceText sen={row.priceSen} className="block text-sm" />
                              <p className="text-[11px] text-pearl">
                                {row.capacityUnits} CU · {row.inventory} in stock
                              </p>
                              <p className="text-[11px] capitalize text-mist">
                                Fits: {row.compatibleBoxSizes.join(", ")}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Recommended Gift Combinations */}
                      {msg.recommendations && msg.recommendations.length > 0 && (
                        <div className="grid gap-4 sm:grid-cols-2">
                          {msg.recommendations.map((rec) => (
                            <Card key={rec.id} className="flex flex-col border-gold-500/20 p-4">
                              <div className="mb-3 flex items-start justify-between gap-2">
                                <div>
                                  <Badge variant="gold">{rec.evaluation.box.name}</Badge>
                                  <p className="mt-1.5 font-serif text-xl text-ivory">{rec.label}</p>
                                </div>
                                <PriceText sen={rec.evaluation.pricing.totalSen} className="text-lg" />
                              </div>

                              <div className="mb-3 grid grid-cols-4 gap-1.5">
                                {rec.evaluation.items.slice(0, 4).map((item) => (
                                  <div
                                    key={item.productId}
                                    className="relative aspect-square overflow-hidden rounded-[2px] border border-ivory/10 bg-elevated"
                                  >
                                    <Image
                                      src={item.imageUrl}
                                      alt={item.imageAlt}
                                      fill
                                      sizes="72px"
                                      className="object-cover"
                                    />
                                  </div>
                                ))}
                              </div>

                              <ul className="mb-3 space-y-1 text-xs text-ivory-muted">
                                {rec.evaluation.items.map((item) => (
                                  <li key={item.productId} className="flex justify-between gap-2">
                                    <span className="truncate">{item.name}</span>
                                    <PriceText sen={item.lineTotalSen} className="shrink-0 text-xs" />
                                  </li>
                                ))}
                              </ul>

                              <p className="mb-4 text-xs text-pearl">{rec.rationale}</p>

                              <div className="mt-auto flex flex-wrap gap-2 border-t border-ivory/[0.08] pt-3">
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  disabled={isSending}
                                  onClick={() =>
                                    void sendPayload({ requestSaveDraftOptionId: rec.id })
                                  }
                                >
                                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Save Draft</span>
                                </Button>
                                <Button
                                  variant="primary"
                                  size="sm"
                                  disabled={isSending}
                                  onClick={() =>
                                    void sendPayload({ requestAddToCartOptionId: rec.id })
                                  }
                                >
                                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Add to Bag</span>
                                </Button>
                              </div>
                            </Card>
                          ))}
                        </div>
                      )}

                      {msg.draftId && (
                        <div>
                          <Link href={`/builder?draft=${encodeURIComponent(msg.draftId)}`}>
                            <Button variant="secondary" size="sm">
                              Open Saved Draft in Gift Builder
                            </Button>
                          </Link>
                        </div>
                      )}
                    </div>
                  )
                )
              )}

              {/* Explicit Confirmation Gate Banner */}
              {state?.pendingConfirmation && (
                <div
                  role="alertdialog"
                  aria-label="Confirm concierge action"
                  className="rounded-[4px] border border-gold-500/45 bg-gold-500/10 p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-300">
                    Customer Confirmation Required
                  </p>
                  <p className="mt-1 text-sm text-ivory">
                    {state.pendingConfirmation.summary} —{" "}
                    <strong>RM {(state.pendingConfirmation.totalSen / 100).toFixed(2)}</strong>
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      disabled={isSending}
                      onClick={() =>
                        void sendPayload({ confirmActionId: state.pendingConfirmation?.id })
                      }
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {state.pendingConfirmation.action === "add_to_cart"
                          ? "Confirm & Add to Bag"
                          : "Confirm Draft Update"}
                      </span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={isSending}
                      onClick={() => void sendPayload({ cancelConfirmation: true })}
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Cancel</span>
                    </Button>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-[4px] border border-error/40 bg-error/10 p-3 text-xs text-ivory"
                >
                  {errorMsg}
                </div>
              )}

              {/* Input Form */}
              <form onSubmit={handleSubmit} className="flex gap-3 border-t border-ivory/[0.08] pt-4">
                <label htmlFor="mira-chat-input" className="sr-only">
                  Ask Mira for gifting recommendations
                </label>
                <input
                  id="mira-chat-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Mira (e.g. Birthday gift for him under RM 350)..."
                  className="h-12 flex-1 rounded-[2px] border border-ivory/15 bg-surface px-4 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                />
                <Button type="submit" variant="primary" size="lg" disabled={isSending || !input.trim()}>
                  {isSending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>Send</span>
                </Button>
              </form>
            </div>
          </div>

          {/* Right: Structured Conversation State Sidebar */}
          <aside aria-label="Structured conversation state" className="min-w-0 lg:col-span-4">
            <div className="sticky top-28 space-y-4 rounded-[6px] border border-ivory/[0.08] bg-elevated p-5">
              <div className="border-b border-ivory/[0.08] pb-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-500">
                  Structured Concierge State
                </p>
                <p className="font-serif text-xl text-ivory">Understood Requirements</p>
              </div>

              <dl className="space-y-3 text-xs">
                <div className="flex justify-between border-b border-ivory/[0.06] pb-2">
                  <dt className="text-pearl">Recipient</dt>
                  <dd className="font-medium capitalize text-ivory">
                    {state?.slots.recipient ?? "Not specified yet"}
                  </dd>
                </div>
                <div className="flex justify-between border-b border-ivory/[0.06] pb-2">
                  <dt className="text-pearl">Occasion</dt>
                  <dd className="font-medium capitalize text-ivory">
                    {state?.slots.occasion ?? "Not specified yet"}
                  </dd>
                </div>
                <div className="flex justify-between border-b border-ivory/[0.06] pb-2">
                  <dt className="text-pearl">Target Budget</dt>
                  <dd className="font-mono text-ivory">
                    {state?.slots.budgetSen
                      ? `RM ${(state.slots.budgetSen / 100).toFixed(0)}${
                          state.slots.strictBudget ? " (Strict)" : ""
                        }`
                      : "Flexible"}
                  </dd>
                </div>
                <div className="flex justify-between border-b border-ivory/[0.06] pb-2">
                  <dt className="text-pearl">Active Draft</dt>
                  <dd className="font-mono text-gold-300">
                    {state?.activeDraftId ? state.activeDraftId.slice(0, 16) : "None"}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-pearl">PII Auto-Redacted</dt>
                  <dd className="font-mono text-success">{state?.redactedPiiCount ?? 0} field(s)</dd>
                </div>
              </dl>

              {state?.activeDraftId && (
                <Link
                  href={`/builder?draft=${encodeURIComponent(state.activeDraftId)}`}
                  className="block pt-2"
                >
                  <Button variant="secondary" size="sm" className="w-full">
                    Open Active Draft in Gift Builder
                  </Button>
                </Link>
              )}
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
