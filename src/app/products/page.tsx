"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import ProductGrid from "@/components/ProductGrid";
import Button from "@/components/Button";
import { products, getAllCategories } from "@/lib/products";
import { cn } from "@/lib/utils";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get("category") || ""
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "newest");
  const [showFilters, setShowFilters] = useState(false);

  const categories = getAllCategories();

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory) {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    result = result.filter(
      (p) =>
        (p.salePrice ?? p.price) >= priceRange[0] &&
        (p.salePrice ?? p.price) <= priceRange[1]
    );

    switch (sortBy) {
      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "price-asc":
        result.sort(
          (a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price)
        );
        break;
      case "price-desc":
        result.sort(
          (a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price)
        );
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [selectedCategory, priceRange, sortBy]);

  const updateURL = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/products?${params.toString()}`, { scroll: false });
  };

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug === selectedCategory ? "" : slug);
    updateURL("category", slug === selectedCategory ? "" : slug);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    updateURL("sort", value === "newest" ? "" : value);
  };

  const clearFilters = () => {
    setSelectedCategory("");
    setPriceRange([0, 500]);
    setSortBy("newest");
    router.push("/products");
  };

  const hasActiveFilters = selectedCategory || sortBy !== "newest";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <SectionHeading
            title={selectedCategory || "All Products"}
            subtitle={`${filteredProducts.length} product${filteredProducts.length !== 1 ? "s" : ""}`}
            align="left"
            className="!mb-0"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-border hover:bg-muted-light transition-colors focus-visible:outline-2 focus-visible:outline-accent"
            aria-label="Toggle filters"
            aria-expanded={showFilters}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters
          </button>
          <select
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
            className="rounded-lg border border-border bg-white px-4 py-2 text-sm text-foreground focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none transition-colors"
            aria-label="Sort products"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <aside
          className={cn("lg:block", showFilters ? "block" : "hidden")}
          aria-label="Product filters"
        >
          <div className="space-y-6 sticky top-32">
            <div>
              <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
                Categories
              </h3>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.slug)}
                    className={cn(
                      "block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors focus-visible:outline-2 focus-visible:outline-accent",
                      selectedCategory === cat.slug
                        ? "bg-accent/10 text-accent font-medium"
                        : "text-muted hover:text-primary hover:bg-muted-light"
                    )}
                  >
                    {cat.name}
                    <span className="text-xs text-muted ml-1">
                      ({cat.productCount})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
                Price Range
              </h3>
              <div className="space-y-3">
                <input
                  type="range"
                  min={0}
                  max={500}
                  step={10}
                  value={priceRange[1]}
                  onChange={(e) =>
                    setPriceRange([priceRange[0], Number(e.target.value)])
                  }
                  className="w-full accent-accent"
                  aria-label="Maximum price filter"
                />
                <div className="flex items-center justify-between text-sm text-muted">
                  <span>$0</span>
                  <span className="font-medium text-primary">
                    Up to ${priceRange[1]}
                  </span>
                  <span>$500</span>
                </div>
              </div>
            </div>

            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear Filters
              </Button>
            )}
          </div>
        </aside>

        <div className="lg:col-span-3">
          <ProductGrid products={filteredProducts} columns={3} />
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted-light rounded w-48 mx-auto" />
          <div className="h-4 bg-muted-light rounded w-32 mx-auto" />
        </div>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
