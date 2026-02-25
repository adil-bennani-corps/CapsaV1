"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";

interface ComparisonFeature {
  label: string;
  capsa: boolean | string;
  competitor: boolean | string;
}

interface ComparisonCardProps {
  features: ComparisonFeature[];
  capsaLabel?: string;
  competitorLabel?: string;
  className?: string;
}

function FeatureValue({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return <span className="text-[14px] font-medium">{value}</span>;
  }
  return value ? (
    <Check size={18} className="text-success" />
  ) : (
    <X size={18} className="text-error" />
  );
}

export function ComparisonCard({
  features,
  capsaLabel = "Capsa",
  competitorLabel = "Jetable Standard",
  className,
}: ComparisonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn(
        "overflow-hidden rounded-[var(--radius-lg)] border border-anthracite/8 bg-off-white",
        className
      )}
    >
      <div className="grid grid-cols-3 gap-0 border-b border-anthracite/10 bg-anthracite p-[var(--space-2)] text-[14px] font-bold text-ceramic">
        <div>Caractéristique</div>
        <div className="text-center text-neon">{capsaLabel}</div>
        <div className="text-center text-ceramic/60">{competitorLabel}</div>
      </div>
      {features.map((feature, i) => (
        <div
          key={feature.label}
          className={cn(
            "grid grid-cols-3 items-center gap-0 p-[var(--space-2)] text-[14px]",
            i % 2 === 0 ? "bg-off-white" : "bg-ceramic"
          )}
        >
          <div className="font-medium text-anthracite">{feature.label}</div>
          <div className="flex justify-center">
            <FeatureValue value={feature.capsa} />
          </div>
          <div className="flex justify-center">
            <FeatureValue value={feature.competitor} />
          </div>
        </div>
      ))}
    </motion.div>
  );
}
