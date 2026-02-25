"use client";

import { ParallaxHero } from "@/components/hero/ParallaxHero";
import { TrustMarquee } from "@/components/hero/TrustMarquee";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { GridSystem } from "@/components/layout/GridSystem";
import { FeatureCard } from "@/components/cards/FeatureCard";
import { CTAButton } from "@/components/form/CTAButton";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { Camera, Thermometer, Truck } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const trustPartners = [
  { name: "Aura Matcha" },
  { name: "Green Juice Co." },
  { name: "Urban Coffee" },
  { name: "Zen Wellness" },
  { name: "Pure Bowl" },
  { name: "Bloom Tea" },
  { name: "Daily Detox" },
  { name: "Nourish Bar" },
];

const certifications = [
  { name: "BRC Certified" },
  { name: "SGS Verified" },
  { name: "FSC Approved" },
];

const features = [
  {
    icon: <Camera size={28} />,
    title: "Votre marque devient un trophée social.",
    description:
      "Un sac Capsa n'est pas un déchet, c'est un contenu. Avec un design \"Wellness-Aesthetic\", générez jusqu'à 5 900 impressions visuelles organiques par unité distribuée. Transformez le trajet de vos clients en campagne média gratuite.",
    href: "/impact-marketing",
    accent: "neon" as const,
  },
  {
    icon: <Thermometer size={28} />,
    title: "120 minutes de perfection préservée.",
    description:
      "Le carton échoue en 15 minutes. Notre technologie triple couche brevetée maintient vos Matchas et Cafés à température idéale pendant 2 heures. Ne laissez plus une faille thermique gâcher votre promesse de qualité.",
    href: "/solutions",
    accent: "sage" as const,
  },
  {
    icon: <Truck size={28} />,
    title: "Prêt pour 2030, livré en 24h.",
    description:
      "Alliez la puissance de production asiatique à la réactivité européenne. Nos stocks tampons à Bruxelles garantissent une livraison express, tandis que nos matériaux certifiés vous placent déjà en conformité avec les normes 2030.",
    href: "/operations/logistique",
    accent: "anthracite" as const,
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      <ParallaxHero
        title="Dominez la rue. Magnifiez votre marque."
        subtitle="Sécurisez votre excellence thermique et transformez chaque client en ambassadeur grâce au premier packaging de luxe conçu comme un accessoire de mode viral."
        ctaLabel="Lancer le Configurateur Capsa"
        ctaHref="/studio"
        backgroundImage="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920&q=80"
      />

      <TrustMarquee items={[...trustPartners, ...certifications]} />

      {/* Social Proof Bar */}
      <SectionContainer className="border-b border-anthracite/5">
        <div className="flex flex-col items-center gap-[var(--space-4)] md:flex-row md:justify-center md:gap-[var(--space-8)]">
          {[
            { value: "+5 900", label: "Impressions par sac" },
            { value: "+35%", label: "Taux de réachat perçu" },
            { value: "2H", label: "Maintien thermique garanti" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <span className="font-heading text-4xl font-bold text-anthracite md:text-5xl">
                {stat.value}
              </span>
              <p className="mt-1 text-[14px] font-medium text-slate">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionContainer>

      {/* Feature Pillars */}
      <SectionContainer>
        <div className="mb-[var(--space-8)] max-w-3xl">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[12px] font-bold uppercase tracking-[0.15em] text-sage"
          >
            Les piliers de l&apos;offre
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-[var(--space-2)] font-heading text-4xl font-bold text-anthracite md:text-5xl"
          >
            Un packaging qui travaille pour vous, 24h/24.
          </motion.h2>
        </div>
        <GridSystem cols={3} gap="lg">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </GridSystem>
      </SectionContainer>

      {/* Testimonial */}
      <SectionContainer className="bg-ceramic-dark">
        <div className="mx-auto max-w-3xl text-center">
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[20px] leading-[1.6] text-anthracite italic"
          >
            &ldquo;Avant Capsa, notre packaging était un coût. Aujourd&apos;hui,
            c&apos;est notre premier canal d&apos;acquisition sur Instagram.
            Nos clients collectionnent littéralement nos sacs.&rdquo;
          </motion.blockquote>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-[var(--space-3)] text-[14px] font-bold text-slate"
          >
            — Directeur Marketing, Aura Matcha
          </motion.p>
        </div>
      </SectionContainer>

      {/* Final CTA */}
      <SectionContainer dark>
        <div className="flex flex-col items-center gap-[var(--space-4)] text-center">
          <h2 className="max-w-2xl font-heading text-4xl font-bold md:text-5xl">
            Arrêtez de jeter votre budget packaging. Investissez-le.
          </h2>
          <p className="max-w-xl text-ceramic/70">
            Pour 0,29€ de différence par unité, vous achetez 5 900 impressions
            publicitaires. Le sac s&apos;autofinance par la visibilité générée.
          </p>
          <div className="flex flex-wrap justify-center gap-[var(--space-2)]">
            <Link href="/studio">
              <CTAButton variant="primary" size="lg">
                Lancer le Configurateur Capsa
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

      <Footer />
    </>
  );
}
