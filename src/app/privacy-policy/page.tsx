import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "STORE privacy policy — how we collect, use, and protect your data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-8">
        Privacy Policy
      </h1>

      <div className="prose prose-sm max-w-none text-muted space-y-6">
        <p>
          <strong>Last updated:</strong> January 2025
        </p>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us, including your name, email
            address, shipping address, phone number, and payment information when you make a
            purchase. We also automatically collect certain information about your device and
            browsing behavior, including IP address, browser type, and pages visited.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">2. How We Use Your Information</h2>
          <p>
            We use the information we collect to process your orders, communicate with you
            about your purchases, send you marketing communications (with your consent),
            improve our website and services, and comply with legal obligations.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">3. Information Sharing</h2>
          <p>
            We do not sell your personal information to third parties. We may share your
            information with trusted service providers who assist us in operating our website,
            processing payments, and delivering orders. These providers are contractually
            obligated to protect your information.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">4. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your
            personal information against unauthorized access, alteration, disclosure, or
            destruction. All payment transactions are processed using SSL encryption.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">5. Your Rights</h2>
          <p>
            You have the right to access, correct, or delete your personal information at any
            time. You may also opt out of marketing communications by contacting us or using
            the unsubscribe link in our emails.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">6. Cookies</h2>
          <p>
            We use cookies and similar tracking technologies to enhance your browsing
            experience, analyze website traffic, and provide personalized content. You can
            control cookie preferences through your browser settings.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">7. Contact</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at
            privacy@store.com or through our Contact page.
          </p>
        </section>
      </div>
    </div>
  );
}
