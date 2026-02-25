import type { Metadata } from "next";
import { LoginClient } from "./LoginClient";

export const metadata: Metadata = {
  title: "Connexion | Espace Partenaire Capsa",
  description: "Connectez-vous à votre espace partenaire Capsa pour suivre vos commandes et analyser votre visibilité marketing.",
};

export default function LoginPage() {
  return <LoginClient />;
}
