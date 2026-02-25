"use client";

import { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface CTAButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  asChild?: boolean;
}

const variantStyles = {
  primary:
    "bg-neon text-anthracite hover:shadow-[0_4px_24px_rgba(178,255,89,0.3)] hover:scale-[1.05]",
  secondary:
    "bg-sage text-ceramic hover:bg-sage-dark hover:scale-[1.05]",
  ghost: "text-anthracite hover:bg-anthracite/5",
  outline:
    "border-2 border-anthracite text-anthracite hover:bg-anthracite hover:text-ceramic",
};

const sizeStyles = {
  sm: "px-[var(--space-2)] py-[var(--space-1)] text-[14px] rounded-[var(--radius-sm)]",
  md: "px-[var(--space-3)] py-[var(--space-1)] text-[14px] rounded-[var(--radius-md)]",
  lg: "px-[var(--space-4)] py-[var(--space-2)] text-base rounded-full",
};

export const CTAButton = forwardRef<HTMLButtonElement, CTAButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      asChild = false,
      className,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "touch-target inline-flex items-center justify-center gap-2 font-heading font-bold transition-all duration-[var(--duration-fast)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "active:scale-[0.98]",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {loading && <Loader2 size={16} className="animate-spin" />}
        {children}
      </Comp>
    );
  }
);

CTAButton.displayName = "CTAButton";
