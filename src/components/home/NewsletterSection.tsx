"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { BodyText, Button, Eyebrow, Heading } from "@/components/ui";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      setSubmitted(false);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <Section surface="elevated" spacing="md" className="border-t border-ivory/[0.06]">
      <Container size="default">
        <div className="grid items-center gap-6 rounded-[6px] border border-gold-500/20 bg-surface p-5 sm:gap-8 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="space-y-3 lg:col-span-6">
            <Eyebrow>07 · The Atelier Journal</Eyebrow>
            <Heading as="h2" className="text-3xl sm:text-4xl">
              Seasonal drops &amp; festive pre-orders.
            </Heading>
            <BodyText size="sm" muted>
              Receive quiet invitations ahead of Hari Raya, Chinese New Year, Deepavali, and limited
              small-batch releases.
            </BodyText>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div className="flex items-start gap-3 rounded-[4px] border border-success/35 bg-success/10 p-4 text-sm text-ivory">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                <div>
                  <p className="font-semibold">You&apos;re on the preview list.</p>
                  <p className="mt-1 text-xs text-pearl">
                    Prototype demonstration mode—no external marketing email was sent.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-2">
                <label
                  htmlFor="newsletter-email"
                  className="block font-sans text-xs font-semibold uppercase tracking-[0.1em] text-ivory-muted"
                >
                  Email Address
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="aina@example.my"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "newsletter-error" : undefined}
                    className="h-12 flex-1 rounded-[2px] border border-ivory/15 bg-canvas px-4 text-sm text-ivory placeholder:text-mist focus:border-gold-500 focus:outline-none"
                  />
                  <Button type="submit" variant="primary" size="lg" className="h-12 w-full shrink-0 sm:w-auto">
                    Join Atelier
                  </Button>
                </div>
                {error && (
                  <p id="newsletter-error" className="text-xs text-error">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
