import type { Metadata } from "next";
import { CalculateurClient } from "./CalculateurClient";

export const metadata: Metadata = {
  title: "Le Sac S'Autofinance. Vérifiez. | Calculateur ROI",
  description:
    "0,29€ de différence = 5 900 impressions. Simulez votre ROI en temps réel et prouvez que le sac Capsa s'autofinance.",
};

export default function CalculateurPage() {
  return <CalculateurClient />;
}
