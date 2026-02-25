"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TeamCardProps {
  name: string;
  role: string;
  imageUrl: string;
  linkedIn?: string;
  className?: string;
}

export function TeamCard({
  name,
  role,
  imageUrl,
  linkedIn,
  className,
}: TeamCardProps) {
  const Wrapper = linkedIn ? "a" : "div";
  const wrapperProps = linkedIn
    ? { href: linkedIn, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }}
      className={cn("group", className)}
    >
      <Wrapper {...wrapperProps} className="block">
        <div className="aspect-[3/4] overflow-hidden rounded-[var(--radius-lg)] bg-ceramic-dark">
          <img
            src={imageUrl}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-[var(--duration-normal)] group-hover:scale-105"
          />
        </div>
        <div className="mt-[var(--space-2)]">
          <h3 className="font-heading text-base font-bold text-anthracite">
            {name}
          </h3>
          <p className="text-[14px] text-slate">{role}</p>
        </div>
      </Wrapper>
    </motion.div>
  );
}
