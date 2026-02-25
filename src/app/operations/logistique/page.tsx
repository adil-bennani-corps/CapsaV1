import type { Metadata } from "next";
import { LogistiqueClient } from "./LogistiqueClient";

export const metadata: Metadata = {
  title: "Prêt pour 2030, Livré en 24h | Logistique Capsa",
  description:
    "Stock tampon à Bruxelles, livraison en 24h en Europe. Supply chain optimisée pour répondre à vos besoins sans délai.",
};

export default function LogistiquePage() {
  return <LogistiqueClient />;
}
