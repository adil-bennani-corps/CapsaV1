"use client";

import { useState } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { CTAButton } from "@/components/form/CTAButton";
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
import {
  Eye,
  Package,
  Truck,
  MapPin,
  TrendingUp,
  Plus,
  LogOut,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

const EASE_STANDARD = [0.25, 0.1, 0.25, 1] as const;

type TabId = "analytics" | "orders" | "locations";

const demoVisibilityData = [
  { month: "Jan", impressions: 42000 },
  { month: "Fév", impressions: 58000 },
  { month: "Mar", impressions: 71000 },
  { month: "Avr", impressions: 65000 },
  { month: "Mai", impressions: 89000 },
  { month: "Jun", impressions: 102000 },
];

const demoOrderData = [
  { month: "Jan", units: 2000 },
  { month: "Fév", units: 2500 },
  { month: "Mar", units: 3000 },
  { month: "Avr", units: 2800 },
  { month: "Mai", units: 3500 },
  { month: "Jun", units: 4000 },
];

const demoOrders = [
  {
    id: "ORD-2026-0142",
    date: "2026-02-20",
    status: "En transit",
    units: 3500,
    eta: "2026-02-27",
  },
  {
    id: "ORD-2026-0138",
    date: "2026-02-10",
    status: "Livré",
    units: 2000,
    eta: "2026-02-12",
  },
  {
    id: "ORD-2026-0131",
    date: "2026-01-28",
    status: "Livré",
    units: 5000,
    eta: "2026-01-30",
  },
];

const demoLocations = [
  { id: 1, name: "Paris — Marais", address: "12 Rue de Bretagne, 75003" },
  { id: 2, name: "Lyon — Presqu'île", address: "45 Rue de la République, 69002" },
  { id: 3, name: "Bruxelles — Ixelles", address: "78 Avenue Louise, 1050" },
];

function StatTile({
  icon,
  label,
  value,
  trend,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[var(--radius-md)] border border-anthracite/8 bg-off-white p-[var(--space-3)]"
    >
      <div className="mb-[var(--space-1)] text-sage">{icon}</div>
      <p className="text-[12px] font-bold uppercase tracking-wider text-slate">
        {label}
      </p>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="font-heading text-2xl font-bold text-anthracite">
          {value}
        </span>
        {trend && (
          <span className="flex items-center gap-0.5 text-[12px] font-medium text-sage">
            <TrendingUp size={12} />
            {trend}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export function DashboardClient() {
  const [activeTab, setActiveTab] = useState<TabId>("analytics");
  const [editingLocation, setEditingLocation] = useState<number | null>(null);

  const isDemo = true;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-ceramic pt-28">
        <div className="mx-auto max-w-7xl px-[var(--space-3)] py-[var(--space-4)] md:px-[var(--space-4)]">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: EASE_STANDARD }}
            className="mb-[var(--space-4)] flex flex-wrap items-start justify-between gap-4"
          >
            <div>
              <h1 className="font-heading text-3xl font-bold text-anthracite md:text-4xl">
                Espace Partenaire
              </h1>
              <p className="mt-1 text-[14px] text-slate">
                {isDemo
                  ? "Mode démo — Connectez-vous pour accéder à vos données réelles."
                  : "Bienvenue. Voici un aperçu de votre activité."}
              </p>
            </div>
            <div className="flex gap-[var(--space-1)]">
              {isDemo ? (
                <Link href="/auth/login">
                  <CTAButton variant="primary" size="sm">
                    Se connecter
                  </CTAButton>
                </Link>
              ) : (
                <CTAButton
                  variant="ghost"
                  size="sm"
                  className="text-slate"
                >
                  <LogOut size={16} />
                  Déconnexion
                </CTAButton>
              )}
            </div>
          </motion.div>

          {/* Stat tiles */}
          <div className="mb-[var(--space-4)] grid grid-cols-2 gap-[var(--space-2)] lg:grid-cols-4">
            <StatTile
              icon={<Eye size={20} />}
              label="Impressions / mois"
              value="102K"
              trend="+14.6%"
            />
            <StatTile
              icon={<Package size={20} />}
              label="Unités distribuées"
              value="17 800"
              trend="+8.3%"
            />
            <StatTile
              icon={<Truck size={20} />}
              label="Commandes actives"
              value="1"
            />
            <StatTile
              icon={<MapPin size={20} />}
              label="Points de vente"
              value="3"
            />
          </div>

          {/* Tabs */}
          <div className="mb-[var(--space-3)] flex gap-1 rounded-[var(--radius-md)] bg-ceramic-dark p-1">
            {[
              { id: "analytics" as TabId, label: "Analytique" },
              { id: "orders" as TabId, label: "Commandes" },
              { id: "locations" as TabId, label: "Points de vente" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 rounded-[var(--radius-sm)] px-[var(--space-2)] py-[var(--space-1)] text-[14px] font-medium transition-all duration-[var(--duration-fast)] ${
                  activeTab === tab.id
                    ? "bg-off-white text-anthracite shadow-sm"
                    : "text-slate hover:text-anthracite"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "analytics" && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid gap-[var(--space-3)] lg:grid-cols-2"
            >
              <div className="rounded-[var(--radius-lg)] border border-anthracite/8 bg-off-white p-[var(--space-3)]">
                <h3 className="mb-[var(--space-2)] text-[12px] font-bold uppercase tracking-wider text-slate">
                  Impressions organiques
                </h3>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={demoVisibilityData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(47,62,70,0.06)"
                    />
                    <XAxis
                      dataKey="month"
                      stroke="rgba(47,62,70,0.3)"
                      fontSize={11}
                    />
                    <YAxis stroke="rgba(47,62,70,0.3)" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#F4F1EB",
                        border: "1px solid rgba(47,62,70,0.1)",
                        borderRadius: "var(--radius-sm)",
                        fontSize: "12px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="impressions"
                      stroke="#A3B18A"
                      strokeWidth={2}
                      dot={{ fill: "#A3B18A", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="rounded-[var(--radius-lg)] border border-anthracite/8 bg-off-white p-[var(--space-3)]">
                <h3 className="mb-[var(--space-2)] text-[12px] font-bold uppercase tracking-wider text-slate">
                  Unités distribuées
                </h3>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={demoOrderData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(47,62,70,0.06)"
                    />
                    <XAxis
                      dataKey="month"
                      stroke="rgba(47,62,70,0.3)"
                      fontSize={11}
                    />
                    <YAxis stroke="rgba(47,62,70,0.3)" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#F4F1EB",
                        border: "1px solid rgba(47,62,70,0.1)",
                        borderRadius: "var(--radius-sm)",
                        fontSize: "12px",
                      }}
                    />
                    <Bar
                      dataKey="units"
                      fill="#B2FF59"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}

          {activeTab === "orders" && (
            <motion.div
              key="orders"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {demoOrders.length > 0 ? (
                <div className="space-y-[var(--space-1)]">
                  {demoOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between rounded-[var(--radius-md)] border border-anthracite/8 bg-off-white p-[var(--space-3)] transition-colors hover:border-sage/30"
                    >
                      <div>
                        <p className="font-heading text-[14px] font-bold text-anthracite">
                          {order.id}
                        </p>
                        <p className="text-[12px] text-slate">
                          {order.units.toLocaleString("fr-FR")} unités ·{" "}
                          {new Date(order.date).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                      <div className="flex items-center gap-[var(--space-2)]">
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                            order.status === "En transit"
                              ? "bg-neon/15 text-anthracite"
                              : "bg-sage/15 text-sage"
                          }`}
                        >
                          {order.status}
                        </span>
                        <p className="text-[12px] text-slate">
                          ETA:{" "}
                          {new Date(order.eta).toLocaleDateString("fr-FR")}
                        </p>
                        <ChevronRight size={16} className="text-slate" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-[var(--space-3)] py-[var(--space-8)] text-center">
                  <Package size={48} className="text-slate/30" />
                  <p className="text-[18px] font-medium text-anthracite">
                    Aucune commande en cours.
                  </p>
                  <p className="text-[14px] text-slate">
                    Lancez votre première campagne ici.
                  </p>
                  <Link href="/contact">
                    <CTAButton variant="primary">
                      Demander un devis
                    </CTAButton>
                  </Link>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "locations" && (
            <motion.div
              key="locations"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-[var(--space-2)]"
            >
              {demoLocations.map((loc) => (
                <div
                  key={loc.id}
                  className="flex items-center justify-between rounded-[var(--radius-md)] border border-anthracite/8 bg-off-white p-[var(--space-3)]"
                >
                  <div>
                    <p className="font-heading text-[14px] font-bold text-anthracite">
                      {loc.name}
                    </p>
                    <p className="text-[12px] text-slate">{loc.address}</p>
                  </div>
                  <button
                    onClick={() =>
                      setEditingLocation(
                        editingLocation === loc.id ? null : loc.id
                      )
                    }
                    className="text-[12px] font-medium text-sage hover:underline"
                  >
                    Modifier
                  </button>
                </div>
              ))}
              <button className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border-2 border-dashed border-anthracite/12 bg-off-white p-[var(--space-3)] text-[14px] font-medium text-slate transition-colors hover:border-sage/40 hover:text-sage">
                <Plus size={16} />
                Ajouter un point de vente
              </button>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
