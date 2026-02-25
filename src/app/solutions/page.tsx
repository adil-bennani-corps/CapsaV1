import type { Metadata } from "next";
import { SolutionsPageClient } from "./SolutionsPageClient";

export const metadata: Metadata = {
  title: "120 Minutes de Perfection Préservée | Excellence Thermique",
  description:
    "Triple couche brevetée Capsa : 120 minutes de performance thermique garantie. Excellence d'isolation pour préserver la qualité de vos produits.",
};

export default function SolutionsPage() {
  return <SolutionsPageClient />;
}
