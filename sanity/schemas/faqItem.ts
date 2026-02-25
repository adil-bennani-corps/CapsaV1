export const faqItem = {
  name: "faqItem",
  title: "FAQ",
  type: "document",
  fields: [
    { name: "question", title: "Question", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "answer", title: "Réponse", type: "text", rows: 5, validation: (Rule: any) => Rule.required() },
    {
      name: "category",
      title: "Catégorie",
      type: "string",
      options: {
        list: [
          { title: "Commandes", value: "orders" },
          { title: "Produits", value: "products" },
          { title: "Logistique", value: "logistics" },
          { title: "Personnalisation", value: "customization" },
          { title: "Conformité", value: "compliance" },
        ],
      },
    },
    { name: "order", title: "Ordre d'affichage", type: "number" },
  ],
  preview: {
    select: { title: "question", subtitle: "category" },
  },
};
