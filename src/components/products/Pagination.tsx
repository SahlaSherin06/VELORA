"use client";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label="Product pagination"
      className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#E6DFD5] pt-6 sm:flex-row"
    >
      <p className="text-xs text-[#6B6560]">
        Showing <span className="font-medium text-[#181615]">{startItem}</span>
        &ndash;
        <span className="font-medium text-[#181615]">{endItem}</span> of{" "}
        <span className="font-medium text-[#181615]">{totalItems}</span> pieces
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="cursor-pointer rounded-full border border-[#D8CFC2] bg-white px-4 py-2 text-xs font-medium text-[#181615] transition-colors hover:border-[#181615] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        <div className="flex items-center gap-1.5">
          {pages.map((page) => {
            const isActive = page === currentPage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                aria-current={isActive ? "page" : undefined}
                aria-label={`Page ${page}`}
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-[#181615] text-white"
                    : "border border-[#D8CFC2] bg-white text-[#4E4842] hover:border-[#181615] hover:text-[#181615]"
                }`}
              >
                {page}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="cursor-pointer rounded-full border border-[#D8CFC2] bg-white px-4 py-2 text-xs font-medium text-[#181615] transition-colors hover:border-[#181615] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </nav>
  );
}
