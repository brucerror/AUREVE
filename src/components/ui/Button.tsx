import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "destructive" | "demo";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-gold-500 text-canvas hover:bg-gold-300 hover:-translate-y-px active:bg-gold-700 disabled:bg-gold-500/30 disabled:text-mist",
  secondary:
    "border border-ivory/25 bg-transparent text-ivory hover:border-gold-500 hover:text-gold-500 hover:bg-gold-500/5 active:bg-gold-500/10 disabled:border-ivory/10 disabled:text-mist",
  ghost:
    "bg-transparent text-ivory hover:bg-ivory/5 active:bg-ivory/10 disabled:text-mist",
  destructive:
    "border border-error/45 bg-transparent text-error hover:bg-error/15 active:bg-error/25 disabled:opacity-45",
  demo:
    "border border-gold-500/30 bg-gold-500/10 text-gold-100 hover:border-gold-500 hover:bg-gold-500/15",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 px-4 text-[0.75rem]",
  md: "h-11 px-6 text-[0.8125rem]",
  lg: "h-[52px] px-8 text-[0.8125rem]",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-[2px] font-sans font-semibold uppercase tracking-[0.12em] transition-all duration-200 ease-out disabled:pointer-events-none",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span className="inline-flex items-center gap-2">{children}</span>
        {variant === "demo" && (
          <span className="rounded-full bg-gold-500/20 px-2 py-0.5 text-[10px] tracking-[0.08em] text-gold-300">
            DEMO
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
