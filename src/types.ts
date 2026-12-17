export interface ShirtColor {
  id: string;
  name: string;
  hex: string;
  isDark: boolean;
}

export interface DesignMeta {
  id: string;
  title: string;
  collection: string;
  price: number;
}

export interface CampaignModel {
  id: string;
  name: string;
  gender: 'male' | 'female';
  role: string;
  bio: string;
  photoUrl: string;
  featuredDesignId: string;
  defaultColorId: string;
}

export interface Product {
  id: string;
  name: string;
  designId: string;
  collection: string;
  silhouettes: string[];
  tag: string;
  price: number;
  defaultColor: string;
  defaultModel: 'male' | 'female';
  backDesignId?: string | null;
  description: string;
  modelId: string;
  availableColors: string[];
  availableSizes: string[];
  customArtworkUrl?: string | null;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  designId: string;
  colorId: string;
  size: string;
  price: number;
  qty: number;
}

export interface CollectionCardData {
  id: string;
  filterValue: string;
  name: string;
  subtitle: string;
  description: string;
  modelType: 'male' | 'female';
  colorId: string;
  designId: string;
}
