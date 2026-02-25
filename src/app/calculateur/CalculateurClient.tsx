"use client";

import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { ROISlider } from "@/components/interactive/ROISlider";
import { ROIDisplay } from "@/components/interactive/ROIDisplay";
import { CTAButton } from "@/components/form/CTAButton";
import { useROI } from "@/hooks/useROI";
import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import Link from "next/link";

const EASE_STANDARD = [0.25, 0.1, 0.25, 1] as const;

export function CalculateurClient() {
  const roi = useROI({ currentPackagingCost: 0.01 });

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-anthracite pt-28">
        <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: EASE_STANDARD }}
            className="mb-[var(--space-6)] max-w-2xl"
          >
            <span className="text-[12px] font-bold uppercase tracking-[0.15em] text-neon">
              Calculateur interactif
            </span>
            <h1 className="mt-[var(--space-2)] font-heading text-4xl font-bold text-ceramic md:text-6xl">
              Le sac s&apos;autofinance. Vérifiez.
            </h1>
            <p className="mt-[var(--space-2)] text-[18px] leading-[1.6] text-ceramic/60">
              Pour 0,29€ de différence par unité, estimez vos 5 900 impressions
              publicitaires et votre gain de visibilité organique en temps réel.
            </p>
          </motion.div>

          <div className="grid gap-12 lg:grid-cols-[380px_1fr]">
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, ease: EASE_STANDARD }}
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border border-ceramic/10 bg-anthracite-light p-[var(--space-4)]"
            >
              <h2 className="font-heading text-lg font-bold text-ceramic">
                Paramètres
              </h2>

              <ROISlider
                label="Volume mensuel"
                value={roi.monthlyVolume}
                onChange={roi.setVolume}
                min={100}
                max={100_000}
                step={100}
                unit=" unités"
              />

              <ROISlider
                label="Prix de vente moyen"
                value={roi.sellingPricePerUnit}
                onChange={roi.setSellingPrice}
                min={5}
                max={50}
                step={1}
                formatValue={(v) => `${v} €`}
              />

              <ROISlider
                label="Taux de réutilisation"
                value={roi.reuseRate}
                onChange={roi.setReuseRate}
                min={20}
                max={95}
                step={5}
                unit="%"
              />

              <ROISlider
                label="Coût packaging actuel"
                value={roi.currentPackagingCost}
                onChange={roi.setCurrentCost}
                min={0.01}
                max={2}
                step={0.01}
                formatValue={(v) => `${v.toFixed(2)} €/unité`}
              />

              {/* Tier indicator */}
              <div className="rounded-[var(--radius-md)] border border-ceramic/10 bg-anthracite p-[var(--space-2)]">
                <p className="text-[12px] uppercase tracking-wider text-ceramic/40">
                  Votre tarif
                </p>
                <p className="font-heading text-lg font-bold text-neon">
                  {roi.result.tierLabel}
                </p>
                <p className="text-[14px] text-ceramic/60">
                  {roi.result.capsaCostPerUnit.toFixed(2)} €/unité amorti
                </p>
              </div>

              {/* Warning for very large volumes */}
              {roi.result.warning && (
                <div className="flex items-start gap-2 rounded-[var(--radius-md)] border border-warning/30 bg-warning/10 p-[var(--space-2)]">
                  <AlertTriangle size={16} className="mt-0.5 text-warning" />
                  <p className="text-[12px] text-ceramic/80">
                    {roi.result.warning}
                  </p>
                </div>
              )}

              <div className="space-y-[var(--space-1)] border-t border-ceramic/10 pt-[var(--space-3)]">
                <div className="flex items-center justify-between text-[14px] text-ceramic/60">
                  <span>Extra-coût / unité</span>
                  <span className="font-heading font-bold text-ceramic">
                    {roi.result.extraCostPerUnit.toFixed(2)} €
                  </span>
                </div>
                <div className="flex items-center justify-between text-[14px] text-ceramic/60">
                  <span>Valeur média / unité</span>
                  <span className="font-heading font-bold text-neon">
                    {roi.result.mediaValuePerUnit.toFixed(2)} €
                  </span>
                </div>
                <div className="flex items-center justify-between text-[14px] text-ceramic/60">
                  <span>Profit net / unité</span>
                  <span className="font-heading font-bold text-neon">
                    +{roi.result.netProfitPerUnit.toFixed(2)} €
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-ceramic/10 pt-[var(--space-1)] text-[14px] text-ceramic/60">
                  <span>ROI annuel</span>
                  <span className="font-heading text-2xl font-bold text-neon">
                    {roi.result.annualROIPercent}%
                  </span>
                </div>
              </div>

              <Link href="/contact" className="block">
                <CTAButton variant="secondary" size="lg" className="w-full">
                  Recevoir mon analyse complète
                </CTAButton>
              </Link>
            </motion.aside>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, ease: EASE_STANDARD }}
            >
              <ROIDisplay result={roi.result} />
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
