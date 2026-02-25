export interface CaseStudyEntity {
  id: string;
  title: string;
  slug: string;
  brandName: string;
  brandLogo: string;
  industry: "matcha" | "coffee" | "juice" | "wellness" | "other";
  socialMediaImpressions: number;
  revenueIncrease?: number;
  videoUGCUrl?: string;
  coverImage: string;
  excerpt: string;
  content: unknown[];
  publishedAt: string;
}
