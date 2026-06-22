"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import ProductGrid from "@/components/ProductGrid";
import SectionHeading from "@/components/SectionHeading";
import { searchProducts } from "@/lib/products";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchProducts(query);
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SectionHeading
        title={query ? `Search results for "${query}"` : "Search"}
        subtitle={
          query
            ? `${results.length} result${results.length !== 1 ? "s" : ""} found`
            : "Enter a search term to find products"
        }
        align="left"
        className="mb-8!"
      />

      {query && <ProductGrid products={results} />}

      {query && results.length === 0 && (
        <div className="text-center py-16">
          <svg
            className="w-16 h-16 text-muted mx-auto mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <h3 className="text-lg font-medium text-primary mb-2">
            No results found
          </h3>
          <p className="text-sm text-muted max-w-sm mx-auto">
            We couldn&apos;t find any products matching &quot;{query}&quot;.
            Try checking your spelling or using different keywords.
          </p>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted-light rounded w-48 mx-auto" />
          <div className="h-4 bg-muted-light rounded w-32 mx-auto" />
        </div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
