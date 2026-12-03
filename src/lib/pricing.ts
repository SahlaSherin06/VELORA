import type { Product } from "@/types/product";

export function getEffectivePrice(product: Product): number {
  return product.discountPrice ?? product.price;
}

export function getDiscountPercentage(product: Product): number {
  if (!product.discountPrice || product.discountPrice >= product.price) {
    return 0;
  }
  return Math.round(
    ((product.price - product.discountPrice) / product.price) * 100
  );
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
