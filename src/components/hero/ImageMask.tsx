"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ImageMaskProps {
  src: string;
  alt: string;
  shape?: "circle" | "blob" | "rounded";
  className?: string;
}

const shapeClasses = {
  circle: "rounded-full",
  blob: "[clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]",
  rounded: "rounded-[var(--radius-xl)]",
};

export function ImageMask({
  src,
  alt,
  shape = "rounded",
  className,
}: ImageMaskProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}
      className={cn("overflow-hidden", shapeClasses[shape], className)}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-[var(--duration-slow)] hover:scale-105"
      />
    </motion.div>
  );
}
