import { cn } from "@/lib/utils";

interface GridSystemProps {
  children: React.ReactNode;
  cols?: 1 | 2 | 3 | 4;
  gap?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const gapMap = {
  sm: "gap-[var(--space-2)]",
  md: "gap-[var(--space-3)]",
  lg: "gap-[var(--space-4)]",
  xl: "gap-[var(--space-6)]",
};

const colMap = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
};

export function GridSystem({
  children,
  cols = 3,
  gap = "lg",
  className,
}: GridSystemProps) {
  return (
    <div className={cn("grid", colMap[cols], gapMap[gap], className)}>
      {children}
    </div>
  );
}
