import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description:
    "STORE return and refund policy — easy 30-day returns for all online purchases.",
};

export default function ReturnPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-8">
        Return & Refund Policy
      </h1>

      <div className="prose prose-sm max-w-none text-muted space-y-6">
        <p>
          <strong>Last updated:</strong> January 2025
        </p>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">30-Day Return Policy</h2>
          <p>
            We want you to be completely satisfied with your purchase. If you&apos;re not
            happy for any reason, you can return unworn items within 30 days of delivery for a
            full refund.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">Return Conditions</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Items must be unworn, unwashed, and in original condition</li>
            <li>All original tags and packaging must be included</li>
            <li>Footwear must be returned in the original shoebox</li>
            <li>Beauty and personal care items must be unopened</li>
            <li>Sale items are eligible for return unless marked as final sale</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">How to Return</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Log into your account and initiate a return</li>
            <li>Print the prepaid return shipping label</li>
            <li>Pack the items securely in the original packaging</li>
            <li>Drop off the package at any designated shipping location</li>
            <li>You&apos;ll receive a confirmation email once your return is processed</li>
          </ol>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">Refund Processing</h2>
          <p>
            Refunds are processed within 5-7 business days after we receive and inspect your
            return. The refund will be issued to your original payment method. You will receive
            an email notification once the refund has been processed.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">Exchanges</h2>
          <p>
            For size or color exchanges, please initiate a return and place a new order. This
            ensures the fastest processing time and availability of your preferred item.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">Shipping Costs</h2>
          <p>
            Return shipping is free for all domestic orders. International return shipping
            costs are the responsibility of the customer, unless the item is defective or
            incorrect.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">Damaged or Incorrect Items</h2>
          <p>
            If you receive a damaged or incorrect item, please contact us within 48 hours of
            delivery. We will arrange a free return and send a replacement or issue a full
            refund, including any shipping costs.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">Contact</h2>
          <p>
            For any questions about returns or refunds, please email us at
            returns@store.com or visit our Contact page.
          </p>
        </section>
      </div>
    </div>
  );
}
