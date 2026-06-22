import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "STORE terms and conditions — rules and guidelines for using our website and services.",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-8">
        Terms & Conditions
      </h1>

      <div className="prose prose-sm max-w-none text-muted space-y-6">
        <p>
          <strong>Last updated:</strong> January 2025
        </p>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">1. Acceptance of Terms</h2>
          <p>
            By accessing and using this website, you agree to be bound by these Terms and
            Conditions. If you do not agree with any part of these terms, please do not use
            our website or services.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">2. Products and Pricing</h2>
          <p>
            We make every effort to display accurate product information, including prices,
            descriptions, and availability. However, we reserve the right to correct any
            errors and to change or update information at any time without prior notice. All
            prices are in USD and are subject to applicable taxes and shipping fees.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">3. Orders and Payment</h2>
          <p>
            By placing an order, you agree to provide accurate and complete information. We
            reserve the right to refuse or cancel any order. Payment must be received in full
            before order processing begins. We accept major credit cards and other payment
            methods as indicated at checkout.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">4. Shipping and Delivery</h2>
          <p>
            Estimated delivery times are provided for reference and are not guaranteed. We are
            not responsible for delays caused by carriers, customs, or unforeseen
            circumstances. Risk of loss and title for items pass to you upon delivery.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">5. Intellectual Property</h2>
          <p>
            All content on this website, including text, images, logos, and designs, is the
            property of STORE and is protected by copyright and other intellectual property
            laws. You may not reproduce, distribute, or create derivative works without our
            express written consent.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">6. Limitation of Liability</h2>
          <p>
            STORE shall not be liable for any indirect, incidental, special, or consequential
            damages arising from your use of our website or products. Our total liability is
            limited to the amount paid for the product in question.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">7. Changes to Terms</h2>
          <p>
            We reserve the right to update or modify these terms at any time. Changes will be
            effective immediately upon posting. Your continued use of the website after any
            changes constitutes acceptance of the new terms.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">8. Contact</h2>
          <p>
            If you have questions about these terms, please{" "}
            <Link href="/contact" className="text-accent hover:underline">
              contact us
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
