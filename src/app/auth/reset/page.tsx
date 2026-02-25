import type { Metadata } from "next";
import { ResetClient } from "./ResetClient";

export const metadata: Metadata = {
  title: "Réinitialisation du Mot de Passe | Capsa",
  description: "Réinitialisez votre mot de passe pour accéder à votre espace partenaire Capsa.",
};

export default function ResetPage() {
  return <ResetClient />;
}
