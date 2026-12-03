"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

function HeaderContent() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isCollectionActive =
    pathname === "/" || pathname.startsWith("/products");

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#E6DFD5] bg-[#FAF8F5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex flex-col">
          <span className="font-serif text-xl font-semibold tracking-[0.26em] text-[#181615] transition-colors group-hover:text-[#9A7B4F] sm:text-3xl">
            VELORA
          </span>
          <span className="text-[9px] font-medium uppercase tracking-[0.28em] text-[#7A7269] sm:text-[10px]">
            Maison de Maroquinerie
          </span>
        </Link>

        {/* Center Navigation Links (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          <span className="cursor-default text-xs font-normal uppercase tracking-[0.18em] text-[#5E5750]">
            Home
          </span>

          <Link
            href="/"
            aria-current={isCollectionActive ? "page" : undefined}
            className={`text-xs uppercase tracking-[0.18em] transition-colors ${
              isCollectionActive
                ? "font-semibold text-[#181615] underline decoration-[#181615] decoration-2 underline-offset-8"
                : "font-normal text-[#5E5750] hover:text-[#181615]"
            }`}
          >
            Collection
          </Link>

          <span className="cursor-default text-xs font-normal uppercase tracking-[0.18em] text-[#5E5750]">
            About
          </span>

          <span className="cursor-default text-xs font-normal uppercase tracking-[0.18em] text-[#5E5750]">
            Contact
          </span>
        </nav>

        {/* Right Icons: Profile + Cart Icon Only + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Profile Icon */}
          <button
            type="button"
            aria-label="Profile"
            title="Profile"
            className="cursor-pointer rounded-full p-2 text-[#181615] transition-colors hover:bg-[#EFEAE2] hover:text-[#9A7B4F]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
          </button>

          {/* Cart Icon Only with Item Count Badge */}
          <Link
            href="/cart"
            aria-label={`Shopping cart with ${totalItems} items`}
            title="Shopping Cart"
            className={`relative rounded-full p-2 transition-colors ${
              pathname === "/cart"
                ? "text-[#9A7B4F]"
                : "text-[#181615] hover:bg-[#EFEAE2] hover:text-[#9A7B4F]"
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#181615] px-1 text-[10px] font-semibold leading-none text-white">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="cursor-pointer rounded-full p-2 text-[#181615] transition-colors hover:bg-[#EFEAE2] md:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-5 w-5"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E6DFD5] bg-[#FAF8F5] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-3">
            <span className="py-1 text-xs font-normal uppercase tracking-[0.18em] text-[#5E5750]">
              Home
            </span>
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isCollectionActive ? "page" : undefined}
              className={`w-fit py-1 text-xs uppercase tracking-[0.18em] ${
                isCollectionActive
                  ? "font-semibold text-[#181615] underline decoration-[#181615] decoration-2 underline-offset-4"
                  : "text-[#5E5750]"
              }`}
            >
              Collection
            </Link>
            <span className="py-1 text-xs font-normal uppercase tracking-[0.18em] text-[#5E5750]">
              About
            </span>
            <span className="py-1 text-xs font-normal uppercase tracking-[0.18em] text-[#5E5750]">
              Contact
            </span>
          </div>
        </nav>
      )}
    </header>
  );
}

export function Header() {
  return (
    <Suspense
      fallback={
        <header className="fixed inset-x-0 top-0 z-40 h-[71px] border-b border-[#E6DFD5] bg-[#FAF8F5]/95 sm:h-[84px]" />
      }
    >
      <HeaderContent />
    </Suspense>
  );
}
