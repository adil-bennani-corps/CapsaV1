"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

interface CaseStudyCardProps {
  title: string;
  brandName: string;
  brandLogo?: string;
  impressions: number;
  coverImage: string;
  excerpt: string;
  href: string;
  className?: string;
}

export function CaseStudyCard({
  title,
  brandName,
  brandLogo,
  impressions,
  coverImage,
  excerpt,
  href,
  className,
}: CaseStudyCardProps) {
  const formattedImpressions =
    impressions >= 1_000_000
      ? `${(impressions / 1_000_000).toFixed(1)}M`
      : `${(impressions / 1_000).toFixed(0)}K`;

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }}
      className={cn(
        "group overflow-hidden rounded-[var(--radius-lg)] bg-off-white shadow-[0_1px_3px_rgba(47,62,70,0.04)]",
        className
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={coverImage}
          alt={title}
          fill
          className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute right-[var(--space-2)] top-[var(--space-2)] rounded-full bg-anthracite/80 px-3 py-1 text-[12px] font-bold text-neon backdrop-blur-sm">
          {formattedImpressions} impressions
        </div>
      </div>

      <div className="p-[var(--space-3)]">
        <div className="mb-[var(--space-1)] flex items-center gap-[var(--space-1)]">
          {brandLogo && (
            <img src={brandLogo} alt={brandName} className="h-6 w-auto" />
          )}
          <span className="text-[12px] font-bold uppercase tracking-[0.15em] text-slate">
            {brandName}
          </span>
        </div>
        <h3 className="font-heading text-lg font-bold leading-snug text-anthracite">
          {title}
        </h3>
        <p className="mt-[var(--space-1)] text-[14px] leading-relaxed text-slate line-clamp-2">
          {excerpt}
        </p>
        <Link
          href={href}
          className="mt-[var(--space-2)] inline-flex items-center gap-1 text-[14px] font-bold text-anthracite transition-colors duration-[var(--duration-fast)] hover:text-sage"
        >
          Lire l&apos;étude
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </motion.div>
  );
}
