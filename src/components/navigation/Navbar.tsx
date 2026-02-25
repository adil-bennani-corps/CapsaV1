"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { MobileOverlay } from "./MobileOverlay";

const navLinks = [
  { href: "/solutions", label: "Solutions" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/impact-marketing", label: "Impact" },
  { href: "/calculateur", label: "Calculateur ROI" },
  { href: "/studio", label: "Studio" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
        className={cn(
          "fixed top-0 z-50 w-full transition-all",
          "duration-[var(--duration-normal)]",
          scrolled
            ? "glass-light shadow-[0_1px_3px_rgba(47,62,70,0.08)]"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-[var(--space-3)] py-[var(--space-2)] md:px-[var(--space-4)]">
          <Link href="/">
            <Image
              src="/images/logocapsanegatif.png"
              alt="Capsa — Accueil"
              width={200}
              height={56}
              className="h-14 w-auto object-contain"
              priority
            />
          </Link>

          <ul className="hidden items-center gap-[var(--space-4)] lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-charcoal transition-colors duration-[var(--duration-fast)] hover:text-sage"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="rounded-full bg-neon px-6 py-2.5 text-sm font-bold text-anthracite transition-all duration-[var(--duration-fast)] hover:scale-[1.05] hover:shadow-[0_4px_24px_rgba(178,255,89,0.3)]"
            >
              Demander un devis
            </Link>
          </div>

          <button
            className="touch-target relative z-50 flex items-center justify-center lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <MobileOverlay
            links={navLinks}
            onClose={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
