import { createClient } from "@sanity/client";

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-02-25",
  useCdn: process.env.NODE_ENV === "production",
});

// GROQ queries
export const queries = {
  allCaseStudies: `*[_type == "caseStudy"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    brandName,
    "brandLogo": brandLogo.asset->url,
    industry,
    socialMediaImpressions,
    revenueIncrease,
    "videoUGCUrl": videoUGC.asset->url,
    "coverImage": coverImage.asset->url,
    excerpt,
    content,
    publishedAt
  }`,

  caseStudyBySlug: `*[_type == "caseStudy" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    brandName,
    "brandLogo": brandLogo.asset->url,
    industry,
    socialMediaImpressions,
    revenueIncrease,
    "videoUGCUrl": videoUGC.asset->url,
    "coverImage": coverImage.asset->url,
    excerpt,
    content,
    publishedAt
  }`,

  allProducts: `*[_type == "product"] | order(name asc) {
    _id,
    name,
    slug,
    description,
    dimensions,
    thermalRating,
    basePrice,
    volumeSteps,
    "imageUrl": image.asset->url,
    features,
    category
  }`,

  allFaqItems: `*[_type == "faqItem"] | order(order asc) {
    _id,
    question,
    answer,
    category
  }`,

  allTeamMembers: `*[_type == "teamMember"] | order(order asc) {
    _id,
    name,
    role,
    "imageUrl": image.asset->url,
    linkedIn,
    bio
  }`,
};

export async function fetchSanity<T>(query: string, params?: Record<string, unknown>): Promise<T> {
  return sanityClient.fetch<T>(query, params || {});
}
