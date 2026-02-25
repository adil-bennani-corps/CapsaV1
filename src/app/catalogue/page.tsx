import type { Metadata } from "next";
import { CatalogueClient } from "./CatalogueClient";

export const metadata: Metadata = {
  title: "Catalogue Formats & Designs | Capsa",
  description:
    "Découvrez tous les formats Capsa : Single Cup, Double Cup, Bowl, Bottle et Custom. Filtrez par matériau, finition et format pour trouver le packaging idéal.",
};

export default function CataloguePage() {
  return <CatalogueClient />;
}
