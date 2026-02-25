"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div" | "article";
  dark?: boolean;
  animate?: boolean;
}

const revealVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export function SectionContainer({
  children,
  className,
  id,
  as: Tag = "section",
  dark = false,
  animate = true,
}: SectionContainerProps) {
  const Wrapper = animate ? motion.create(Tag) : Tag;

  const baseProps = {
    id,
    className: cn(
      "relative w-full px-[var(--space-3)] py-[var(--space-8)] md:px-[var(--space-4)] lg:px-[var(--space-5)]",
      dark && "bg-anthracite text-ceramic",
      className
    ),
  };

  if (animate) {
    return (
      <Wrapper
        {...baseProps}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={revealVariants}
      >
        <div className="mx-auto max-w-[1280px]">{children}</div>
      </Wrapper>
    );
  }

  return (
    <Wrapper {...baseProps}>
      <div className="mx-auto max-w-[1280px]">{children}</div>
    </Wrapper>
  );
}
