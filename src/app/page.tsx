"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Product, ProductCategory, SortOption } from "@/types/product";
import { getProducts } from "@/services/productService";
import { getEffectivePrice } from "@/lib/pricing";
import { ProductToolbar } from "@/components/products/ProductToolbar";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Pagination } from "@/components/products/Pagination";

const ITEMS_PER_PAGE = 8;

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchError, setSearchError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    let isCancelled = false;

    getProducts()
      .then((data) => {
        if (!isCancelled) {
          setProducts(data);
        }
      })
      .catch((err) => {
        if (!isCancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load products."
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
  }, [reloadCount]);

  const handleRetry = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setReloadCount((prev) => prev + 1);
  }, []);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
    const trimmed = value.trim();
    if (trimmed.length > 0 && /^[^a-zA-Z0-9\s-]+$/.test(trimmed)) {
      setSearchError("Please enter letters or numbers to search handbags.");
    } else {
      setSearchError(null);
    }
  };

  const handleCategoryChange = (category: "All" | ProductCategory) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSortChange = (sort: SortOption) => {
    setSortBy(sort);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSearchError(null);
    setSelectedCategory("All");
    setSortBy("featured");
    setCurrentPage(1);
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === "new-arrivals") {
      return [...filtered].sort((a, b) => {
        const aIsNew = a.badge === "New Arrival" ? 0 : 1;
        const bIsNew = b.badge === "New Arrival" ? 0 : 1;
        if (aIsNew !== bIsNew) return aIsNew - bIsNew;
        return b.id - a.id;
      });
    }

    if (sortBy === "rating-desc") {
      return [...filtered].sort((a, b) => {
        if (b.rating !== a.rating) return b.rating - a.rating;
        return b.reviewsCount - a.reviewsCount;
      });
    }

    if (sortBy === "price-asc") {
      return [...filtered].sort(
        (a, b) => getEffectivePrice(a) - getEffectivePrice(b)
      );
    }

    if (sortBy === "price-desc") {
      return [...filtered].sort(
        (a, b) => getEffectivePrice(b) - getEffectivePrice(a)
      );
    }

    return filtered;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, safeCurrentPage]);

  const handlePageChange = (page: number) => {
    const nextPage = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Editorial Intro */}
      <section className="mb-8 text-center sm:mb-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#9A7B4F]">
          Atelier Collection
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#181615] sm:text-5xl">
          Luxury Ladies Handbags
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#6B6560] sm:text-base">
          Sculpted silhouettes handcrafted in full-grain Italian calfskin,
          velvety suede, and silk satin for effortless elegance from day to
          evening.
        </p>
      </section>

      {/* Search, Category Filter & Sort */}
      <ProductToolbar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        searchError={searchError}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        sortBy={sortBy}
        onSortChange={handleSortChange}
        totalResults={filteredProducts.length}
        isLoading={isLoading}
      />

      {/* Product Grid / States */}
      <ProductGrid
        products={paginatedProducts}
        isLoading={isLoading}
        error={error}
        onRetry={handleRetry}
        onResetFilters={handleResetFilters}
      />

      {/* Pagination */}
      {!isLoading && !error && filteredProducts.length > 0 && (
        <Pagination
          currentPage={safeCurrentPage}
          totalPages={totalPages}
          totalItems={filteredProducts.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
