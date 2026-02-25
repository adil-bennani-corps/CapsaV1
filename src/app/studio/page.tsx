import type { Metadata } from "next";
import { StudioClient } from "./StudioClient";

export const metadata: Metadata = {
  title: "Le Prolongement Exact de Votre Marque | Capsa Studio",
  description:
    "White Label : personnalisation totale. Couleurs, matériaux, finitions, logo — créez le prolongement exact de votre marque.",
};

export default function StudioPage() {
  return <StudioClient />;
}
