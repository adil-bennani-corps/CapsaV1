"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TechCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  unit?: string;
  description: string;
  className?: string;
}

export function TechCard({
  icon,
  title,
  value,
  unit,
  description,
  className,
}: TechCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }}
      className={cn(
        "group rounded-[var(--radius-lg)] border border-anthracite/8 bg-off-white p-[var(--space-4)] transition-shadow duration-[var(--duration-normal)] hover:shadow-[0_8px_40px_rgba(47,62,70,0.08)]",
        className
      )}
    >
      <div className="mb-[var(--space-2)] flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-sage/15 text-sage transition-colors duration-[var(--duration-fast)] group-hover:bg-sage group-hover:text-ceramic">
        {icon}
      </div>
      <h3 className="text-[12px] font-bold uppercase tracking-[0.15em] text-slate">
        {title}
      </h3>
      <div className="mt-[var(--space-1)] flex items-baseline gap-1">
        <span className="font-heading text-4xl font-bold text-anthracite">
          {value}
        </span>
        {unit && <span className="text-lg text-slate">{unit}</span>}
      </div>
      <p className="mt-[var(--space-1)] text-[14px] leading-relaxed text-slate">
        {description}
      </p>
    </motion.div>
  );
}
