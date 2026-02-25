import type { Metadata } from "next";
import { DashboardClient } from "./DashboardClient";

export const metadata: Metadata = {
  title: "Espace Partenaire | Dashboard Capsa",
  description:
    "Suivez vos commandes, analysez votre visibilité marketing et gérez vos points de vente depuis votre espace partenaire Capsa.",
};

export default function DashboardPage() {
  return <DashboardClient />;
}
