"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/Toast";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";

export default function CartPage() {
  const {
    state,
    removeItem,
    updateQuantity,
    applyCoupon,
    removeCoupon,
    subtotal,
    discount,
    total,
  } = useCart();
  const { showToast } = useToast();
  const [couponInput, setCouponInput] = useState("");

  const handleRemoveItem = (id: string, name: string) => {
    removeItem(id);
    showToast(`${name} removed from cart`);
  };

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    applyCoupon(couponInput);
    if (couponInput.toUpperCase() === "SAVE10") {
      showToast("Coupon SAVE10 applied! 10% off", "success");
    } else {
      showToast("Invalid coupon code", "error");
    }
    setCouponInput("");
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponInput("");
  };

  if (state.items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-md mx-auto text-center space-y-6">
          <svg
            className="w-20 h-20 text-muted mx-auto"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          <h1 className="text-2xl sm:text-3xl font-bold text-primary">
            Your Cart is Empty
          </h1>
          <p className="text-muted">
            Looks like you haven&apos;t added anything yet. Browse our collection
            and find something you love.
          </p>
          <Link href="/products">
            <Button size="lg">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SectionHeading
        title="Shopping Cart"
        subtitle={`${state.items.length} item${state.items.length !== 1 ? "s" : ""} in your cart`}
        align="left"
        className="mb-8!"
      />

      <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2 space-y-4">
          {state.items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 sm:gap-6 p-4 sm:p-6 rounded-xl bg-white border border-border/50"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden bg-muted-light flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/product/${item.productId}`}
                      className="font-medium text-primary hover:text-accent transition-colors"
                    >
                      {item.name}
                    </Link>
                    {item.size && (
                      <p className="text-xs text-muted mt-0.5">Size: {item.size}</p>
                    )}
                    <p className="text-sm font-medium text-primary mt-1">
                      {formatPrice(item.salePrice ?? item.price)}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemoveItem(item.id, item.name)}
                    className="p-1 text-muted hover:text-error transition-colors focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <div className="inline-flex items-center border border-border rounded-lg">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      className="px-2 py-1 text-primary hover:bg-muted-light transition-colors focus-visible:outline-2 focus-visible:outline-accent rounded-l-lg"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <span className="px-3 py-1 text-sm font-medium text-primary min-w-[2rem] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      className="px-2 py-1 text-primary hover:bg-muted-light transition-colors focus-visible:outline-2 focus-visible:outline-accent rounded-r-lg"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-sm font-semibold text-primary ml-auto">
                    {formatPrice(
                      (item.salePrice ?? item.price) * item.quantity
                    )}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="pt-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Continue Shopping
            </Link>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-32 space-y-6">
            {/* Coupon */}
            <div className="p-5 rounded-xl bg-white border border-border/50">
              <h3 className="text-sm font-semibold text-primary mb-3">
                Coupon Code
              </h3>
              {state.couponCode ? (
                <div className="flex items-center justify-between bg-accent/10 rounded-lg px-3 py-2">
                  <div>
                    <span className="text-sm font-medium text-accent">
                      {state.couponCode}
                    </span>
                    <p className="text-xs text-muted">
                      {state.discount}% discount applied
                    </p>
                  </div>
                  <button
                    onClick={handleRemoveCoupon}
                    className="text-muted hover:text-error transition-colors focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
                    aria-label="Remove coupon"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 rounded-lg border border-border px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none transition-colors"
                    aria-label="Enter coupon code"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleApplyCoupon}
                  >
                    Apply
                  </Button>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="p-5 rounded-xl bg-white border border-border/50 space-y-3">
              <h3 className="text-sm font-semibold text-primary">
                Order Summary
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span className="text-primary">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Discount ({state.discount}%)</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted">Shipping</span>
                  <span className="text-success">Free</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between font-semibold text-primary text-base">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              <Link href="/checkout">
                <Button size="lg" fullWidth className="mt-4">
                  Proceed to Checkout
                </Button>
              </Link>
              <p className="text-xs text-center text-muted">
                {/* TODO: Replace with real payment icons */}
                Secure checkout with Stripe / Razorpay
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
