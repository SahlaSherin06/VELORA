"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import {
  formatCurrency,
  getDiscountPercentage,
  getEffectivePrice,
} from "@/lib/pricing";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const discountPct = getDiscountPercentage(product);
  const effectivePrice = getEffectivePrice(product);
  const hasDiscount = discountPct > 0;
  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DFD5] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#CFC4B4] hover:shadow-md">
      {/* Product Image */}
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#F7F4EF]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-[#181615]/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-xs">
              {product.badge}
            </span>
          )}
          {hasDiscount && (
            <span className="rounded-full bg-[#9A7B4F] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
              -{discountPct}%
            </span>
          )}
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#8C8278]">
          <span>{product.category}</span>
          <span>{product.color}</span>
        </div>

        <Link href={`/products/${product.id}`} className="mt-1.5 block">
          <h2 className="font-serif text-xl font-semibold leading-snug text-[#181615] transition-colors group-hover:text-[#9A7B4F]">
            {product.name}
          </h2>
        </Link>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#6B6560]">
          {product.description}
        </p>

        {/* Price + Rating + Action */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-base font-semibold text-[#181615]">
                {formatCurrency(effectivePrice)}
              </span>
              {hasDiscount && (
                <span className="text-xs text-[#8C8278] line-through">
                  {formatCurrency(product.price)}
                </span>
              )}
            </div>

            <div
              aria-label={`Rated ${product.rating.toFixed(1)} out of 5 from ${product.reviewsCount} reviews`}
              className="flex items-center gap-1 text-xs text-[#6B6560]"
            >
              <span className="text-[#9A7B4F]">&#9733;</span>
              <span className="font-medium text-[#181615]">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-[11px] text-[#8C8278]">
                ({product.reviewsCount})
              </span>
            </div>
          </div>

          <div className="mt-3.5 flex items-center gap-2">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`flex-1 cursor-pointer rounded-full px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] transition-all ${
                isOutOfStock
                  ? "cursor-not-allowed bg-[#E6DFD5] text-[#8C8278]"
                  : justAdded
                  ? "bg-[#9A7B4F] text-white"
                  : "bg-[#181615] text-white hover:bg-[#9A7B4F]"
              }`}
            >
              {isOutOfStock
                ? "Out of Stock"
                : justAdded
                ? "Added to Bag"
                : "Add to Cart"}
            </button>

            <Link
              href={`/products/${product.id}`}
              aria-label={`View details for ${product.name}`}
              className="rounded-full border border-[#D8CFC2] px-3.5 py-2.5 text-xs font-medium text-[#4E4842] transition-colors hover:border-[#181615] hover:text-[#181615]"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
