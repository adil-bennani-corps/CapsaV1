import { z } from "zod/v4";

export const quoteRequestSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  company: z.string().min(2, "Le nom de l'entreprise est requis"),
  email: z.email("Adresse email invalide"),
  phone: z.string().optional(),
  role: z.string().optional(),
  monthlyVolume: z
    .number()
    .min(100, "Volume minimum : 100 unités")
    .max(1_000_000, "Veuillez nous contacter pour les très gros volumes"),
  estimatedROI: z.number().optional(),
  designConfig: z
    .object({
      primaryColor: z.string(),
      secondaryColor: z.string(),
      material: z.enum(["kraft", "coton", "rpet", "non-tisse"]),
      logoUrl: z.string().optional(),
      finish: z.enum(["mat", "brillant", "soft-touch"]),
    })
    .optional(),
  message: z.string().max(2000).optional(),
  source: z.enum(["calculator", "studio", "contact", "direct"]),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;

export const contactFormSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  company: z.string().min(2, "Le nom de l'entreprise est requis"),
  email: z.email("Adresse email invalide"),
  phone: z.string().optional(),
  message: z.string().min(10, "Votre message doit contenir au moins 10 caractères"),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const designPreviewSchema = z.object({
  logoBase64: z.string().optional(),
  logoUrl: z.url().optional(),
  primaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Couleur hexadécimale invalide"),
  secondaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Couleur hexadécimale invalide"),
  material: z.enum(["kraft", "coton", "rpet", "non-tisse"]),
  finish: z.enum(["mat", "brillant", "soft-touch"]),
});

export type DesignPreviewInput = z.infer<typeof designPreviewSchema>;
