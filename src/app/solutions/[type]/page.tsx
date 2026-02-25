import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionTypeClient } from "./SolutionTypeClient";

const solutionTypes = {
  isotherme: {
    title: "Sac Isotherme Premium",
    description: "Notre sac isotherme signature, conçu pour les franchises lifestyle et wellness.",
  },
  standard: {
    title: "Sac Standard Réutilisable",
    description: "Solution réutilisable haute qualité pour les besoins quotidiens de vos clients.",
  },
  premium: {
    title: "Collection Premium",
    description: "L'excellence du packaging : matériaux nobles, finitions luxe, une expérience incomparable.",
  },
};

type SolutionType = keyof typeof solutionTypes;

export function generateStaticParams() {
  return Object.keys(solutionTypes).map((type) => ({ type }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}): Metadata {
  return {
    title: "Solutions Capsa",
    description: "Découvrez nos solutions de packaging premium.",
  };
}

export default async function SolutionTypePage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;

  if (!solutionTypes[type as SolutionType]) {
    notFound();
  }

  const solution = solutionTypes[type as SolutionType];
  return <SolutionTypeClient title={solution.title} description={solution.description} type={type} />;
}
