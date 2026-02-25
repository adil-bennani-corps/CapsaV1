export const caseStudy = {
  name: "caseStudy",
  title: "Étude de Cas",
  type: "document",
  fields: [
    { name: "title", title: "Titre", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (Rule: any) => Rule.required() },
    { name: "brandName", title: "Nom de la marque", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "brandLogo", title: "Logo de la marque", type: "image", options: { hotspot: true } },
    {
      name: "industry",
      title: "Industrie",
      type: "string",
      options: {
        list: [
          { title: "Matcha", value: "matcha" },
          { title: "Coffee", value: "coffee" },
          { title: "Juice", value: "juice" },
          { title: "Wellness", value: "wellness" },
          { title: "Autre", value: "other" },
        ],
      },
    },
    { name: "socialMediaImpressions", title: "Impressions Social Media", type: "number" },
    { name: "revenueIncrease", title: "Augmentation du revenu (%)", type: "number" },
    { name: "videoUGC", title: "Vidéo UGC", type: "file" },
    { name: "coverImage", title: "Image de couverture", type: "image", options: { hotspot: true }, validation: (Rule: any) => Rule.required() },
    { name: "excerpt", title: "Extrait", type: "text", rows: 3 },
    { name: "content", title: "Contenu", type: "array", of: [{ type: "block" }, { type: "image" }] },
    { name: "publishedAt", title: "Date de publication", type: "datetime" },
  ],
  preview: {
    select: { title: "title", subtitle: "brandName", media: "coverImage" },
  },
};
