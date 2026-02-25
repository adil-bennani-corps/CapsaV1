import type { Metadata } from "next";
import { ConformiteClient } from "./ConformiteClient";

export const metadata: Metadata = {
  title: "Prêt pour 2030, Dès Aujourd'hui | Conformité Environnementale",
  description:
    "Matériaux éco-conçus et conformité UE 2030 dès maintenant. Capsa anticipe les réglementations pour sécuriser votre activité.",
};

export default function ConformitePage() {
  return <ConformiteClient />;
}
