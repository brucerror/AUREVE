import React from "react";
import { cn } from "@/lib/cn";
import { formatMYR } from "@/lib/currency";

interface BaseTextProps {
  children: React.ReactNode;
  className?: string;
}

export function DisplayHeading({ children, className }: BaseTextProps) {
  return (
    <h1
      className={cn(
        "font-serif text-[clamp(2.2rem,5.5vw,5.25rem)] font-normal leading-[1.04] tracking-[-0.02em] text-ivory text-balance",
        className
      )}
    >
      {children}
    </h1>
  );
}

interface HeadingProps extends BaseTextProps {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

const headingVariants: Record<NonNullable<HeadingProps["as"]>, string> = {
  h1: "font-serif text-[clamp(2.125rem,4.5vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.015em] text-ivory text-balance",
  h2: "font-serif text-[clamp(1.7rem,3.2vw,2.75rem)] font-medium leading-[1.14] tracking-[-0.01em] text-ivory text-balance",
  h3: "font-serif text-[clamp(1.375rem,2.2vw,1.875rem)] font-medium leading-[1.2] tracking-[-0.005em] text-ivory text-balance",
  h4: "font-sans text-[1.125rem] font-semibold leading-[1.35] text-ivory",
  h5: "font-sans text-[1rem] font-semibold leading-[1.4] tracking-[0.01em] text-ivory",
  h6: "font-sans text-[0.875rem] font-semibold leading-[1.4] tracking-[0.02em] text-ivory",
};

export function Heading({ as = "h2", children, className }: HeadingProps) {
  const Component = as;
  return <Component className={cn(headingVariants[as], className)}>{children}</Component>;
}

export function Eyebrow({ children, className }: BaseTextProps) {
  return (
    <span
      className={cn(
        "inline-block font-sans text-[0.75rem] font-semibold uppercase leading-[1.2] tracking-[0.14em] text-gold-500",
        className
      )}
    >
      {children}
    </span>
  );
}

interface BodyTextProps extends BaseTextProps {
  size?: "lead" | "lg" | "md" | "sm";
  muted?: boolean;
}

const bodySizes: Record<NonNullable<BodyTextProps["size"]>, string> = {
  lead: "text-[1.125rem] leading-[1.6]",
  lg: "text-[1rem] leading-[1.6]",
  md: "text-[0.9375rem] leading-[1.6]",
  sm: "text-[0.8125rem] leading-[1.5] tracking-[0.01em]",
};

export function BodyText({ size = "md", muted = false, children, className }: BodyTextProps) {
  return (
    <p
      className={cn(
        "font-sans font-normal",
        bodySizes[size],
        muted ? "text-pearl" : "text-ivory-soft",
        className
      )}
    >
      {children}
    </p>
  );
}

interface PriceTextProps {
  sen: number;
  className?: string;
}

export function PriceText({ sen, className }: PriceTextProps) {
  return (
    <span
      className={cn(
        "font-sans text-[1.125rem] font-semibold leading-[1.2] text-gold-500 tabular-nums",
        className
      )}
    >
      {formatMYR(sen)}
    </span>
  );
}
