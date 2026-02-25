export interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
}

export interface VolumeStep {
  minQty: number;
  pricePerUnit: number;
}

export interface ProductEntity {
  id: string;
  name: string;
  slug: string;
  description: string;
  dimensions: ProductDimensions;
  thermalRating: number;
  basePrice: number;
  volumeSteps: VolumeStep[];
  imageUrl?: string;
  features: string[];
  category: "isotherme" | "standard" | "premium";
}
