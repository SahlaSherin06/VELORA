"use client";

import { useEffect, useRef, useState } from "react";
import type { ProductCategory, SortOption } from "@/types/product";

const CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "Totes",
  "Crossbody",
  "Shoulder Bags",
  "Clutches",
  "Mini Bags",
];

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "new-arrivals", label: "New Arrivals" },
  { value: "rating-desc", label: "Rating: High to Low" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

interface ProductToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchError: string | null;
  selectedCategory: "All" | ProductCategory;
  onCategoryChange: (category: "All" | ProductCategory) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalResults: number;
  isLoading: boolean;
}

export function ProductToolbar({
  searchQuery,
  onSearchChange,
  searchError,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  totalResults,
  isLoading,
}: ProductToolbarProps) {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  const activeSortLabel =
    SORT_OPTIONS.find((option) => option.value === sortBy)?.label ?? "Featured";

  useEffect(() => {
    if (!isSortOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSortOpen]);

  return (
    <section
      aria-label="Search, filter, and sort handbags"
      className="mb-8 space-y-5 rounded-2xl border border-[#E6DFD5] bg-white p-4 shadow-xs sm:p-6"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 md:max-w-md">
          <label htmlFor="product-search" className="sr-only">
            Search handbags by name or category
          </label>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C8278]"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
          <input
            id="product-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name or category (e.g. Aurelia, Totes)..."
            maxLength={60}
            aria-invalid={Boolean(searchError)}
            className="w-full rounded-full border border-[#D8CFC2] bg-[#FAF8F5] py-2.5 pr-10 pl-10 text-sm text-[#181615] placeholder:text-[#8C8278] outline-none transition-colors focus:border-[#9A7B4F] focus:bg-white"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full p-1 text-xs text-[#7A7269] hover:bg-[#ECE6DC] hover:text-[#181615]"
            >
              ✕
            </button>
          )}
        </div>

        {/* Sort & Result Count */}
        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <p className="text-xs font-medium tracking-wide text-[#7A7269]">
            {isLoading
              ? "Loading pieces..."
              : `${totalResults} ${totalResults === 1 ? "piece" : "pieces"}`}
          </p>

          {/* Custom Styled Dropdown (Consistent on Mobile & Desktop) */}
          <div ref={sortRef} className="relative flex items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6B6560]">
              Sort
            </span>

            <button
              type="button"
              onClick={() => setIsSortOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={isSortOpen}
              aria-label={`Sort handbags, current selection ${activeSortLabel}`}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D8CFC2] bg-[#FAF8F5] px-4 py-2 text-xs font-medium text-[#181615] transition-colors hover:border-[#9A7B4F] focus:border-[#9A7B4F] focus:bg-white focus:outline-none"
            >
              <span>{activeSortLabel}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className={`h-3.5 w-3.5 text-[#6B6560] transition-transform duration-200 ${
                  isSortOpen ? "rotate-180" : ""
                }`}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </button>

            {isSortOpen && (
              <ul
                role="listbox"
                aria-label="Sort options"
                className="absolute top-full right-0 z-20 mt-2 w-52 rounded-2xl border border-[#E6DFD5] bg-white p-1.5 shadow-lg"
              >
                {SORT_OPTIONS.map((option) => {
                  const isSelected = option.value === sortBy;
                  return (
                    <li key={option.value} role="option" aria-selected={isSelected}>
                      <button
                        type="button"
                        onClick={() => {
                          onSortChange(option.value);
                          setIsSortOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2 text-left text-xs transition-colors ${
                          isSelected
                            ? "bg-[#FAF8F5] font-semibold text-[#181615]"
                            : "text-[#5E5750] hover:bg-[#FAF8F5] hover:text-[#181615]"
                        }`}
                      >
                        <span>{option.label}</span>
                        {isSelected && (
                          <span className="text-[#9A7B4F]">&#10003;</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>

      {searchError && (
        <p role="alert" className="text-xs text-red-600">
          {searchError}
        </p>
      )}

      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2 border-t border-[#F0EAE0] pt-4">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              aria-pressed={isActive}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all ${
                isActive
                  ? "bg-[#181615] text-white shadow-xs"
                  : "border border-[#E6DFD5] bg-[#FAF8F5] text-[#4E4842] hover:border-[#9A7B4F] hover:text-[#181615]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </section>
  );
}
