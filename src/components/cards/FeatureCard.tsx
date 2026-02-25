"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  accent?: "sage" | "neon" | "anthracite";
  className?: string;
}

const accentMap = {
  sage: "bg-sage/15 text-sage group-hover:bg-sage",
  neon: "bg-neon/15 text-anthracite group-hover:bg-neon",
  anthracite: "bg-anthracite/10 text-anthracite group-hover:bg-anthracite",
};

export function FeatureCard({
  icon,
  title,
  description,
  href,
  accent = "sage",
  className,
}: FeatureCardProps) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ y: -6, scale: 1.01 }}
        transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }}
        className={cn(
          "group flex h-full flex-col rounded-[var(--radius-lg)] border border-anthracite/5 bg-off-white p-[var(--space-4)] transition-shadow duration-[var(--duration-normal)] hover:shadow-[0_12px_48px_rgba(47,62,70,0.1)]",
          className
        )}
      >
        <div
          className={cn(
            "mb-[var(--space-3)] flex h-14 w-14 items-center justify-center rounded-[var(--radius-md)] transition-colors duration-[var(--duration-fast)] group-hover:text-ceramic",
            accentMap[accent]
          )}
        >
          {icon}
        </div>
        <h3 className="font-heading text-xl font-bold text-anthracite">
          {title}
        </h3>
        <p className="mt-[var(--space-1)] flex-1 text-[14px] leading-relaxed text-slate">
          {description}
        </p>
        <div className="mt-[var(--space-3)] flex items-center gap-2 text-[14px] font-bold text-anthracite transition-colors duration-[var(--duration-fast)] group-hover:text-sage">
          En savoir plus
          <ArrowRight
            size={16}
            className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
          />
        </div>
      </motion.div>
    </Link>
  );
}
