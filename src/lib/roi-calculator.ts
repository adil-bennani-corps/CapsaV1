/**
 * Capsa ROI Calculator — Pure functional engine.
 *
 * Tiered pricing:
 *   tier_1  (<5 000 units)   → 0.45 €/unit
 *   tier_2  (5 000–15 000)   → 0.35 €/unit
 *   tier_3  (>15 000)        → 0.30 €/unit
 *
 * Media value benchmark: 5 900 organic impressions per bag.
 */

export interface ROIInput {
  monthlyVolume: number;
  sellingPricePerUnit: number;
  reuseRate: number;
  currentPackagingCost: number;
}

export interface ROIResult {
  capsaCostPerUnit: number;
  extraCostPerUnit: number;
  mediaValuePerUnit: number;
  netProfitPerUnit: number;
  monthlySavings: number;
  annualSavings: number;
  annualROIPercent: number;
  co2SavedKg: number;
  socialImpressions: number;
  breakEvenMonths: number;
  tier: "tier_1" | "tier_2" | "tier_3";
  tierLabel: string;
  monthlyData: { month: string; savings: number; cumulative: number }[];
  warning?: string;
}

const TIERS = {
  tier_1: { max: 5_000, cost: 0.45, label: "Standard (<5 000)" },
  tier_2: { max: 15_000, cost: 0.35, label: "Business (5k–15k)" },
  tier_3: { max: Infinity, cost: 0.30, label: "Enterprise (>15k)" },
} as const;

const IMPRESSIONS_PER_BAG = 5_900;
const CPM_BENCHMARK_EUR = 8.5;
const CO2_PER_DISPOSABLE_KG = 0.12;
const REUSE_CYCLES = 50;

export function getTier(volume: number): keyof typeof TIERS {
  if (volume < TIERS.tier_1.max) return "tier_1";
  if (volume < TIERS.tier_2.max) return "tier_2";
  return "tier_3";
}

export function getTierCost(volume: number): number {
  return TIERS[getTier(volume)].cost;
}

function clampInput(input: ROIInput): ROIInput {
  return {
    monthlyVolume: Math.max(0, Math.min(input.monthlyVolume, 1_500_000)),
    sellingPricePerUnit: Math.max(1, input.sellingPricePerUnit),
    reuseRate: Math.max(10, Math.min(input.reuseRate, 100)),
    currentPackagingCost: Math.max(0.01, input.currentPackagingCost),
  };
}

export function calculateROI(rawInput: ROIInput): ROIResult {
  const input = clampInput(rawInput);

  const tier = getTier(input.monthlyVolume);
  const tierInfo = TIERS[tier];
  const capsaCostPerUnit = tierInfo.cost;

  const extraCostPerUnit = capsaCostPerUnit - input.currentPackagingCost;
  const mediaValuePerUnit = (IMPRESSIONS_PER_BAG / 1000) * CPM_BENCHMARK_EUR;
  const netProfitPerUnit = mediaValuePerUnit - Math.max(0, extraCostPerUnit);

  const effectiveReuseMultiplier = (input.reuseRate / 100) * REUSE_CYCLES;
  const amortizedCapsaCost =
    effectiveReuseMultiplier > 0
      ? capsaCostPerUnit / effectiveReuseMultiplier
      : capsaCostPerUnit;

  const savingsPerUnit = input.currentPackagingCost - amortizedCapsaCost;
  const monthlySavings = savingsPerUnit * input.monthlyVolume;
  const annualSavings = monthlySavings * 12;
  const initialInvestment =
    capsaCostPerUnit *
    (input.monthlyVolume / (effectiveReuseMultiplier || 1));
  const annualROIPercent =
    initialInvestment > 0
      ? Math.round((annualSavings / initialInvestment) * 100)
      : 0;

  const co2SavedKg = Math.round(
    input.monthlyVolume * CO2_PER_DISPOSABLE_KG * 12
  );
  const socialImpressions = Math.round(
    input.monthlyVolume * (input.reuseRate / 100) * IMPRESSIONS_PER_BAG
  );
  const breakEvenMonths =
    monthlySavings > 0
      ? Math.ceil(initialInvestment / monthlySavings)
      : 12;

  const monthlyData = Array.from({ length: 12 }, (_, i) => {
    const month = new Date(2026, i).toLocaleString("fr-FR", {
      month: "short",
    });
    return {
      month,
      savings: Math.round(monthlySavings),
      cumulative: Math.round(monthlySavings * (i + 1) - initialInvestment),
    };
  });

  let warning: string | undefined;
  if (input.monthlyVolume > 1_000_000) {
    warning =
      "Pour des volumes supérieurs à 1M d'unités, contactez notre équipe Grands Comptes.";
  }

  return {
    capsaCostPerUnit: Math.round(amortizedCapsaCost * 100) / 100,
    extraCostPerUnit: Math.round(extraCostPerUnit * 100) / 100,
    mediaValuePerUnit: Math.round(mediaValuePerUnit * 100) / 100,
    netProfitPerUnit: Math.round(netProfitPerUnit * 100) / 100,
    monthlySavings: Math.round(monthlySavings),
    annualSavings: Math.round(annualSavings),
    annualROIPercent,
    co2SavedKg,
    socialImpressions,
    breakEvenMonths,
    tier,
    tierLabel: tierInfo.label,
    monthlyData,
    warning,
  };
}
