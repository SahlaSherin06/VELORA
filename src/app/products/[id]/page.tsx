"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import type { Product } from "@/types/product";
import { getProductById } from "@/services/productService";
import { ProductDetails } from "@/components/products/ProductDetails";

function ProductDetailsSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 h-4 w-48 animate-pulse rounded bg-[#EFEAE2]" />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="aspect-[4/5] w-full animate-pulse rounded-2xl bg-[#EFEAE2]" />
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="aspect-square animate-pulse rounded-xl bg-[#EFEAE2]" />
            <div className="aspect-square animate-pulse rounded-xl bg-[#EFEAE2]" />
            <div className="aspect-square animate-pulse rounded-xl bg-[#EFEAE2]" />
          </div>
        </div>
        <div className="space-y-4 lg:col-span-6">
          <div className="h-4 w-28 animate-pulse rounded bg-[#EFEAE2]" />
          <div className="h-10 w-3/4 animate-pulse rounded bg-[#EFEAE2]" />
          <div className="h-6 w-32 animate-pulse rounded bg-[#EFEAE2]" />
          <div className="h-24 w-full animate-pulse rounded bg-[#EFEAE2]" />
          <div className="h-32 w-full animate-pulse rounded-2xl bg-[#EFEAE2]" />
          <div className="h-12 w-full animate-pulse rounded-full bg-[#EFEAE2]" />
        </div>
      </div>
    </div>
  );
}

function ProductDetailContent() {
  const params = useParams<{ id: string }>();
  const productId = params?.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    if (!productId) return;
    let isCancelled = false;

    getProductById(productId)
      .then((data) => {
        if (!isCancelled) {
          setProduct(data);
        }
      })
      .catch((err) => {
        if (!isCancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load product details."
          );
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [productId, reloadCount]);

  const handleRetry = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setReloadCount((prev) => prev + 1);
  }, []);

  if (isLoading) {
    return <ProductDetailsSkeleton />;
  }

  if (error || !product) {
    return (
      <div className="mx-auto my-16 max-w-lg px-4">
        <div
          role="alert"
          className="rounded-2xl border border-[#E6DFD5] bg-white p-8 text-center shadow-xs"
        >
          <h1 className="font-serif text-2xl font-semibold text-[#181615]">
            Piece Not Available
          </h1>
          <p className="mt-2 text-sm text-[#6B6560]">
            {error ?? "This handbag could not be found in our collection."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleRetry}
              className="cursor-pointer rounded-full border border-[#D8CFC2] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#4E4842] transition-colors hover:border-[#181615] hover:text-[#181615]"
            >
              Retry
            </button>
            <Link
              href="/"
              className="rounded-full bg-[#181615] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#9A7B4F]"
            >
              Back to Collection
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <ProductDetails product={product} />;
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<ProductDetailsSkeleton />}>
      <ProductDetailContent />
    </Suspense>
  );
}
