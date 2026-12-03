"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/pricing";
import { CartItemRow } from "@/components/cart/CartItemRow";

interface CheckoutFormState {
  fullName: string;
  email: string;
  address: string;
}

interface CheckoutFormErrors {
  fullName?: string;
  email?: string;
  address?: string;
}

const INITIAL_FORM: CheckoutFormState = {
  fullName: "",
  email: "",
  address: "",
};

function validateCheckout(form: CheckoutFormState): CheckoutFormErrors {
  const errors: CheckoutFormErrors = {};

  if (form.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (form.address.trim().length < 8) {
    errors.address = "Please enter a complete delivery address.";
  }

  return errors;
}

export default function CartPage() {
  const {
    items,
    totalItems,
    subtotalAmount,
    totalAmount,
    totalSavings,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [form, setForm] = useState<CheckoutFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<CheckoutFormErrors>({});
  const [orderPlacedName, setOrderPlacedName] = useState<string | null>(null);

  const handleCheckoutSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateCheckout(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setOrderPlacedName(form.fullName.trim());
    clearCart();
    setForm(INITIAL_FORM);
  };

  if (orderPlacedName) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-[#D8CFC2] bg-white p-8 text-center shadow-xs">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#9A7B4F]/15 text-[#9A7B4F]">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
          </div>
          <h1 className="font-serif text-3xl font-semibold text-[#181615]">
            Order Reserved
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6B6560]">
            Thank you, {orderPlacedName}. Your VELORA order has been received
            and our concierge will confirm white-glove delivery shortly.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-full bg-[#181615] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#9A7B4F]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-[#E6DFD5] bg-white p-10 text-center shadow-xs">
          <h1 className="font-serif text-3xl font-semibold text-[#181615]">
            Your Shopping Cart is Empty
          </h1>
          <p className="mt-3 text-sm text-[#6B6560]">
            Explore our collection of handcrafted Italian leather totes,
            quilted crossbodies, and silk clutches.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-full bg-[#181615] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#9A7B4F]"
          >
            Explore Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#E6DFD5] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#9A7B4F]">
            VELORA Boutique
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#181615] sm:text-4xl">
            Shopping Cart
          </h1>
          <p className="mt-1 text-xs text-[#7A7269]">
            {totalItems} {totalItems === 1 ? "piece" : "pieces"} in your cart
          </p>
        </div>

        <button
          type="button"
          onClick={clearCart}
          className="cursor-pointer text-xs font-medium uppercase tracking-[0.14em] text-[#7A7269] underline-offset-4 transition-colors hover:text-red-700 hover:underline"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Cart Items */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#E6DFD5] bg-white px-5 py-2 shadow-xs sm:px-6">
            <ul>
              {items.map((item) => (
                <CartItemRow
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                />
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#5E5750] transition-colors hover:text-[#181615]"
            >
              <span>&larr;</span>
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>

        {/* Right: Summary & Checkout Form */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E6DFD5] bg-white p-6 shadow-xs">
            <h2 className="font-serif text-2xl font-semibold text-[#181615]">
              Order Summary
            </h2>

            <dl className="mt-4 space-y-2.5 border-b border-[#ECE6DC] pb-4 text-sm">
              <div className="flex justify-between text-[#5E5750]">
                <dt>Subtotal ({totalItems} items)</dt>
                <dd>{formatCurrency(subtotalAmount)}</dd>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between text-[#9A7B4F]">
                  <dt>Boutique Savings</dt>
                  <dd>-{formatCurrency(totalSavings)}</dd>
                </div>
              )}
              <div className="flex justify-between text-[#5E5750]">
                <dt>Insured Delivery</dt>
                <dd>Complimentary</dd>
              </div>
            </dl>

            <div className="mt-4 flex items-center justify-between text-lg font-semibold text-[#181615]">
              <span>Total</span>
              <span>{formatCurrency(totalAmount)}</span>
            </div>

            <form
              onSubmit={handleCheckoutSubmit}
              noValidate
              className="mt-6 space-y-4 border-t border-[#ECE6DC] pt-5"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#181615]">
                Express Checkout
              </h3>

              <div>
                <label
                  htmlFor="cart-name"
                  className="block text-xs font-medium text-[#4E4842]"
                >
                  Full Name
                </label>
                <input
                  id="cart-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  placeholder="Sophia Laurent"
                  className="mt-1 w-full rounded-lg border border-[#D8CFC2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#181615] outline-none focus:border-[#9A7B4F] focus:bg-white"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="cart-email"
                  className="block text-xs font-medium text-[#4E4842]"
                >
                  Email Address
                </label>
                <input
                  id="cart-email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="sophia@example.com"
                  className="mt-1 w-full rounded-lg border border-[#D8CFC2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#181615] outline-none focus:border-[#9A7B4F] focus:bg-white"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="cart-address"
                  className="block text-xs font-medium text-[#4E4842]"
                >
                  Delivery Address
                </label>
                <textarea
                  id="cart-address"
                  rows={2}
                  value={form.address}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, address: e.target.value }))
                  }
                  placeholder="420 Madison Ave, Suite 5B, New York"
                  className="mt-1 w-full rounded-lg border border-[#D8CFC2] bg-[#FAF8F5] px-3 py-2 text-sm text-[#181615] outline-none focus:border-[#9A7B4F] focus:bg-white"
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-red-600">{errors.address}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-[#181615] px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#9A7B4F]"
              >
                Place Order — {formatCurrency(totalAmount)}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
