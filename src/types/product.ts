export type ProductCategory =
  | "Totes"
  | "Crossbody"
  | "Shoulder Bags"
  | "Clutches"
  | "Mini Bags";

export interface Product {
  id: number;
  name: string;
  description: string;
  fullDescription: string;
  price: number;
  discountPrice?: number;
  category: ProductCategory;
  image: string;
  color: string;
  material: string;
  dimensions: string;
  rating: number;
  reviewsCount: number;
  stock: number;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type SortOption = "featured" | "price-asc" | "price-desc";
