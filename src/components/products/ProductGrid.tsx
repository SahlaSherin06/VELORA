"use client";

import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onResetFilters: () => void;
}

function ProductSkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E6DFD5] bg-white">
      <div className="aspect-[4/5] w-full animate-pulse bg-[#EFEAE2]" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-24 animate-pulse rounded bg-[#EFEAE2]" />
        <div className="h-5 w-4/5 animate-pulse rounded bg-[#EFEAE2]" />
        <div className="h-3 w-full animate-pulse rounded bg-[#EFEAE2]" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-[#EFEAE2]" />
        <div className="pt-2">
          <div className="h-5 w-20 animate-pulse rounded bg-[#EFEAE2]" />
          <div className="mt-3 h-10 w-full animate-pulse rounded-full bg-[#EFEAE2]" />
        </div>
      </div>
    </div>
  );
}

export function ProductGrid({
  products,
  isLoading,
  error,
  onRetry,
  onResetFilters,
}: ProductGridProps) {
  if (isLoading) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading luxury handbags"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {Array.from({ length: 8 }).map((_, index) => (
          <ProductSkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="mx-auto my-12 max-w-lg rounded-2xl border border-red-200 bg-white p-8 text-center shadow-xs"
      >
        <p className="font-serif text-2xl font-semibold text-[#181615]">
          Unable to Load Collection
        </p>
        <p className="mt-2 text-sm text-[#6B6560]">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 cursor-pointer rounded-full bg-[#181615] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#9A7B4F]"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="mx-auto my-12 max-w-lg rounded-2xl border border-[#E6DFD5] bg-white p-8 text-center shadow-xs">
        <p className="font-serif text-2xl font-semibold text-[#181615]">
          No Matching Handbags
        </p>
        <p className="mt-2 text-sm text-[#6B6560]">
          We could not find any pieces matching your current search or category
          selection.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 cursor-pointer rounded-full border border-[#181615] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#181615] transition-colors hover:bg-[#181615] hover:text-white"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
