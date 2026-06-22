"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useToast } from "./Toast";
import { formatPrice } from "@/lib/utils";
import Badge from "./Badge";
import StarRating from "./StarRating";
import type { Product } from "@/types/product";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority }: ProductCardProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();

  const isOnSale = product.salePrice !== null;
  const isNew = product.isNewArrival;
  const isBestSeller = product.isBestSeller;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      salePrice: product.salePrice,
      image: product.images[0],
      quantity: 1,
    });
    showToast(`${product.name} added to cart`);
  };

  return (
    <article className="group relative flex flex-col bg-white rounded-xl border border-border/50 hover:border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
      <Link
        href={`/product/${product.slug}`}
        className="focus-visible:outline-2 focus-visible:outline-accent rounded-t-xl"
        aria-label={`View ${product.name}`}
      >
        <div className="relative aspect-square overflow-hidden rounded-t-xl bg-muted-light">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            priority={priority}
          />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {isNew && <Badge variant="new">New</Badge>}
            {isOnSale && <Badge variant="sale">Sale</Badge>}
            {isBestSeller && !isNew && !isOnSale && (
              <Badge variant="best-seller">Best Seller</Badge>
            )}
          </div>
          {isOnSale && (
            <div className="absolute top-3 right-3 bg-sale text-white text-xs font-bold px-2 py-1 rounded-md">
              -{Math.round(((product.price - product.salePrice!) / product.price) * 100)}%
            </div>
          )}
        </div>
      </Link>
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <p className="text-xs text-muted uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-medium text-primary text-sm sm:text-base leading-tight mb-2 hover:text-accent transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <StarRating rating={product.rating} reviewCount={product.reviewCount} showCount />
        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {isOnSale ? (
              <>
                <span className="font-bold text-primary">
                  {formatPrice(product.salePrice!)}
                </span>
                <span className="text-sm text-muted line-through">
                  {formatPrice(product.price)}
                </span>
              </>
            ) : (
              <span className="font-bold text-primary">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
        </div>
        <button
          onClick={handleAddToCart}
          className={cn(
            "mt-3 w-full px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200",
            "bg-primary text-white hover:bg-primary-light active:bg-primary",
            "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
          aria-label={`Add ${product.name} to cart`}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
