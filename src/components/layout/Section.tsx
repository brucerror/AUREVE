import React from "react";
import { cn } from "@/lib/cn";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  surface?: "canvas" | "elevated";
  spacing?: "sm" | "md" | "lg";
}

const surfaceClasses: Record<NonNullable<SectionProps["surface"]>, string> = {
  canvas: "bg-canvas",
  elevated: "bg-elevated",
};

const spacingClasses: Record<NonNullable<SectionProps["spacing"]>, string> = {
  sm: "py-10 sm:py-14",
  md: "py-12 sm:py-16 lg:py-20",
  lg: "py-14 sm:py-20 lg:py-28",
};

export function Section({
  surface = "canvas",
  spacing = "md",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(surfaceClasses[surface], spacingClasses[spacing], className)}
      {...props}
    >
      {children}
    </section>
  );
}
