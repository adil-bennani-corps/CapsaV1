"use client";

import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";

interface VolumeStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  className?: string;
}

export function VolumeStepper({
  value,
  onChange,
  min = 100,
  max = 100_000,
  step = 100,
  label = "Volume mensuel",
  className,
}: VolumeStepperProps) {
  const decrement = () => onChange(Math.max(min, value - step));
  const increment = () => onChange(Math.min(max, value + step));

  return (
    <div className={cn("space-y-[var(--space-1)]", className)}>
      {label && (
        <label className="block text-[14px] font-medium text-anthracite">
          {label}
        </label>
      )}
      <div className="flex items-center gap-[var(--space-1)]">
        <button
          type="button"
          onClick={decrement}
          disabled={value <= min}
          className="touch-target flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-anthracite/12 bg-off-white transition-colors duration-[var(--duration-fast)] hover:bg-ceramic-dark disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Diminuer"
        >
          <Minus size={16} />
        </button>
        <div className="flex-1 text-center">
          <span className="font-heading text-2xl font-bold text-anthracite">
            {value.toLocaleString("fr-FR")}
          </span>
          <span className="ml-2 text-[14px] text-slate">unités</span>
        </div>
        <button
          type="button"
          onClick={increment}
          disabled={value >= max}
          className="touch-target flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-anthracite/12 bg-off-white transition-colors duration-[var(--duration-fast)] hover:bg-ceramic-dark disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Augmenter"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
