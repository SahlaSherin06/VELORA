export type ProductCategory =
  | "Totes"
  | "Crossbody"
  | "Shoulder Bags"
  | "Clutches"
  | "Mini Bags";

export interface ProductImage {
  url: string;
  label: string;
  alt: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  fullDescription: string;
  price: number;
  discountPrice?: number;
  category: ProductCategory;
  image: string;
  images?: ProductImage[];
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

export type SortOption =
  | "featured"
  | "new-arrivals"
  | "rating-desc"
  | "price-asc"
  | "price-desc";
