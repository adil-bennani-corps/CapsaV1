import { cn } from "@/lib/utils";

interface SpacerProps {
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  className?: string;
}

const sizeMap = {
  sm: "h-[var(--space-2)]",
  md: "h-[var(--space-4)]",
  lg: "h-[var(--space-6)]",
  xl: "h-[var(--space-8)]",
  "2xl": "h-[var(--space-16)]",
};

export function Spacer({ size = "md", className }: SpacerProps) {
  return <div className={cn(sizeMap[size], className)} aria-hidden="true" />;
}
