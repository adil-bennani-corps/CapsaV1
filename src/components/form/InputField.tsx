"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, hint, className, id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className={cn("space-y-[6px]", className)}>
        <label
          htmlFor={inputId}
          className="block text-[14px] font-medium text-anthracite"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full rounded-[var(--radius-md)] border bg-off-white px-[var(--space-2)] py-[var(--space-1)] text-[16px] text-anthracite outline-none transition-all duration-[var(--duration-fast)] placeholder:text-slate/50",
            "focus:border-neon focus:ring-2 focus:ring-neon/20",
            error
              ? "border-error focus:border-error focus:ring-error/20"
              : "border-anthracite/12"
          )}
          {...props}
        />
        {error && <p className="text-[12px] text-error">{error}</p>}
        {hint && !error && <p className="text-[12px] text-slate">{hint}</p>}
      </div>
    );
  }
);

InputField.displayName = "InputField";
