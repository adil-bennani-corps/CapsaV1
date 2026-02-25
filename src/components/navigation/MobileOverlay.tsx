"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface MobileOverlayProps {
  links: { href: string; label: string }[];
  onClose: () => void;
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const listVariants = {
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  hidden: {},
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export function MobileOverlay({ links, onClose }: MobileOverlayProps) {
  return (
    <motion.div
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-anthracite"
    >
      <motion.ul
        variants={listVariants}
        initial="hidden"
        animate="visible"
        className="space-y-[var(--space-4)] text-center"
      >
        {links.map((link) => (
          <motion.li key={link.href} variants={itemVariants}>
            <Link
              href={link.href}
              onClick={onClose}
              className="font-heading text-3xl font-bold text-ceramic transition-colors hover:text-neon"
            >
              {link.label}
            </Link>
          </motion.li>
        ))}
        <motion.li variants={itemVariants}>
          <Link
            href="/contact"
            onClick={onClose}
            className="mt-4 inline-block rounded-full bg-neon px-8 py-3 text-lg font-bold text-anthracite"
          >
            Demander un devis
          </Link>
        </motion.li>
      </motion.ul>
    </motion.div>
  );
}
