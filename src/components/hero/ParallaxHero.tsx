"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ParallaxHeroProps {
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  backgroundImage?: string;
  videoSrc?: string;
  overlay?: boolean;
  className?: string;
}

export function ParallaxHero({
  title,
  subtitle,
  ctaLabel = "Découvrir",
  ctaHref = "#",
  backgroundImage,
  videoSrc,
  overlay = true,
  className,
}: ParallaxHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex min-h-screen items-center justify-center overflow-hidden",
        className
      )}
    >
      <motion.div style={{ y }} className="absolute inset-0">
        {videoSrc ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : backgroundImage ? (
          <div
            className="h-full w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
        ) : (
          <div className="h-full w-full gradient-premium" />
        )}
        {overlay && <div className="absolute inset-0 bg-anthracite/60" />}
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto max-w-5xl px-[var(--space-3)] text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="text-display text-ceramic"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] as const }}
            className="mx-auto mt-[var(--space-3)] max-w-2xl text-[20px] leading-[1.6] text-ceramic/80"
          >
            {subtitle}
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="mt-[var(--space-5)]"
        >
          <a
            href={ctaHref}
            className="inline-block rounded-full bg-neon px-[var(--space-4)] py-[var(--space-2)] font-heading text-base font-bold text-anthracite transition-all duration-[var(--duration-fast)] hover:scale-[1.05] hover:shadow-[0_4px_32px_rgba(178,255,89,0.35)]"
          >
            {ctaLabel}
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[var(--space-4)] left-1/2 z-10 -translate-x-1/2"
      >
        <div className="h-10 w-6 rounded-full border-2 border-ceramic/40 p-1">
          <div className="h-2 w-full rounded-full bg-ceramic/60" />
        </div>
      </motion.div>
    </div>
  );
}
