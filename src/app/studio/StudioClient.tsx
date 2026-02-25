"use client";

import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { DesignConfigurator } from "@/components/interactive/DesignConfigurator";
import { CTAButton } from "@/components/form/CTAButton";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const EASE_STANDARD = [0.25, 0.1, 0.25, 1] as const;

export function StudioClient() {
  return (
    <>
      <Navbar />

      <div className="pt-28">
        <SectionContainer animate={false}>
          <Breadcrumbs items={[{ label: "Capsa Studio" }]} />

          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ease: EASE_STANDARD }}
              className="text-[12px] font-bold uppercase tracking-[0.15em] text-sage"
            >
              Capsa Studio — Configurateur White Label
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, ease: EASE_STANDARD }}
              className="mt-[var(--space-2)] font-heading text-4xl font-bold text-anthracite md:text-6xl"
            >
              Le sac devient le prolongement de votre marque.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, ease: EASE_STANDARD }}
              className="mt-[var(--space-3)] text-[18px] leading-[1.6] text-slate"
            >
              Personnalisation White Label totale. Couleurs, matériaux, finitions
              et logo — configurez un packaging qui n&apos;est pas un emballage,
              mais un accessoire de mode viral.
            </motion.p>
          </div>
        </SectionContainer>

        {/* Inspiration gallery */}
        <SectionContainer className="py-0">
          <div className="mx-auto grid max-w-5xl grid-cols-3 gap-[var(--space-1)]">
            {[
              "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80",
              "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
              "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80",
            ].map((src, i) => (
              <div
                key={src}
                className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-md)]"
              >
                <Image
                  src={src}
                  alt={`Inspiration packaging design ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="33vw"
                />
              </div>
            ))}
          </div>
        </SectionContainer>

        <SectionContainer>
          <div className="mx-auto max-w-3xl">
            <DesignConfigurator />

            <div className="mt-[var(--space-6)] flex flex-wrap gap-[var(--space-2)]">
              <Link href="/contact">
                <CTAButton variant="primary" size="lg">
                  Demander un devis pour ce design
                </CTAButton>
              </Link>
              <Link href="/calculateur">
                <CTAButton variant="ghost" size="lg">
                  Calculer mon ROI
                </CTAButton>
              </Link>
            </div>
          </div>
        </SectionContainer>
      </div>

      <Footer />
    </>
  );
}
