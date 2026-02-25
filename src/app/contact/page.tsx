import type { Metadata } from "next";
import { ContactClient } from "./ContactClient";

export const metadata: Metadata = {
  title: "Transformez Votre Packaging en Investissement | Contact",
  description:
    "Réponse sous 24h avec estimation ROI personnalisée. Transformez votre packaging en investissement rentable — contactez Capsa.",
};

export default function ContactPage() {
  return <ContactClient />;
}
