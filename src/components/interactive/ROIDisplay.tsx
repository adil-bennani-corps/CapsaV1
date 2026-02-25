"use client";

import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { ROIResult } from "@/lib/roi-calculator";
import { TrendingUp, Leaf, Eye, Clock } from "lucide-react";

interface ROIDisplayProps {
  result: ROIResult;
}

function StatCard({
  icon,
  label,
  value,
  unit,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[var(--radius-md)] border border-ceramic/8 bg-anthracite-light p-[var(--space-3)]"
    >
      <div className="mb-[var(--space-1)] text-neon">{icon}</div>
      <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-ceramic/50">
        {label}
      </p>
      <div className="mt-1 flex items-baseline gap-1">
        <span className="font-heading text-2xl font-bold text-ceramic">
          {value}
        </span>
        <span className="text-[14px] text-ceramic/50">{unit}</span>
      </div>
    </motion.div>
  );
}

export function ROIDisplay({ result }: ROIDisplayProps) {
  return (
    <div className="space-y-[var(--space-4)]">
      <div className="grid grid-cols-2 gap-[var(--space-2)] lg:grid-cols-4">
        <StatCard
          icon={<TrendingUp size={20} />}
          label="Économie annuelle"
          value={`${result.annualSavings.toLocaleString("fr-FR")}€`}
          unit=""
        />
        <StatCard
          icon={<Clock size={20} />}
          label="Rentabilité"
          value={`${result.breakEvenMonths}`}
          unit="mois"
        />
        <StatCard
          icon={<Leaf size={20} />}
          label="CO₂ économisé"
          value={`${result.co2SavedKg.toLocaleString("fr-FR")}`}
          unit="kg/an"
        />
        <StatCard
          icon={<Eye size={20} />}
          label="Impressions sociales"
          value={
            result.socialImpressions >= 1_000_000
              ? `${(result.socialImpressions / 1_000_000).toFixed(1)}M`
              : `${Math.round(result.socialImpressions / 1_000)}K`
          }
          unit="/mois"
        />
      </div>

      <div className="grid gap-[var(--space-3)] lg:grid-cols-2">
        <div className="rounded-[var(--radius-md)] border border-ceramic/8 bg-anthracite-light p-[var(--space-3)]">
          <h3 className="mb-[var(--space-2)] text-[12px] font-bold uppercase tracking-[0.15em] text-ceramic/50">
            Économies mensuelles
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={result.monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(244,241,235,0.08)" />
              <XAxis dataKey="month" stroke="rgba(244,241,235,0.3)" fontSize={11} />
              <YAxis stroke="rgba(244,241,235,0.3)" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#2F3E46",
                  border: "1px solid rgba(244,241,235,0.1)",
                  borderRadius: "var(--radius-sm)",
                  color: "#F4F1EB",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="savings" fill="#B2FF59" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-[var(--radius-md)] border border-ceramic/8 bg-anthracite-light p-[var(--space-3)]">
          <h3 className="mb-[var(--space-2)] text-[12px] font-bold uppercase tracking-[0.15em] text-ceramic/50">
            Rentabilité cumulée
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={result.monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(244,241,235,0.08)" />
              <XAxis dataKey="month" stroke="rgba(244,241,235,0.3)" fontSize={11} />
              <YAxis stroke="rgba(244,241,235,0.3)" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#2F3E46",
                  border: "1px solid rgba(244,241,235,0.1)",
                  borderRadius: "var(--radius-sm)",
                  color: "#F4F1EB",
                  fontSize: "12px",
                }}
              />
              <Line
                type="monotone"
                dataKey="cumulative"
                stroke="#B2FF59"
                strokeWidth={2}
                dot={{ fill: "#B2FF59", r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
