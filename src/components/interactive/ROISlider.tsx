"use client";

import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

interface ROISliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  unit?: string;
  formatValue?: (value: number) => string;
  className?: string;
}

export function ROISlider({
  label,
  value,
  onChange,
  min,
  max,
  step,
  unit = "",
  formatValue,
  className,
}: ROISliderProps) {
  const displayValue = formatValue
    ? formatValue(value)
    : `${value.toLocaleString("fr-FR")}${unit}`;

  return (
    <div className={cn("space-y-[var(--space-1)]", className)}>
      <div className="flex items-center justify-between">
        <label className="text-[14px] font-medium text-ceramic/80">{label}</label>
        <span className="font-heading text-lg font-bold text-neon">
          {displayValue}
        </span>
      </div>
      <SliderPrimitive.Root
        value={[value]}
        onValueChange={([v]) => onChange(v)}
        min={min}
        max={max}
        step={step}
        className="relative flex w-full touch-none select-none items-center"
      >
        <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-ceramic/20">
          <SliderPrimitive.Range className="absolute h-full bg-neon" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-neon bg-ceramic shadow-lg ring-offset-anthracite transition-transform duration-[var(--duration-fast)] hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon" />
      </SliderPrimitive.Root>
      <div className="flex justify-between text-[12px] text-ceramic/40">
        <span>
          {min.toLocaleString("fr-FR")}
          {unit}
        </span>
        <span>
          {max.toLocaleString("fr-FR")}
          {unit}
        </span>
      </div>
    </div>
  );
}
