"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TrustMarqueeProps {
  items: { name: string; logoUrl?: string }[];
  speed?: number;
  className?: string;
}

export function TrustMarquee({
  items,
  speed = 30,
  className,
}: TrustMarqueeProps) {
  const duplicated = [...items, ...items];

  return (
    <div
      className={cn(
        "relative overflow-hidden border-y border-anthracite/8 bg-ceramic py-[var(--space-4)]",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ceramic to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ceramic to-transparent" />

      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: { duration: speed, repeat: Infinity, ease: "linear" },
        }}
        className="flex w-max items-center gap-[var(--space-8)]"
      >
        {duplicated.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="flex shrink-0 items-center gap-[var(--space-1)]"
          >
            {item.logoUrl ? (
              <img
                src={item.logoUrl}
                alt={item.name}
                className="h-8 w-auto object-contain opacity-40 grayscale transition-all duration-[var(--duration-normal)] hover:opacity-100 hover:grayscale-0"
              />
            ) : (
              <span className="text-[12px] font-bold uppercase tracking-[0.15em] text-anthracite/25">
                {item.name}
              </span>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
