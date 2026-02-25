export interface DesignConfig {
  primaryColor: string;
  secondaryColor: string;
  material: "kraft" | "coton" | "rpet" | "non-tisse";
  logoUrl?: string;
  finish: "mat" | "brillant" | "soft-touch";
}

export interface LeadEntity {
  id: string;
  name: string;
  company: string;
  email: string;
  phone?: string;
  role?: string;
  monthlyVolume: number;
  estimatedROI: number;
  designConfig: DesignConfig;
  message?: string;
  source: "calculator" | "studio" | "contact" | "direct";
  createdAt: string;
}
