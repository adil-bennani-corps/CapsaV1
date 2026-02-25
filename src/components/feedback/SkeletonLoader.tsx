import { cn } from "@/lib/utils";

interface SkeletonLoaderProps {
  variant?: "text" | "card" | "image" | "circle";
  className?: string;
  lines?: number;
}

export function SkeletonLoader({
  variant = "text",
  className,
  lines = 3,
}: SkeletonLoaderProps) {
  const baseClass = "animate-pulse rounded-[var(--radius-sm)] bg-anthracite/8";

  if (variant === "card") {
    return (
      <div
        className={cn(
          "space-y-[var(--space-2)] rounded-[var(--radius-lg)] border border-anthracite/5 p-[var(--space-3)]",
          className
        )}
      >
        <div className={cn(baseClass, "h-40 w-full rounded-[var(--radius-md)]")} />
        <div className={cn(baseClass, "h-4 w-3/4")} />
        <div className={cn(baseClass, "h-3 w-full")} />
        <div className={cn(baseClass, "h-3 w-2/3")} />
      </div>
    );
  }

  if (variant === "image") {
    return (
      <div
        className={cn(
          baseClass,
          "aspect-video w-full rounded-[var(--radius-lg)]",
          className
        )}
      />
    );
  }

  if (variant === "circle") {
    return <div className={cn(baseClass, "h-12 w-12 rounded-full", className)} />;
  }

  return (
    <div className={cn("space-y-[var(--space-1)]", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={cn(baseClass, "h-3", i === lines - 1 ? "w-2/3" : "w-full")}
        />
      ))}
    </div>
  );
}
