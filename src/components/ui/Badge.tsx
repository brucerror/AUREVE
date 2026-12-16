import React from "react";
import { cn } from "@/lib/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "gold" | "forest" | "success" | "warning" | "error" | "neutral";
}

const badgeVariants: Record<NonNullable<BadgeProps["variant"]>, string> = {
  gold: "border-gold-500/30 bg-gold-500/12 text-gold-300",
  forest: "border-forest-light/60 bg-forest/70 text-ivory-soft",
  success: "border-success/35 bg-success/15 text-emerald-300",
  warning: "border-warning/35 bg-warning/15 text-amber-200",
  error: "border-error/35 bg-error/15 text-rose-200",
  neutral: "border-ivory/15 bg-ivory/5 text-pearl",
};

export function Badge({ variant = "neutral", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-sans text-[0.6875rem] font-semibold uppercase leading-[1.1] tracking-[0.08em]",
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
