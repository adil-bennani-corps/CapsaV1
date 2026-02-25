import type { Metadata } from "next";
import { ImpactMarketingClient } from "./ImpactMarketingClient";

export const metadata: Metadata = {
  title: "Votre Marque Devient un Trophée Social | Impact Marketing UGC",
  description:
    "5 900 impressions par sac en moyenne. Chaque client partage votre marque — transformez votre packaging en machine à contenu UGC viral.",
};

export default function ImpactMarketingPage() {
  return <ImpactMarketingClient />;
}
