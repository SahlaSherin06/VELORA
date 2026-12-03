"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product, ProductImage } from "@/types/product";
import { useCart } from "@/context/CartContext";
import {
  formatCurrency,
  getDiscountPercentage,
  getEffectivePrice,
} from "@/lib/pricing";

interface ProductDetailsProps {
  product: Product;
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const { addToCart } = useCart();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const gallery: ProductImage[] =
    product.images && product.images.length > 0
      ? product.images
      : [
          {
            url: product.image,
            label: "Studio View",
            alt: product.name,
          },
        ];

  const activeImage = gallery[selectedIndex] ?? gallery[0];
  const effectivePrice = getEffectivePrice(product);
  const discountPct = getDiscountPercentage(product);
  const hasDiscount = discountPct > 0;
  const isOutOfStock = product.stock <= 0;

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => Math.min(product.stock, prev + 1));
  };

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#7A7269]"
      >
        <Link
          href="/"
          className="transition-colors hover:text-[#181615] hover:underline"
        >
          Collection
        </Link>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span className="font-medium text-[#181615]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Multi-View Image Gallery */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#E6DFD5] bg-[#F7F4EF]">
            <Image
              src={activeImage.url}
              alt={activeImage.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#181615] shadow-xs backdrop-blur-xs">
                {activeImage.label}
              </span>
              {hasDiscount && (
                <span className="rounded-full bg-[#9A7B4F] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                  Save {discountPct}%
                </span>
              )}
            </div>
          </div>

          {/* Thumbnail Switcher */}
          {gallery.length > 1 && (
            <div className="mt-4 grid grid-cols-3 gap-3">
              {gallery.map((img, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={img.url}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-pressed={isSelected}
                    className={`group cursor-pointer overflow-hidden rounded-xl border bg-white text-left transition-all ${
                      isSelected
                        ? "border-[#181615] ring-1 ring-[#181615]"
                        : "border-[#E6DFD5] opacity-80 hover:border-[#9A7B4F] hover:opacity-100"
                    }`}
                  >
                    <div className="relative aspect-square w-full bg-[#F7F4EF]">
                      <Image
                        src={img.url}
                        alt={img.alt}
                        fill
                        sizes="160px"
                        className="object-cover"
                      />
                    </div>
                    <p
                      className={`px-2 py-1.5 text-center text-[11px] font-medium tracking-wide ${
                        isSelected ? "text-[#181615]" : "text-[#6B6560]"
                      }`}
                    >
                      {img.label}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Product Specifications & Purchase Controls */}
        <div className="flex flex-col lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#9A7B4F]">
              {product.category}
            </span>
            {product.badge && (
              <span className="rounded-full border border-[#D8CFC2] bg-[#F3EFE8] px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4E4842]">
                {product.badge}
              </span>
            )}
          </div>

          <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#181615] sm:text-4xl">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="mt-3 flex items-center gap-2 text-xs text-[#6B6560]">
            <span className="font-semibold text-[#9A7B4F]">
              &#9733; {product.rating.toFixed(1)}
            </span>
            <span>&middot;</span>
            <span>{product.reviewsCount} atelier reviews</span>
          </div>

          {/* Pricing */}
          <div className="mt-5 flex items-baseline gap-3 border-b border-[#ECE6DC] pb-5">
            <span className="text-2xl font-semibold text-[#181615] sm:text-3xl">
              {formatCurrency(effectivePrice)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-base text-[#8C8278] line-through">
                  {formatCurrency(product.price)}
                </span>
                <span className="text-xs font-medium text-[#9A7B4F]">
                  You save {formatCurrency(product.price - effectivePrice)}
                </span>
              </>
            )}
          </div>

          {/* Full Description */}
          <p className="mt-5 text-sm leading-relaxed text-[#4E4842] sm:text-base">
            {product.fullDescription}
          </p>

          {/* Craftsmanship Details */}
          <dl className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-[#E6DFD5] bg-white p-5 sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#8C8278]">
                Colorway
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[#181615]">
                {product.color}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#8C8278]">
                Material
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[#181615]">
                {product.material}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#8C8278]">
                Dimensions
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[#181615]">
                {product.dimensions}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#8C8278]">
                Availability
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[#181615]">
                {isOutOfStock
                  ? "Currently Sold Out"
                  : `${product.stock} in atelier stock`}
              </dd>
            </div>
          </dl>

          {/* Quantity + Add to Cart */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex w-fit items-center rounded-full border border-[#D8CFC2] bg-white">
              <button
                type="button"
                onClick={handleDecrease}
                disabled={quantity <= 1 || isOutOfStock}
                aria-label="Decrease quantity"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-l-full text-base text-[#181615] transition-colors hover:bg-[#F3EFE8] disabled:cursor-not-allowed disabled:opacity-40"
              >
                -
              </button>
              <span className="min-w-10 text-center text-sm font-semibold text-[#181615]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={handleIncrease}
                disabled={quantity >= product.stock || isOutOfStock}
                aria-label="Increase quantity"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-r-full text-base text-[#181615] transition-colors hover:bg-[#F3EFE8] disabled:cursor-not-allowed disabled:opacity-40"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`flex-1 cursor-pointer rounded-full px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] transition-all ${
                isOutOfStock
                  ? "cursor-not-allowed bg-[#E6DFD5] text-[#8C8278]"
                  : justAdded
                  ? "bg-[#9A7B4F] text-white"
                  : "bg-[#181615] text-white hover:bg-[#9A7B4F]"
              }`}
            >
              {isOutOfStock
                ? "Sold Out"
                : justAdded
                ? "Added to Shopping Bag"
                : `Add to Bag — ${formatCurrency(effectivePrice * quantity)}`}
            </button>
          </div>

          {justAdded && (
            <div className="mt-3 flex items-center justify-between rounded-xl border border-[#D8CFC2] bg-[#F3EFE8] px-4 py-2.5 text-xs text-[#181615]">
              <span>Added to your VELORA bag.</span>
              <Link
                href="/cart"
                className="font-semibold text-[#9A7B4F] underline underline-offset-2 hover:text-[#181615]"
              >
                View Cart
              </Link>
            </div>
          )}

          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#6B6560] transition-colors hover:text-[#181615]"
            >
              <span>&larr;</span>
              <span>Back to Collection</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
