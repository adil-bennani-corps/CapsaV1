export type ProductFormat = "single-cup" | "double-cup" | "custom" | "bowl" | "bottle";
export type ProductMaterial = "rpet" | "coton" | "kraft" | "non-tisse";
export type ProductFinish = "mat" | "brillant" | "soft-touch";

export interface CatalogProduct {
  id: string;
  name: string;
  slug: string;
  format: ProductFormat;
  material: ProductMaterial;
  finish: ProductFinish;
  priceFrom: number;
  moq: number;
  thermalRetention: number;
  maxLoad: number;
  image: string;
  isNew?: boolean;
  isBestseller?: boolean;
  description: string;
}

export const CATALOG: CatalogProduct[] = [
  {
    id: "sc-rpet-st",
    name: "Single Cup — rPET Soft-Touch",
    slug: "single-cup-rpet-soft-touch",
    format: "single-cup",
    material: "rpet",
    finish: "soft-touch",
    priceFrom: 0.30,
    moq: 500,
    thermalRetention: 120,
    maxLoad: 5,
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80",
    isBestseller: true,
    description: "Notre best-seller. Isolation triple couche brevetée, finition soft-touch premium. 120 min de maintien thermique garanti.",
  },
  {
    id: "sc-coton-mat",
    name: "Single Cup — Coton Bio Mat",
    slug: "single-cup-coton-bio-mat",
    format: "single-cup",
    material: "coton",
    finish: "mat",
    priceFrom: 0.45,
    moq: 500,
    thermalRetention: 90,
    maxLoad: 4,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80",
    description: "Coton biologique certifié GOTS. Toucher naturel, rendu premium. Idéal pour les marques éco-responsables.",
  },
  {
    id: "dc-rpet-st",
    name: "Double Cup — rPET Soft-Touch",
    slug: "double-cup-rpet-soft-touch",
    format: "double-cup",
    material: "rpet",
    finish: "soft-touch",
    priceFrom: 0.40,
    moq: 300,
    thermalRetention: 120,
    maxLoad: 8,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80",
    isNew: true,
    description: "Format double pour les commandes en duo. Même technologie triple couche, capacité doublée.",
  },
  {
    id: "dc-kraft-bri",
    name: "Double Cup — Kraft Brillant",
    slug: "double-cup-kraft-brillant",
    format: "double-cup",
    material: "kraft",
    finish: "brillant",
    priceFrom: 0.35,
    moq: 500,
    thermalRetention: 90,
    maxLoad: 6,
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80",
    description: "Kraft premium haute densité avec finition brillante. Effet luxe immédiat, impression couleurs vives.",
  },
  {
    id: "bowl-rpet-st",
    name: "Bowl Carrier — rPET Soft-Touch",
    slug: "bowl-carrier-rpet-soft-touch",
    format: "bowl",
    material: "rpet",
    finish: "soft-touch",
    priceFrom: 0.50,
    moq: 300,
    thermalRetention: 120,
    maxLoad: 10,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
    isNew: true,
    description: "Conçu pour les bowls et salades. Base renforcée anti-fuite, compartiment stabilisateur intégré.",
  },
  {
    id: "bottle-nt-mat",
    name: "Bottle Sleeve — Non-Tissé Mat",
    slug: "bottle-sleeve-non-tisse-mat",
    format: "bottle",
    material: "non-tisse",
    finish: "mat",
    priceFrom: 0.25,
    moq: 1000,
    thermalRetention: 60,
    maxLoad: 3,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80",
    description: "Sleeve ajustable pour bouteilles de jus et smoothies. Légèreté maximale, impact visuel garanti.",
  },
  {
    id: "custom-full",
    name: "Custom — Sur-Mesure Intégral",
    slug: "custom-sur-mesure-integral",
    format: "custom",
    material: "rpet",
    finish: "soft-touch",
    priceFrom: 0.60,
    moq: 200,
    thermalRetention: 120,
    maxLoad: 12,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
    description: "Format entièrement sur-mesure. Dimensions, matériaux et finitions choisis avec notre équipe d'ingénieurs.",
  },
  {
    id: "sc-nt-bri",
    name: "Single Cup — Non-Tissé Brillant",
    slug: "single-cup-non-tisse-brillant",
    format: "single-cup",
    material: "non-tisse",
    finish: "brillant",
    priceFrom: 0.28,
    moq: 1000,
    thermalRetention: 60,
    maxLoad: 3,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    description: "Option économique. Non-tissé haute densité avec finition brillante pour un rendu visuel impactant.",
  },
];

export const FORMAT_LABELS: Record<ProductFormat, string> = {
  "single-cup": "Single Cup",
  "double-cup": "Double Cup",
  custom: "Custom",
  bowl: "Bowl",
  bottle: "Bottle",
};

export const MATERIAL_LABELS: Record<ProductMaterial, string> = {
  rpet: "rPET recyclé",
  coton: "Coton bio",
  kraft: "Kraft premium",
  "non-tisse": "Non-tissé",
};

export const FINISH_LABELS: Record<ProductFinish, string> = {
  mat: "Mat",
  brillant: "Brillant",
  "soft-touch": "Soft-touch",
};
