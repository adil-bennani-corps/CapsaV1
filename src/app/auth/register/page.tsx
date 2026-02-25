import type { Metadata } from "next";
import { RegisterClient } from "./RegisterClient";

export const metadata: Metadata = {
  title: "Inscription Partenaire | Capsa",
  description: "Créez votre compte partenaire Capsa pour accéder au portail Studio, suivre vos commandes et analyser votre ROI.",
};

export default function RegisterPage() {
  return <RegisterClient />;
}
