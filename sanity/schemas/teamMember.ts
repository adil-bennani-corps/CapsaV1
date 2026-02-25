export const teamMember = {
  name: "teamMember",
  title: "Membre de l'équipe",
  type: "document",
  fields: [
    { name: "name", title: "Nom", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "role", title: "Rôle", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "image", title: "Photo", type: "image", options: { hotspot: true } },
    { name: "linkedIn", title: "LinkedIn URL", type: "url" },
    { name: "bio", title: "Bio", type: "text", rows: 3 },
    { name: "order", title: "Ordre d'affichage", type: "number" },
  ],
  preview: {
    select: { title: "name", subtitle: "role", media: "image" },
  },
};
