"use client";

import React from "react";
import Link from "next/link";

export default function AppError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#1C0B12] px-6 py-16 text-center text-[#EFE1CE]">
      <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF72]">
        AUREVÉ · The Malaysian Gift Atelier
      </p>
      <h1 className="mb-4 font-serif text-3xl text-[#EFE1CE] sm:text-4xl">
        Something interrupted this page.
      </h1>
      <p className="mb-8 max-w-md text-sm leading-relaxed text-[#D6BFB2]">
        Please refresh or return to the homepage to continue exploring curated gifts, the Gift
        Builder, and Mira.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex h-11 items-center justify-center bg-[#D4AF72] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#1C0B12] transition-colors hover:bg-[#E5C58A]"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center border border-[#EFE1CE]/30 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#EFE1CE] transition-colors hover:border-[#D4AF72] hover:text-[#D4AF72]"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
