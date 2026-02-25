"use client";

import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { CTAButton } from "@/components/form/CTAButton";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Factory,
  Ship,
  Building2,
  Truck,
  Store,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

const supplyChainSteps = [
  {
    icon: <Factory size={24} />,
    title: "Production",
    location: "Asie — Puissance industrielle",
    description:
      "Fabrication dans notre usine partenaire certifiée BRC & SGS. Technologie triple couche et soudure ultrasonique.",
    duration: "7-10 jours",
  },
  {
    icon: <CheckCircle2 size={24} />,
    title: "Contrôle Qualité",
    location: "Sur site — SGS Verified",
    description:
      "Inspection AQL niveau II, tests thermiques 120min et tests de résistance mécanique 5kg avant expédition.",
    duration: "2-3 jours",
  },
  {
    icon: <Ship size={24} />,
    title: "Transport Maritime",
    location: "Asie → Anvers",
    description:
      "Conteneurs sécurisés avec suivi GPS temps réel. L'importation prend 15 à 30 jours.",
    duration: "15-30 jours",
  },
  {
    icon: <Building2 size={24} />,
    title: "Stock Tampon Bruxelles",
    location: "Bruxelles, Belgique — Dispatching Centralisé",
    description:
      "Vos volumes personnalisés stockés dans notre entrepôt centralisé. Commandez par petites quantités selon vos besoins réels, optimisant votre trésorerie.",
    duration: "Stock permanent",
  },
  {
    icon: <Truck size={24} />,
    title: "Livraison Express",
    location: "Europe — Réactivité garantie",
    description:
      "Grâce au stockage tampon, livraison de vos réassorts en 24h/48h vers tous vos points de vente.",
    duration: "24-48h",
  },
  {
    icon: <Store size={24} />,
    title: "Réception Boutique",
    location: "Votre franchise",
    description:
      "Livraison directe avec documentation complète. Matériaux certifiés FSC, conformes aux normes 2030.",
    duration: "Jour J",
  },
];

export function LogistiqueClient() {
  return (
    <>
      <Navbar />

      <div className="pt-28">
        <SectionContainer animate={false}>
          <Breadcrumbs
            items={[
              { label: "Opérations", href: "/operations/logistique" },
              { label: "Logistique" },
            ]}
          />

          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[12px] font-bold uppercase tracking-[0.15em] text-sage"
            >
              Supply Chain
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-[var(--space-2)] font-heading text-4xl font-bold text-anthracite md:text-6xl"
            >
              Prêt pour 2030, livré en 24h.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-[var(--space-3)] text-[18px] leading-[1.6] text-slate"
            >
              Alliez la puissance de production asiatique à la réactivité
              européenne. Nos stocks tampons à Bruxelles garantissent une
              livraison express, tandis que nos matériaux certifiés vous placent
              déjà en conformité avec les normes environnementales 2030.
            </motion.p>
          </div>
        </SectionContainer>

        {/* Hero visual — warehouse/logistics */}
        <SectionContainer className="py-0">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[var(--radius-lg)]">
            <Image
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80"
              alt="Entrepôt logistique Capsa — dispatching centralisé Bruxelles"
              width={1200}
              height={500}
              className="h-[260px] w-full object-cover md:h-[380px]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-anthracite/50 to-transparent" />
            <div className="absolute bottom-[var(--space-3)] left-[var(--space-3)] text-ceramic">
              <p className="font-heading text-xl font-bold md:text-2xl">
                Dispatching Centralisé Bruxelles
              </p>
              <p className="text-[14px] text-ceramic/70">
                Livraison réassorts 24h/48h — Stock tampon permanent
              </p>
            </div>
          </div>
        </SectionContainer>

        {/* Key metrics bar */}
        <SectionContainer className="border-b border-anthracite/5">
          <div className="flex flex-col items-center gap-[var(--space-4)] md:flex-row md:justify-center md:gap-[var(--space-8)]">
            {[
              { value: "24h", label: "Livraison réassorts" },
              { value: "Bruxelles", label: "Dispatching centralisé" },
              { value: "BRC & FSC", label: "Certifications" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <span className="font-heading text-3xl font-bold text-anthracite md:text-4xl">
                  {stat.value}
                </span>
                <p className="mt-1 text-[14px] font-medium text-slate">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </SectionContainer>

        <SectionContainer>
          <h2 className="mb-[var(--space-4)] font-heading text-3xl font-bold text-anthracite">
            Parcours de votre commande
          </h2>

          <div className="relative">
            <div className="absolute left-8 top-0 hidden h-full w-0.5 bg-gradient-to-b from-sage via-sage to-anthracite/20 md:block" />

            <div className="space-y-[var(--space-6)]">
              {supplyChainSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.4,
                    ease: [0.25, 0.1, 0.25, 1] as const,
                  }}
                  className="relative flex gap-[var(--space-4)]"
                >
                  <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-anthracite text-neon shadow-lg">
                    {step.icon}
                  </div>
                  <div className="flex-1 rounded-[var(--radius-lg)] border border-anthracite/10 bg-off-white p-[var(--space-3)]">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-heading text-lg font-bold text-anthracite">
                          {step.title}
                        </h3>
                        <p className="text-[14px] font-medium text-sage">
                          {step.location}
                        </p>
                      </div>
                      <span className="rounded-full bg-anthracite/5 px-3 py-1 text-[12px] font-semibold text-anthracite">
                        {step.duration}
                      </span>
                    </div>
                    <p className="mt-[var(--space-1)] text-[14px] leading-relaxed text-slate">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </SectionContainer>

        <SectionContainer dark>
          <div className="flex flex-col items-center gap-[var(--space-3)] text-center">
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Comment fonctionne le stock tampon ?
            </h2>
            <p className="max-w-lg text-ceramic/70">
              Nous stockons vos volumes personnalisés dans notre entrepôt
              centralisé à Bruxelles. Vous commandez par petites quantités selon
              vos besoins réels, optimisant votre trésorerie.
            </p>
            <div className="flex flex-wrap justify-center gap-[var(--space-2)]">
              <Link href="/contact">
                <CTAButton variant="secondary" size="lg">
                  Demander un devis logistique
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
