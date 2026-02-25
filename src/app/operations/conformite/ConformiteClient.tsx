"use client";

import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { GridSystem } from "@/components/layout/GridSystem";
import { TechCard } from "@/components/cards/TechCard";
import { CTAButton } from "@/components/form/CTAButton";
import { motion } from "framer-motion";
import Image from "next/image";
import { Leaf, Recycle, TreePine, Droplets, Award, Globe } from "lucide-react";
import Link from "next/link";

const ecoMetrics = [
  {
    icon: <Recycle size={24} />,
    title: "Éco-conçu",
    value: "100",
    unit: "%",
    description:
      "Matériaux éco-conçus et recyclables anticipant les restrictions européennes sur le plastique à usage unique non-circulaire.",
  },
  {
    icon: <TreePine size={24} />,
    title: "Carbone",
    value: "-85",
    unit: "%",
    description:
      "Réduction de l'empreinte carbone vs. jetable sur la durée de vie. Un sac Capsa remplace des dizaines de sacs carton.",
  },
  {
    icon: <Droplets size={24} />,
    title: "Eau",
    value: "-72",
    unit: "%",
    description:
      "Économie en consommation d'eau sur le cycle de vie complet comparé aux alternatives jetables.",
  },
  {
    icon: <Leaf size={24} />,
    title: "Réutilisable",
    value: "∞",
    unit: "cycles",
    description:
      "Conçu pour être réutilisé des dizaines de fois. Anses à soudure ultrasonique supportant jusqu'à 5kg de charge.",
  },
  {
    icon: <Award size={24} />,
    title: "Certifications",
    value: "BRC",
    unit: "SGS FSC",
    description:
      "Triple certification : BRC (sécurité alimentaire), SGS (tests indépendants), FSC (approvisionnement durable).",
  },
  {
    icon: <Globe size={24} />,
    title: "Directive EU",
    value: "2030",
    unit: "ready",
    description:
      "Conforme aux futures normes européennes sur les emballages. Vous êtes déjà en avance sur la réglementation.",
  },
];

const timeline = [
  {
    year: "2024",
    milestone:
      "Audit carbone complet et certification BRC, SGS, FSC obtenue.",
  },
  {
    year: "2025",
    milestone:
      "Passage à 100% d'énergie renouvelable pour la production.",
  },
  {
    year: "2026",
    milestone:
      "Lancement du programme de reprise et reconditionnement des sacs.",
  },
  {
    year: "2027",
    milestone: "Objectif 95% de recyclabilité atteint sur toute la gamme.",
  },
  {
    year: "2028",
    milestone:
      "Neutralité carbone sur l'ensemble du cycle de vie produit.",
  },
  {
    year: "2030",
    milestone:
      "Conformité totale directive PPWR + Certification B Corp.",
  },
];

export function ConformiteClient() {
  return (
    <>
      <Navbar />

      <div className="pt-28">
        <SectionContainer animate={false}>
          <Breadcrumbs
            items={[
              { label: "Opérations", href: "/operations/logistique" },
              { label: "Conformité 2030" },
            ]}
          />

          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[12px] font-bold uppercase tracking-[0.15em] text-sage"
            >
              Éco-conception
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-[var(--space-2)] font-heading text-4xl font-bold text-anthracite md:text-6xl"
            >
              Prêt pour 2030, dès aujourd&apos;hui.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-[var(--space-3)] text-[18px] leading-[1.6] text-slate"
            >
              Nous utilisons des matériaux éco-conçus et recyclables, anticipant
              les restrictions européennes sur le plastique à usage unique
              non-circulaire. Anticiper la réglementation n&apos;est pas une
              contrainte — c&apos;est un avantage compétitif.
            </motion.p>
          </div>
        </SectionContainer>

        {/* Hero visual — eco/sustainability */}
        <SectionContainer className="py-0">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[var(--radius-lg)]">
            <Image
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&q=80"
              alt="Matériaux éco-conçus Capsa — conformité environnementale 2030"
              width={1200}
              height={500}
              className="h-[260px] w-full object-cover md:h-[380px]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-anthracite/50 to-transparent" />
            <div className="absolute bottom-[var(--space-3)] left-[var(--space-3)] text-ceramic">
              <p className="font-heading text-xl font-bold md:text-2xl">
                Éco-conception certifiée
              </p>
              <p className="text-[14px] text-ceramic/70">
                BRC · SGS · FSC — Prêt pour 2030
              </p>
            </div>
          </div>
        </SectionContainer>

        <SectionContainer>
          <h2 className="mb-[var(--space-6)] font-heading text-3xl font-bold text-anthracite">
            Nos engagements mesurables
          </h2>
          <GridSystem cols={3} gap="lg">
            {ecoMetrics.map((metric) => (
              <TechCard key={metric.title} {...metric} />
            ))}
          </GridSystem>
        </SectionContainer>

        <SectionContainer>
          <h2 className="mb-[var(--space-6)] font-heading text-3xl font-bold text-anthracite">
            Feuille de route 2030
          </h2>
          <div className="mx-auto max-w-2xl space-y-[var(--space-3)]">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.08,
                  ease: [0.25, 0.1, 0.25, 1] as const,
                }}
                className="flex items-start gap-[var(--space-3)]"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-sage/10 text-[14px] font-bold text-sage">
                  {item.year}
                </div>
                <div className="flex-1 rounded-[var(--radius-md)] border border-anthracite/10 bg-off-white p-[var(--space-2)]">
                  <p className="text-[14px] leading-relaxed text-anthracite">
                    {item.milestone}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </SectionContainer>

        <SectionContainer dark>
          <div className="flex flex-col items-center gap-[var(--space-3)] text-center">
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Votre franchise, prête pour 2030.
            </h2>
            <p className="max-w-lg text-ceramic/70">
              Adoptez dès maintenant un packaging conforme aux futures
              réglementations et positionnez votre marque en leader.
            </p>
            <div className="flex flex-wrap justify-center gap-[var(--space-2)]">
              <Link href="/contact">
                <CTAButton variant="secondary" size="lg">
                  Discuter de votre transition
                </CTAButton>
              </Link>
              <Link href="/calculateur">
                <CTAButton
                  variant="outline"
                  size="lg"
                  className="border-ceramic text-ceramic hover:bg-ceramic hover:text-anthracite"
                >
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
