import { cn } from "@/lib/utils";

interface StickySidebarProps {
  children: React.ReactNode;
  sidebar: React.ReactNode;
  sidebarPosition?: "left" | "right";
  className?: string;
}

export function StickySidebar({
  children,
  sidebar,
  sidebarPosition = "right",
  className,
}: StickySidebarProps) {
  const sidebarEl = (
    <aside className="sticky top-[var(--space-10)] h-fit w-full shrink-0 lg:w-80 xl:w-96">
      {sidebar}
    </aside>
  );

  return (
    <div
      className={cn(
        "flex flex-col gap-[var(--space-6)] lg:flex-row lg:items-start",
        className
      )}
    >
      {sidebarPosition === "left" && sidebarEl}
      <div className="min-w-0 flex-1">{children}</div>
      {sidebarPosition === "right" && sidebarEl}
    </div>
  );
}
