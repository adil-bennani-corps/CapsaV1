"use client";

import { useCallback } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { FormStepper } from "@/components/form/FormStepper";
import { InputField } from "@/components/form/InputField";
import { VolumeStepper } from "@/components/form/VolumeStepper";
import { CTAButton } from "@/components/form/CTAButton";
import { SuccessModal } from "@/components/feedback/SuccessModal";
import { useQuoteForm } from "@/hooks/useQuoteForm";
import { getTier } from "@/lib/roi-calculator";
import { motion, AnimatePresence } from "framer-motion";
import * as Accordion from "@radix-ui/react-accordion";
import {
  ChevronDown,
  Upload,
  AlertTriangle,
  Loader2,
} from "lucide-react";

const EASE_STANDARD = [0.25, 0.1, 0.25, 1] as const;

const steps = [
  { id: "company", label: "Entreprise" },
  { id: "volume", label: "Volume" },
  { id: "design", label: "Design" },
  { id: "summary", label: "Récapitulatif" },
];

const faqItems = [
  {
    question: "Pourquoi payer 0,30€ quand le carton coûte 0,01€ ?",
    answer:
      "Le carton est un coût perdu. Capsa est un investissement média. Pour 0,29€ de différence, vous achetez 5 900 impressions publicitaires. Le sac s'autofinance par la visibilité générée.",
  },
  {
    question: "Quels sont vos délais de livraison depuis la Chine ?",
    answer:
      "L'importation prend 15 à 30 jours, mais grâce à notre stockage tampon à Bruxelles, nous livrons vos points de vente en 24h/48h pour vos réassorts.",
  },
  {
    question:
      "Le produit est-il conforme aux lois environnementales de 2030 ?",
    answer:
      "Oui. Nous utilisons des matériaux éco-conçus et recyclables, anticipant les restrictions européennes sur le plastique à usage unique non-circulaire.",
  },
  {
    question: "Pouvons-nous personnaliser intégralement le design ?",
    answer:
      'Absolument. Capsa Studio permet une personnalisation "White Label" totale pour que le sac devienne le prolongement exact de votre identité de marque.',
  },
  {
    question: "Quel est le minimum de commande (MOQ) ?",
    answer:
      "Nous offrons des structures flexibles pour les franchises en croissance. Contactez-nous pour une étude personnalisée de vos volumes.",
  },
  {
    question: "Le sac est-il vraiment résistant ?",
    answer:
      "Nos sacs supportent jusqu'à 5kg de charge grâce à des anses à soudure ultrasonique. Ils sont conçus pour être réutilisés des dizaines de fois.",
  },
  {
    question: "Comment fonctionne le stockage tampon à Bruxelles ?",
    answer:
      "Nous stockons vos volumes personnalisés dans notre entrepôt centralisé. Vous commandez par petites quantités selon vos besoins réels, optimisant votre trésorerie.",
  },
  {
    question: "Comment démarrer ?",
    answer:
      "Utilisez notre calculateur de ROI pour estimer votre gain de visibilité, puis configurez votre premier design via notre portail Capsa Studio.",
  },
];

export function ContactClient() {
  const form = useQuoteForm();
  const tierInfo = getTier(form.formData.monthlyVolume);

  const handleSubmit = useCallback(async () => {
    await form.submit(async (data) => {
      const res = await fetch("/api/quote-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          company: data.company,
          email: data.email,
          phone: data.phone || undefined,
          role: data.role || undefined,
          monthlyVolume: data.monthlyVolume,
          designConfig: {
            primaryColor: data.primaryColor,
            secondaryColor: data.secondaryColor,
            material: data.material,
            finish: data.finish,
            logoUrl: data.logoFile || undefined,
          },
          message: data.message || undefined,
          source: "contact" as const,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(
          body.error || "Erreur serveur. Veuillez réessayer."
        );
      }
    });
  }, [form]);

  return (
    <>
      <Navbar />

      <div className="pt-28">
        <SectionContainer animate={false}>
          <Breadcrumbs items={[{ label: "Demande de Devis" }]} />

          <div className="max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ease: EASE_STANDARD }}
              className="font-heading text-4xl font-bold text-anthracite md:text-6xl"
            >
              Transformez votre packaging en investissement.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, ease: EASE_STANDARD }}
              className="mt-[var(--space-3)] text-[18px] leading-[1.6] text-slate"
            >
              Remplissez le formulaire et recevez sous 24h une proposition
              personnalisée incluant votre estimation de ROI marketing.
            </motion.p>
          </div>
        </SectionContainer>

        {/* Progress bar */}
        <div className="mx-auto max-w-7xl px-[var(--space-3)] md:px-[var(--space-4)]">
          <motion.div
            className="h-1 overflow-hidden rounded-full bg-ceramic-dark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="h-full bg-sage"
              initial={{ width: 0 }}
              animate={{ width: `${form.progress}%` }}
              transition={{ duration: 0.4, ease: EASE_STANDARD }}
            />
          </motion.div>
        </div>

        <SectionContainer>
          <div className="mx-auto max-w-2xl">
            <FormStepper
              steps={steps}
              currentStep={form.stepIndex}
              className="mb-[var(--space-6)]"
            />

            <AnimatePresence mode="wait">
              {/* Step 1: Company Info */}
              {form.step === "COMPANY_INFO" && (
                <motion.div
                  key="company"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ ease: EASE_STANDARD }}
                  className="space-y-[var(--space-3)]"
                >
                  <InputField
                    label="Nom complet"
                    placeholder="Jean Dupont"
                    value={form.formData.name}
                    onChange={(e) =>
                      form.updateField("name", e.target.value)
                    }
                    error={form.errors.name}
                  />
                  <InputField
                    label="Entreprise / Franchise"
                    placeholder="Ma Franchise SAS"
                    value={form.formData.company}
                    onChange={(e) =>
                      form.updateField("company", e.target.value)
                    }
                    error={form.errors.company}
                  />
                  <InputField
                    label="Email professionnel"
                    type="email"
                    placeholder="jean@mafranchise.com"
                    value={form.formData.email}
                    onChange={(e) =>
                      form.updateField("email", e.target.value)
                    }
                    error={form.errors.email}
                  />
                  <InputField
                    label="Téléphone (optionnel)"
                    type="tel"
                    placeholder="+33 6 12 34 56 78"
                    value={form.formData.phone}
                    onChange={(e) =>
                      form.updateField("phone", e.target.value)
                    }
                  />
                  <InputField
                    label="Fonction (optionnel)"
                    placeholder="Directeur Marketing, Responsable Achats..."
                    value={form.formData.role}
                    onChange={(e) =>
                      form.updateField("role", e.target.value)
                    }
                  />
                  <div className="flex justify-end pt-[var(--space-2)]">
                    <CTAButton type="button" onClick={form.nextStep}>
                      Suivant
                    </CTAButton>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Volume */}
              {form.step === "VOLUME_SELECTION" && (
                <motion.div
                  key="volume"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ ease: EASE_STANDARD }}
                  className="space-y-[var(--space-4)]"
                >
                  <VolumeStepper
                    value={form.formData.monthlyVolume}
                    onChange={(v) => form.updateField("monthlyVolume", v)}
                    min={100}
                    max={100_000}
                    step={100}
                  />

                  {form.errors.monthlyVolume && (
                    <p className="text-[12px] text-error">
                      {form.errors.monthlyVolume}
                    </p>
                  )}

                  <div className="rounded-[var(--radius-md)] border border-sage/20 bg-sage/5 p-[var(--space-2)]">
                    <p className="text-[14px] text-anthracite">
                      Volume :{" "}
                      <strong>
                        {form.formData.monthlyVolume.toLocaleString("fr-FR")}{" "}
                        unités/mois
                      </strong>
                    </p>
                    <p className="mt-1 text-[12px] text-slate">
                      Tarif estimé :{" "}
                      <strong className="text-anthracite">
                        {tierInfo === "tier_1"
                          ? "0,45 €/unité (Standard)"
                          : tierInfo === "tier_2"
                            ? "0,35 €/unité (Business)"
                            : "0,30 €/unité (Enterprise)"}
                      </strong>
                    </p>
                  </div>

                  <InputField
                    label="Nombre de points de vente (optionnel)"
                    type="number"
                    placeholder="10"
                    value={
                      form.formData.locations > 0
                        ? String(form.formData.locations)
                        : ""
                    }
                    onChange={(e) =>
                      form.updateField(
                        "locations",
                        parseInt(e.target.value) || 0
                      )
                    }
                  />

                  {form.formData.monthlyVolume > 1_000_000 && (
                    <div className="flex items-center gap-2 rounded-[var(--radius-md)] border border-warning/30 bg-warning/5 p-[var(--space-2)]">
                      <AlertTriangle size={18} className="text-warning" />
                      <p className="text-[14px] text-anthracite">
                        Pour des volumes supérieurs à 1M d&apos;unités,
                        contactez notre équipe Grands Comptes.
                      </p>
                    </div>
                  )}

                  <div className="flex justify-between pt-[var(--space-2)]">
                    <CTAButton
                      type="button"
                      variant="ghost"
                      onClick={form.prevStep}
                    >
                      Retour
                    </CTAButton>
                    <CTAButton type="button" onClick={form.nextStep}>
                      Suivant
                    </CTAButton>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Design Upload */}
              {form.step === "DESIGN_UPLOAD" && (
                <motion.div
                  key="design"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ ease: EASE_STANDARD }}
                  className="space-y-[var(--space-3)]"
                >
                  <div className="grid grid-cols-2 gap-[var(--space-2)]">
                    <div className="space-y-[6px]">
                      <label className="block text-[14px] font-medium text-anthracite">
                        Couleur principale
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={form.formData.primaryColor}
                          onChange={(e) =>
                            form.updateField("primaryColor", e.target.value)
                          }
                          className="h-10 w-10 cursor-pointer rounded-[var(--radius-sm)] border border-anthracite/12"
                        />
                        <span className="text-[14px] text-slate">
                          {form.formData.primaryColor}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-[6px]">
                      <label className="block text-[14px] font-medium text-anthracite">
                        Couleur secondaire
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={form.formData.secondaryColor}
                          onChange={(e) =>
                            form.updateField(
                              "secondaryColor",
                              e.target.value
                            )
                          }
                          className="h-10 w-10 cursor-pointer rounded-[var(--radius-sm)] border border-anthracite/12"
                        />
                        <span className="text-[14px] text-slate">
                          {form.formData.secondaryColor}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-[var(--space-2)]">
                    <div className="space-y-[6px]">
                      <label className="block text-[14px] font-medium text-anthracite">
                        Matériau
                      </label>
                      <select
                        value={form.formData.material}
                        onChange={(e) =>
                          form.updateField("material", e.target.value)
                        }
                        className="w-full rounded-[var(--radius-md)] border border-anthracite/12 bg-off-white px-[var(--space-2)] py-[var(--space-1)] text-[16px] text-anthracite outline-none focus:border-neon focus:ring-2 focus:ring-neon/20"
                      >
                        <option value="rpet">rPET recyclé</option>
                        <option value="coton">Coton biologique</option>
                        <option value="kraft">Kraft premium</option>
                        <option value="non-tisse">Non-tissé</option>
                      </select>
                    </div>
                    <div className="space-y-[6px]">
                      <label className="block text-[14px] font-medium text-anthracite">
                        Finition
                      </label>
                      <select
                        value={form.formData.finish}
                        onChange={(e) =>
                          form.updateField("finish", e.target.value)
                        }
                        className="w-full rounded-[var(--radius-md)] border border-anthracite/12 bg-off-white px-[var(--space-2)] py-[var(--space-1)] text-[16px] text-anthracite outline-none focus:border-neon focus:ring-2 focus:ring-neon/20"
                      >
                        <option value="soft-touch">Soft-touch</option>
                        <option value="mat">Mat</option>
                        <option value="brillant">Brillant</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-[6px]">
                    <label className="block text-[14px] font-medium text-anthracite">
                      Logo (optionnel)
                    </label>
                    <div className="flex items-center justify-center rounded-[var(--radius-md)] border-2 border-dashed border-anthracite/12 bg-off-white p-[var(--space-4)] transition-colors hover:border-sage/40">
                      <div className="text-center">
                        <Upload
                          size={24}
                          className="mx-auto mb-2 text-slate"
                        />
                        <p className="text-[14px] text-slate">
                          Glissez votre logo ici ou{" "}
                          <span className="font-medium text-sage">
                            parcourir
                          </span>
                        </p>
                        <p className="mt-1 text-[12px] text-slate/60">
                          PNG, SVG ou PDF — Max 10 Mo
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-[6px]">
                    <label
                      htmlFor="message"
                      className="block text-[14px] font-medium text-anthracite"
                    >
                      Message ou besoins spécifiques (optionnel)
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full rounded-[var(--radius-md)] border border-anthracite/12 bg-off-white px-[var(--space-2)] py-[var(--space-1)] text-[14px] text-anthracite outline-none transition-all placeholder:text-slate/50 focus:border-neon focus:ring-2 focus:ring-neon/20"
                      placeholder="Besoins spécifiques, délais souhaités, questions..."
                      value={form.formData.message}
                      onChange={(e) =>
                        form.updateField("message", e.target.value)
                      }
                    />
                  </div>

                  <div className="flex justify-between pt-[var(--space-2)]">
                    <CTAButton
                      type="button"
                      variant="ghost"
                      onClick={form.prevStep}
                    >
                      Retour
                    </CTAButton>
                    <CTAButton type="button" onClick={form.nextStep}>
                      Vérifier
                    </CTAButton>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Summary */}
              {form.step === "SUMMARY" && (
                <motion.div
                  key="summary"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ ease: EASE_STANDARD }}
                  className="space-y-[var(--space-3)]"
                >
                  <div className="rounded-[var(--radius-lg)] border border-anthracite/10 bg-off-white p-[var(--space-3)] space-y-[var(--space-2)]">
                    <h3 className="font-heading text-lg font-bold text-anthracite">
                      Récapitulatif de votre demande
                    </h3>
                    <div className="grid grid-cols-2 gap-[var(--space-2)] text-[14px]">
                      <div>
                        <p className="text-slate">Contact</p>
                        <p className="font-medium text-anthracite">
                          {form.formData.name}
                        </p>
                        <p className="text-anthracite">
                          {form.formData.company}
                        </p>
                        <p className="text-slate">{form.formData.email}</p>
                      </div>
                      <div>
                        <p className="text-slate">Volume & Tarif</p>
                        <p className="font-medium text-anthracite">
                          {form.formData.monthlyVolume.toLocaleString(
                            "fr-FR"
                          )}{" "}
                          unités/mois
                        </p>
                        <p className="text-sage">
                          {tierInfo === "tier_1"
                            ? "0,45 €/u — Standard"
                            : tierInfo === "tier_2"
                              ? "0,35 €/u — Business"
                              : "0,30 €/u — Enterprise"}
                        </p>
                      </div>
                    </div>
                    <div className="border-t border-anthracite/5 pt-[var(--space-1)] text-[14px]">
                      <p className="text-slate">Configuration</p>
                      <p className="text-anthracite">
                        {form.formData.material === "rpet"
                          ? "rPET recyclé"
                          : form.formData.material === "coton"
                            ? "Coton biologique"
                            : form.formData.material === "kraft"
                              ? "Kraft premium"
                              : "Non-tissé"}{" "}
                        · Finition{" "}
                        {form.formData.finish === "soft-touch"
                          ? "Soft-touch"
                          : form.formData.finish === "mat"
                            ? "Mat"
                            : "Brillant"}
                      </p>
                      <div className="mt-1 flex gap-2">
                        <span
                          className="inline-block h-5 w-5 rounded-full border"
                          style={{
                            backgroundColor: form.formData.primaryColor,
                          }}
                        />
                        <span
                          className="inline-block h-5 w-5 rounded-full border"
                          style={{
                            backgroundColor:
                              form.formData.secondaryColor,
                          }}
                        />
                      </div>
                    </div>
                    {form.formData.message && (
                      <div className="border-t border-anthracite/5 pt-[var(--space-1)] text-[14px]">
                        <p className="text-slate">Message</p>
                        <p className="text-anthracite">
                          {form.formData.message}
                        </p>
                      </div>
                    )}
                  </div>

                  <p className="text-[12px] text-slate">
                    Notre équipe vous contactera sous 24h ouvrées avec une
                    proposition personnalisée incluant votre analyse ROI.
                  </p>

                  <div className="flex justify-between pt-[var(--space-2)]">
                    <CTAButton
                      type="button"
                      variant="ghost"
                      onClick={form.prevStep}
                    >
                      Modifier
                    </CTAButton>
                    <CTAButton
                      type="button"
                      variant="secondary"
                      onClick={handleSubmit}
                      loading={form.isSubmitting}
                    >
                      {form.isSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Envoi en cours...
                        </>
                      ) : (
                        "Envoyer ma demande"
                      )}
                    </CTAButton>
                  </div>
                </motion.div>
              )}

              {/* Error state */}
              {form.isError && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-[var(--space-3)]"
                >
                  <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-error/20 bg-error/5 p-[var(--space-3)]">
                    <AlertTriangle size={24} className="text-error" />
                    <div>
                      <p className="font-medium text-anthracite">
                        Erreur lors de l&apos;envoi
                      </p>
                      <p className="text-[14px] text-slate">
                        {form.submitError}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-[var(--space-2)]">
                    <CTAButton
                      variant="ghost"
                      onClick={() => form.goToStep("SUMMARY")}
                    >
                      Revenir au récapitulatif
                    </CTAButton>
                    <CTAButton variant="primary" onClick={handleSubmit}>
                      Réessayer
                    </CTAButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </SectionContainer>

        <SectionContainer id="faq">
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-[var(--space-4)] font-heading text-3xl font-bold text-anthracite">
              Questions fréquentes
            </h2>
            <Accordion.Root
              type="single"
              collapsible
              className="space-y-[var(--space-1)]"
            >
              {faqItems.map((item, i) => (
                <Accordion.Item
                  key={i}
                  value={`faq-${i}`}
                  className="overflow-hidden rounded-[var(--radius-md)] border border-anthracite/10 bg-off-white"
                >
                  <Accordion.Trigger className="group flex w-full items-center justify-between px-[var(--space-3)] py-[var(--space-2)] text-left text-[14px] font-semibold text-anthracite transition-colors hover:text-sage [&[data-state=open]>svg]:rotate-180">
                    {item.question}
                    <ChevronDown
                      size={16}
                      className="shrink-0 text-slate transition-transform duration-200"
                    />
                  </Accordion.Trigger>
                  <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    <div className="px-[var(--space-3)] pb-[var(--space-2)] text-[14px] leading-relaxed text-slate">
                      {item.answer}
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </SectionContainer>
      </div>

      <Footer />

      <SuccessModal
        open={form.isSuccess}
        onClose={form.reset}
        title="Demande envoyée !"
        message="Merci pour votre intérêt. Notre équipe analysera votre demande et vous contactera sous 24h ouvrées avec une proposition personnalisée incluant votre analyse ROI."
        ctaLabel="Parfait"
      />
    </>
  );
}
