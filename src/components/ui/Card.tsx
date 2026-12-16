import React from "react";
import { cn } from "@/lib/cn";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "surface" | "elevated" | "paper";
  interactive?: boolean;
}

const cardVariants: Record<NonNullable<CardProps["variant"]>, string> = {
  surface:
    "bg-surface text-ivory border border-ivory/[0.08] shadow-[0_8px_24px_rgba(0,0,0,0.35)]",
  elevated:
    "bg-elevated text-ivory border border-ivory/[0.08] shadow-[0_8px_24px_rgba(0,0,0,0.35)]",
  paper:
    "bg-paper text-paper-ink border border-paper-ink/10 shadow-[0_12px_32px_rgba(0,0,0,0.45)]",
};

export function Card({
  variant = "surface",
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[4px] transition-all duration-200",
        cardVariants[variant],
        interactive &&
          "hover:border-gold-500/35 hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pb-3", className)} {...props} />;
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center justify-between p-6 pt-0", className)} {...props} />;
}
