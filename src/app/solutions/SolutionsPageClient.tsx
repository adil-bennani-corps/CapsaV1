"use client";

import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { GridSystem } from "@/components/layout/GridSystem";
import { TechCard } from "@/components/cards/TechCard";
import { ComparisonCard } from "@/components/cards/ComparisonCard";
import { TabSwitcher } from "@/components/interactive/TabSwitcher";
import { CTAButton } from "@/components/form/CTAButton";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Thermometer,
  Shield,
  Recycle,
  Timer,
  Layers,
  Droplets,
} from "lucide-react";
import Link from "next/link";

const EASE_STANDARD = [0.25, 0.1, 0.25, 1] as const;

const techSpecs = [
  {
    icon: <Thermometer size={24} />,
    title: "Maintien Thermique",
    value: "120",
    unit: "minutes",
    description:
      "Le carton échoue en 15 minutes. Notre technologie triple couche brevetée maintient vos Matchas et Cafés à température idéale pendant 2 heures.",
  },
  {
    icon: <Layers size={24} />,
    title: "Triple Couche",
    value: "3",
    unit: "niveaux",
    description:
      "Technologie triple couche brevetée : isolation thermique, barrière réflective et doublure contact alimentaire. Ne laissez plus une faille thermique gâcher votre promesse.",
  },
  {
    icon: <Shield size={24} />,
    title: "Résistance",
    value: "5",
    unit: "kg",
    description:
      "Anses à soudure ultrasonique supportant jusqu'à 5kg de charge. Conçu pour être réutilisé des dizaines de fois sans dégradation.",
  },
  {
    icon: <Recycle size={24} />,
    title: "Éco-conçu",
    value: "2030",
    unit: "ready",
    description:
      "Matériaux éco-conçus et recyclables anticipant les restrictions européennes sur le plastique à usage unique non-circulaire.",
  },
  {
    icon: <Timer size={24} />,
    title: "ROI",
    value: "0,29",
    unit: "€/unité",
    description:
      "Pour 0,29€ de différence avec le carton, vous achetez 5 900 impressions publicitaires. Le sac s'autofinance par la visibilité générée.",
  },
  {
    icon: <Droplets size={24} />,
    title: "Étanchéité",
    value: "IP",
    unit: "X4",
    description:
      "Protection contre les éclaboussures et la condensation. Intérieur toujours sec, produits toujours au niveau de qualité promis.",
  },
];

const comparisonFeatures = [
  { label: "Maintien thermique", capsa: "120 min", competitor: "15 min" },
  { label: "Réutilisable", capsa: true, competitor: false },
  {
    label: "Personnalisation White Label",
    capsa: true,
    competitor: false,
  },
  {
    label: "Impressions marketing",
    capsa: "5 900 / sac",
    competitor: "0",
  },
  { label: "Coût réel (avec ROI)", capsa: "S'autofinance", competitor: "Coût perdu" },
  {
    label: "Conformité EU 2030",
    capsa: true,
    competitor: false,
  },
  {
    label: "Résistance charge",
    capsa: "5 kg (soudure ultrasonique)",
    competitor: "< 1 kg",
  },
  {
    label: "Expérience client premium",
    capsa: true,
    competitor: false,
  },
];

export function SolutionsPageClient() {
  return (
    <>
      <Navbar />

      <div className="pt-28">
        <SectionContainer animate={false}>
          <Breadcrumbs items={[{ label: "Excellence Thermique" }]} />

          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ease: EASE_STANDARD }}
              className="text-[12px] font-bold uppercase tracking-[0.15em] text-sage"
            >
              Ingénierie
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, ease: EASE_STANDARD }}
              className="mt-[var(--space-2)] font-heading text-4xl font-bold text-anthracite md:text-6xl"
            >
              120 minutes de perfection préservée.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, ease: EASE_STANDARD }}
              className="mt-[var(--space-3)] text-[18px] leading-[1.6] text-slate"
            >
              Le carton échoue en 15 minutes. Notre technologie triple couche
              brevetée maintient vos Matchas et Cafés à température idéale
              pendant 2 heures. Ne laissez plus une faille thermique gâcher
              votre promesse de qualité.
            </motion.p>
          </div>
        </SectionContainer>

        {/* Hero visual */}
        <SectionContainer className="py-0">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[var(--radius-lg)]">
            <Image
              src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&q=80"
              alt="Technologie d'isolation thermique premium Capsa"
              width={1200}
              height={500}
              className="h-[300px] w-full object-cover md:h-[420px]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-anthracite/50 to-transparent" />
            <div className="absolute bottom-[var(--space-3)] left-[var(--space-3)] text-ceramic">
              <p className="text-[12px] font-bold uppercase tracking-wider text-neon">
                Technologie Triple Couche
              </p>
              <p className="text-[14px] text-ceramic/70">
                Isolation brevetee — 120 min de maintien thermique
              </p>
            </div>
          </div>
        </SectionContainer>

        <SectionContainer>
          <h2 className="mb-[var(--space-6)] font-heading text-3xl font-bold text-anthracite">
            Spécifications techniques
          </h2>
          <GridSystem cols={3} gap="lg">
            {techSpecs.map((spec) => (
              <TechCard key={spec.title} {...spec} />
            ))}
          </GridSystem>
        </SectionContainer>

        <SectionContainer>
          <TabSwitcher
            tabs={[
              {
                value: "comparison",
                label: "Capsa vs. Carton",
                content: (
                  <div className="mx-auto max-w-3xl">
                    <h2 className="mb-[var(--space-4)] font-heading text-3xl font-bold text-anthracite">
                      Pourquoi payer 0,30€ quand le carton coûte 0,01€ ?
                    </h2>
                    <p className="mb-[var(--space-4)] text-[16px] leading-[1.6] text-slate">
                      Le carton est un coût perdu. Capsa est un investissement
                      média. Pour 0,29€ de différence, vous achetez 5 900
                      impressions publicitaires.
                    </p>
                    <ComparisonCard features={comparisonFeatures} />
                  </div>
                ),
              },
              {
                value: "layers",
                label: "Architecture Triple Couche",
                content: (
                  <div className="mx-auto max-w-3xl">
                    <h2 className="mb-[var(--space-4)] font-heading text-3xl font-bold text-anthracite">
                      Technologie Triple Couche Brevetée
                    </h2>
                    <div className="space-y-[var(--space-2)]">
                      {[
                        {
                          layer: "1. Isolation thermique",
                          desc: "Mousse haute densité assurant le maintien de température pendant 120 minutes — 8x supérieur au carton standard.",
                        },
                        {
                          layer: "2. Barrière réflective",
                          desc: "Film aluminium métallisé réfléchissant 97% du rayonnement infrarouge. La chaleur reste où elle doit être.",
                        },
                        {
                          layer: "3. Doublure contact alimentaire",
                          desc: "Surface intérieure certifiée LFGB, nettoyable et anti-bactérienne. Conçue pour des dizaines de réutilisations.",
                        },
                      ].map((item) => (
                        <motion.div
                          key={item.layer}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ ease: EASE_STANDARD }}
                          className="rounded-[var(--radius-lg)] border border-anthracite/10 bg-off-white p-[var(--space-3)]"
                        >
                          <h3 className="font-heading font-bold text-anthracite">
                            {item.layer}
                          </h3>
                          <p className="mt-[var(--space-1)] text-[14px] text-slate">
                            {item.desc}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </SectionContainer>

        <SectionContainer dark>
          <div className="flex flex-col items-center gap-[var(--space-3)] text-center">
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Convaincu par les chiffres ?
            </h2>
            <p className="max-w-lg text-ceramic/70">
              Calculez le retour sur investissement exact pour votre franchise.
              Le sac s&apos;autofinance par la visibilité générée.
            </p>
            <div className="flex flex-wrap justify-center gap-[var(--space-2)]">
              <Link href="/calculateur">
                <CTAButton variant="secondary" size="lg">
                  Calculer mon ROI
                </CTAButton>
              </Link>
              <Link href="/studio">
                <CTAButton
                  variant="outline"
                  size="lg"
                  className="border-ceramic text-ceramic hover:bg-ceramic hover:text-anthracite"
                >
                  Lancer le Configurateur Capsa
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
