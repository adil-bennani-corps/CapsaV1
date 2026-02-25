"use client";

import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { GridSystem } from "@/components/layout/GridSystem";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { TechCard } from "@/components/cards/TechCard";
import { CTAButton } from "@/components/form/CTAButton";
import { motion } from "framer-motion";
import Image from "next/image";
import { Camera, Share2, TrendingUp, Users, Heart, Eye } from "lucide-react";
import Link from "next/link";

const impactStats = [
  {
    icon: <Eye size={24} />,
    title: "Impressions",
    value: "5 900",
    unit: "/ sac",
    description:
      "Impressions visuelles organiques générées par chaque sac Capsa en circulation. Votre marque voyage dans la rue.",
  },
  {
    icon: <Camera size={24} />,
    title: "UGC Spontané",
    value: "34",
    unit: "%",
    description:
      "Des clients photographient et partagent spontanément leur sac Capsa. Un design \"Wellness-Aesthetic\" conçu pour être exhibé.",
  },
  {
    icon: <Heart size={24} />,
    title: "Réachat perçu",
    value: "+35",
    unit: "%",
    description:
      "Augmentation du taux de réachat perçu. Le sac devient un trophée social que vos clients veulent retrouver.",
  },
  {
    icon: <Share2 size={24} />,
    title: "Partages",
    value: "12",
    unit: "k/mois",
    description:
      "Partages mensuels moyens pour une franchise de 10 points de vente. Chaque trajet client = campagne média gratuite.",
  },
  {
    icon: <Users size={24} />,
    title: "Portée",
    value: "85",
    unit: "k",
    description:
      "Portée organique mensuelle moyenne. Pas de budget publicitaire, juste un packaging qui travaille pour vous.",
  },
  {
    icon: <TrendingUp size={24} />,
    title: "Autofinancement",
    value: "0,29",
    unit: "€/unité",
    description:
      "Pour 0,29€ de différence avec le carton, vous achetez 5 900 impressions. Le sac s'autofinance par la visibilité générée.",
  },
];

const caseStudies = [
  {
    title: "Aura Matcha : \"Nos clients collectionnent nos sacs\"",
    brandName: "Aura Matcha",
    impressions: 1_200_000,
    coverImage:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    excerpt:
      "Avant Capsa, le packaging était un coût. Aujourd'hui, c'est leur premier canal d'acquisition Instagram. Les clients collectionnent littéralement les sacs.",
    href: "#",
  },
  {
    title:
      "Green Juice Co. : Le ROI packaging qui a convaincu les investisseurs",
    brandName: "Green Juice Co.",
    impressions: 850_000,
    coverImage:
      "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=800&q=80",
    excerpt:
      "Un investissement packaging qui génère un retour marketing 10x supérieur aux campagnes paid. Le sac n'est pas un déchet, c'est un contenu.",
    href: "#",
  },
  {
    title: "Urban Coffee : De 0 à 500K followers grâce au Social Trophy Effect",
    brandName: "Urban Coffee",
    impressions: 2_500_000,
    coverImage:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
    excerpt:
      "Chaque commande take-away transformée en opportunité d'acquisition organique. Le trajet du client devient une campagne média gratuite.",
    href: "#",
  },
];

export function ImpactMarketingClient() {
  return (
    <>
      <Navbar />

      <div className="pt-28">
        <SectionContainer animate={false}>
          <Breadcrumbs items={[{ label: "Impact Marketing" }]} />

          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[12px] font-bold uppercase tracking-[0.15em] text-sage"
            >
              Le Social Trophy Effect
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-[var(--space-2)] font-heading text-4xl font-bold text-anthracite md:text-6xl"
            >
              Votre marque devient un trophée social.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-[var(--space-3)] text-[18px] leading-[1.6] text-slate"
            >
              Un sac Capsa n&apos;est pas un déchet, c&apos;est un contenu.
              Avec un design &ldquo;Wellness-Aesthetic&rdquo;, générez
              jusqu&apos;à 5 900 impressions visuelles organiques par unité
              distribuée. Transformez le trajet de vos clients en campagne média
              gratuite.
            </motion.p>
          </div>
        </SectionContainer>

        {/* Hero visual */}
        <SectionContainer className="py-0">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[var(--radius-lg)]">
            <Image
              src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&q=80"
              alt="UGC et visibilité marketing Capsa — clients partageant sur les réseaux sociaux"
              width={1200}
              height={500}
              className="h-[300px] w-full object-cover md:h-[420px]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-anthracite/60 to-transparent" />
            <div className="absolute bottom-[var(--space-3)] left-[var(--space-3)] text-ceramic">
              <p className="font-heading text-2xl font-bold md:text-3xl">
                5 900 impressions
              </p>
              <p className="text-[14px] text-ceramic/70">
                par sac distribue — campagne media gratuite
              </p>
            </div>
          </div>
        </SectionContainer>

        {/* Authority Indicators */}
        <SectionContainer className="border-b border-anthracite/5">
          <div className="flex flex-wrap items-center justify-center gap-[var(--space-4)] text-center">
            {[
              { label: "BRC Certified", detail: "Sécurité alimentaire" },
              { label: "SGS Verified", detail: "Tests indépendants" },
              { label: "FSC Approved", detail: "Approvisionnement durable" },
            ].map((cert) => (
              <div
                key={cert.label}
                className="rounded-[var(--radius-lg)] border border-sage/20 bg-sage/5 px-[var(--space-3)] py-[var(--space-2)]"
              >
                <span className="font-heading text-[14px] font-bold text-anthracite">
                  {cert.label}
                </span>
                <p className="text-[12px] text-slate">{cert.detail}</p>
              </div>
            ))}
          </div>
        </SectionContainer>

        <SectionContainer>
          <h2 className="mb-[var(--space-6)] font-heading text-3xl font-bold text-anthracite">
            L&apos;impact en chiffres
          </h2>
          <GridSystem cols={3} gap="lg">
            {impactStats.map((stat) => (
              <TechCard key={stat.title} {...stat} />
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
              &ldquo;Avant Capsa, notre packaging était un coût.
              Aujourd&apos;hui, c&apos;est notre premier canal
              d&apos;acquisition sur Instagram. Nos clients collectionnent
              littéralement nos sacs.&rdquo;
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

        <SectionContainer>
          <h2 className="mb-[var(--space-6)] font-heading text-3xl font-bold text-anthracite">
            Études de cas
          </h2>
          <GridSystem cols={3} gap="lg">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.title} {...study} />
            ))}
          </GridSystem>
        </SectionContainer>

        <SectionContainer dark>
          <div className="flex flex-col items-center gap-[var(--space-3)] text-center">
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Transformez votre packaging en machine à contenu.
            </h2>
            <p className="max-w-lg text-ceramic/70">
              Configurez votre sac signature et visualisez l&apos;impact sur
              votre marque en quelques clics.
            </p>
            <div className="flex flex-wrap justify-center gap-[var(--space-2)]">
              <Link href="/studio">
                <CTAButton variant="secondary" size="lg">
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
      </div>

      <Footer />
    </>
  );
}
