import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about STORE — our mission, values, and commitment to quality products.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
          About STORE
        </h1>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          We believe in the power of great design. Every product we curate is
          chosen for its quality, craftsmanship, and timeless appeal.
        </p>
      </div>

      <div className="relative aspect-[2/1] rounded-2xl overflow-hidden mb-12">
        <Image
          src="https://picsum.photos/seed/about/1200/600"
          alt="About STORE — our team and workspace"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 800px"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-8 mb-12">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-primary">Our Story</h2>
          <p className="text-muted leading-relaxed">
            Founded in 2020, STORE was born from a simple idea: shopping should
            be effortless, enjoyable, and inspiring. We curate a collection of
            premium products from around the world, focusing on quality,
            sustainability, and timeless design.
          </p>
          <p className="text-muted leading-relaxed">
            Every item in our collection is handpicked by our team of experts
            who share a passion for exceptional craftsmanship and thoughtful
            design.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-primary">Our Mission</h2>
          <p className="text-muted leading-relaxed">
            We&apos;re on a mission to make premium products accessible to
            everyone. By working directly with manufacturers and designers, we
            eliminate middlemen and pass the savings on to you — without
            compromising on quality.
          </p>
          <p className="text-muted leading-relaxed">
            Sustainability is at the heart of everything we do. We use
            eco-friendly packaging, offset our carbon emissions, and partner
            with brands that share our commitment to the planet.
          </p>
        </div>
      </div>

      <div className="bg-muted-light rounded-2xl p-8 sm:p-12 text-center">
        <h2 className="text-2xl font-bold text-primary mb-4">
          Ready to explore?
        </h2>
        <p className="text-muted mb-6 max-w-lg mx-auto">
          Discover our curated collection of premium products designed for those
          who appreciate the finer things.
        </p>
        <Link href="/products">
          <Button size="lg">Shop Now</Button>
        </Link>
      </div>
    </div>
  );
}
