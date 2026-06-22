import Link from "next/link";
import type { Metadata } from "next";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your order has been placed successfully.",
};

export default function OrderSuccessPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-success/10">
          <svg
            className="w-10 h-10 text-success"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-primary">
            Order Confirmed!
          </h1>
          <p className="text-muted text-lg">
            Thank you for your purchase. Your order has been placed successfully.
          </p>
        </div>

        <div className="bg-muted-light rounded-xl p-6 sm:p-8 text-left space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Order Number</span>
            <span className="font-medium text-primary">
              #ORD-{Date.now().toString(36).toUpperCase()}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Estimated Delivery</span>
            <span className="font-medium text-primary">
              5-7 Business Days
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Confirmation Email</span>
            <span className="font-medium text-primary">Sent to your email</span>
          </div>
        </div>

        <div className="space-y-3">
          {/* TODO: Connect to real order tracking system */}
          <Link href="/products">
            <Button size="lg" fullWidth>
              Continue Shopping
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="ghost" size="lg" fullWidth>
              Need Help? Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
