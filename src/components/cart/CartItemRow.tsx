"use client";

import Image from "next/image";
import Link from "next/link";
import type { CartItem } from "@/types/product";
import { formatCurrency, getEffectivePrice } from "@/lib/pricing";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export function CartItemRow({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemRowProps) {
  const { product, quantity } = item;
  const unitPrice = getEffectivePrice(product);
  const lineTotal = unitPrice * quantity;
  const hasDiscount =
    typeof product.discountPrice === "number" &&
    product.discountPrice < product.price;

  return (
    <li className="flex gap-4 border-b border-[#ECE6DC] py-4 last:border-b-0">
      <Link
        href={`/products/${product.id}`}
        className="relative h-22 w-20 shrink-0 overflow-hidden rounded-lg border border-[#E6DFD5] bg-[#F7F4EF]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="80px"
          className="object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link
              href={`/products/${product.id}`}
              className="text-sm font-medium text-[#181615] transition-colors hover:text-[#9A7B4F]"
            >
              {product.name}
            </Link>
            <p className="mt-0.5 text-xs text-[#7A7269]">
              {product.color} &middot; {product.category}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onRemove(product.id)}
            aria-label={`Remove ${product.name} from cart`}
            title="Remove item"
            className="cursor-pointer rounded-full p-1.5 text-[#8C8278] transition-colors hover:bg-[#F3EFE8] hover:text-red-700"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="inline-flex items-center rounded-full border border-[#D8CFC2] bg-white">
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
              disabled={quantity <= 1}
              aria-label={`Decrease quantity of ${product.name}`}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-l-full text-sm text-[#181615] transition-colors hover:bg-[#F3EFE8] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
            >
              -
            </button>
            <span className="min-w-7 text-center text-xs font-medium text-[#181615]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
              disabled={quantity >= product.stock}
              aria-label={`Increase quantity of ${product.name}`}
              className="flex h-7 w-7 cursor-pointer items-center justify-center text-sm text-[#181615] transition-colors hover:bg-[#F3EFE8] disabled:cursor-not-allowed disabled:opacity-40 rounded-r-full"
            >
              +
            </button>
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold text-[#181615]">
              {formatCurrency(lineTotal)}
            </p>
            {hasDiscount && (
              <p className="text-[11px] text-[#8C8278] line-through">
                {formatCurrency(product.price * quantity)}
              </p>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
