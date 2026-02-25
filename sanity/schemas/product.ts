export const product = {
  name: "product",
  title: "Produit",
  type: "document",
  fields: [
    { name: "name", title: "Nom", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "name" }, validation: (Rule: any) => Rule.required() },
    { name: "description", title: "Description", type: "text", rows: 4 },
    {
      name: "dimensions",
      title: "Dimensions",
      type: "object",
      fields: [
        { name: "width", title: "Largeur (cm)", type: "number" },
        { name: "height", title: "Hauteur (cm)", type: "number" },
        { name: "depth", title: "Profondeur (cm)", type: "number" },
      ],
    },
    { name: "thermalRating", title: "Performance thermique (heures)", type: "number" },
    { name: "basePrice", title: "Prix de base (€)", type: "number" },
    {
      name: "volumeSteps",
      title: "Paliers de volume",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "minQty", title: "Quantité minimum", type: "number" },
            { name: "pricePerUnit", title: "Prix unitaire (€)", type: "number" },
          ],
        },
      ],
    },
    { name: "image", title: "Image", type: "image", options: { hotspot: true } },
    { name: "features", title: "Caractéristiques", type: "array", of: [{ type: "string" }] },
    {
      name: "category",
      title: "Catégorie",
      type: "string",
      options: {
        list: [
          { title: "Isotherme", value: "isotherme" },
          { title: "Standard", value: "standard" },
          { title: "Premium", value: "premium" },
        ],
      },
    },
  ],
  preview: {
    select: { title: "name", subtitle: "category", media: "image" },
  },
};
