"use client";

import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { CTAButton } from "@/components/form/CTAButton";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const EASE_STANDARD = [0.25, 0.1, 0.25, 1] as const;

const typeImages: Record<string, string> = {
  isotherme:
    "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80",
  standard:
    "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80",
  premium:
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
};

interface SolutionTypeClientProps {
  title: string;
  description: string;
  type: string;
}

export function SolutionTypeClient({
  title,
  description,
  type,
}: SolutionTypeClientProps) {
  const image =
    typeImages[type] ||
    "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80";

  return (
    <>
      <Navbar />
      <div className="pt-28">
        <SectionContainer animate={false}>
          <Breadcrumbs
            items={[
              { label: "Solutions", href: "/solutions" },
              { label: title },
            ]}
          />
          <div className="max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ease: EASE_STANDARD }}
              className="font-heading text-4xl font-bold text-anthracite md:text-6xl"
            >
              {title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, ease: EASE_STANDARD }}
              className="mt-[var(--space-3)] text-[18px] leading-[1.6] text-slate"
            >
              {description}
            </motion.p>
          </div>
        </SectionContainer>

        <SectionContainer>
          <div className="grid gap-[var(--space-6)] md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, ease: EASE_STANDARD }}
              className="relative aspect-square overflow-hidden rounded-[var(--radius-lg)]"
            >
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </motion.div>
            <div className="flex flex-col justify-center space-y-[var(--space-3)]">
              <h2 className="font-heading text-3xl font-bold">
                Caractéristiques
              </h2>
              <ul className="space-y-[var(--space-2)] text-slate">
                <li className="flex items-start gap-[var(--space-2)]">
                  <span className="mt-[var(--space-1)] h-2 w-2 shrink-0 rounded-full bg-neon" />
                  Technologie triple couche brevetée — 120 min de maintien
                  thermique
                </li>
                <li className="flex items-start gap-[var(--space-2)]">
                  <span className="mt-[var(--space-1)] h-2 w-2 shrink-0 rounded-full bg-neon" />
                  Personnalisation White Label complète via Capsa Studio
                </li>
                <li className="flex items-start gap-[var(--space-2)]">
                  <span className="mt-[var(--space-1)] h-2 w-2 shrink-0 rounded-full bg-neon" />
                  Matériaux certifiés contact alimentaire (LFGB) — BRC, SGS,
                  FSC
                </li>
                <li className="flex items-start gap-[var(--space-2)]">
                  <span className="mt-[var(--space-1)] h-2 w-2 shrink-0 rounded-full bg-neon" />
                  Anses à soudure ultrasonique — jusqu&apos;à 5kg de charge
                </li>
                <li className="flex items-start gap-[var(--space-2)]">
                  <span className="mt-[var(--space-1)] h-2 w-2 shrink-0 rounded-full bg-neon" />
                  5 900 impressions organiques par unité distribuée
                </li>
              </ul>
              <div className="flex gap-[var(--space-2)] pt-[var(--space-2)]">
                <Link href="/studio">
                  <CTAButton variant="primary" size="lg">
                    Configurer ce modèle
                  </CTAButton>
                </Link>
                <Link href="/contact">
                  <CTAButton variant="outline" size="lg">
                    Demander un devis
                  </CTAButton>
                </Link>
              </div>
            </div>
          </div>
        </SectionContainer>

        {/* Gallery */}
        <SectionContainer>
          <h2 className="mb-[var(--space-4)] font-heading text-3xl font-bold text-anthracite">
            En situation
          </h2>
          <div className="grid grid-cols-2 gap-[var(--space-2)] md:grid-cols-3">
            {[
              "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
              "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80",
              "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80",
            ].map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, ease: EASE_STANDARD }}
                className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)]"
              >
                <Image
                  src={src}
                  alt={`Capsa ${title} en situation ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </motion.div>
            ))}
          </div>
        </SectionContainer>
      </div>
      <Footer />
    </>
  );
}
