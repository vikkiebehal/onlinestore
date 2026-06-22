import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import CategoryCard from "@/components/CategoryCard";
import ProductGrid from "@/components/ProductGrid";
import Button from "@/components/Button";
import StarRating from "@/components/StarRating";
import Newsletter from "@/components/Newsletter";
import {
  getBestSellers,
  getNewArrivals,
  getAllCategories,
  reviews,
} from "@/lib/products";

export default function HomePage() {
  const bestSellers = getBestSellers();
  const newArrivals = getNewArrivals();
  const categories = getAllCategories();

  return (
    <>
      <Hero />

      <section className="py-16 sm:py-20" aria-labelledby="categories-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Shop by Category"
            subtitle="Find exactly what you're looking for"
            id="categories-heading"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-muted-light/50" aria-labelledby="bestsellers-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Best Selling Products"
            subtitle="Customer favorites you don't want to miss"
            id="bestsellers-heading"
          />
          <ProductGrid products={bestSellers} />
          <div className="text-center mt-10">
            <Link href="/products">
              <Button variant="outline" size="lg">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" aria-labelledby="newarrivals-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="New Arrivals"
            subtitle="The latest additions to our collection"
            id="newarrivals-heading"
          />
          <ProductGrid products={newArrivals} />
        </div>
      </section>

      <section className="py-16 sm:py-20" aria-label="Promotional banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent via-accent-dark to-primary">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/30 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/20 rounded-full blur-3xl" />
            </div>
            <div className="relative grid lg:grid-cols-2 gap-8 items-center p-8 sm:p-12 lg:p-16">
              <div className="space-y-4">
                <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary bg-white/20 rounded-full">
                  Limited Offer
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  Summer Sale: Up to 40% Off
                </h2>
                <p className="text-white/80 text-base sm:text-lg max-w-md">
                  Exclusive discounts on selected items. Don&apos;t miss out on
                  premium products at unbeatable prices.
                </p>
                <div className="flex items-center gap-6 pt-2">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-white">02</p>
                    <p className="text-xs text-white/70">Days</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-white">14</p>
                    <p className="text-xs text-white/70">Hours</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-white">36</p>
                    <p className="text-xs text-white/70">Mins</p>
                  </div>
                </div>
                <Link href="/products">
                  <Button variant="primary" size="lg" className="bg-white text-primary hover:bg-white/90">
                    Shop the Sale
                  </Button>
                </Link>
              </div>
              <div className="hidden lg:flex justify-center">
                <div className="relative w-full max-w-sm aspect-square">
                  <Image
                    src="https://picsum.photos/seed/promobanner/500/500"
                    alt="Summer sale promotional items"
                    fill
                    className="object-cover rounded-xl shadow-2xl"
                    sizes="500px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-muted-light/50" aria-labelledby="features-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Shop With Us"
            subtitle="We're committed to providing the best shopping experience"
            id="features-heading"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                ),
                title: "Free Shipping",
                description: "On all orders over $50. Fast and reliable delivery worldwide.",
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                ),
                title: "Easy Returns",
                description: "30-day return policy. No questions asked, full refund guaranteed.",
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Secure Checkout",
                description: "SSL encrypted payments. Your data is always protected.",
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ),
                title: "24/7 Support",
                description: "Our team is here to help anytime. Live chat and email support.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="text-center p-6 sm:p-8 rounded-xl bg-white border border-border/50 hover:shadow-md transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 text-accent mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-primary mb-2">{feature.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" aria-labelledby="reviews-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="What Our Customers Say"
            subtitle="Real reviews from real customers"
            id="reviews-heading"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="p-6 rounded-xl bg-white border border-border/50 hover:shadow-md transition-shadow"
              >
                <StarRating rating={review.rating} size="sm" />
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    width={36}
                    height={36}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-primary">{review.name}</p>
                    <p className="text-xs text-muted">{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-muted-light/50" aria-labelledby="newsletter-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto text-center">
            <SectionHeading
              title="Stay in the Loop"
              subtitle="Subscribe to our newsletter for exclusive offers, new arrivals, and style inspiration."
              id="newsletter-heading"
            />
            <div className="max-w-md mx-auto">
              <Newsletter />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
