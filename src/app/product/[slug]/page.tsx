"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/Toast";
import { formatPrice, getDiscountedPrice } from "@/lib/utils";
import { getProductBySlug, getRelatedProducts } from "@/lib/products";
import Badge from "@/components/Badge";
import StarRating from "@/components/StarRating";
import Button from "@/components/Button";
import Accordion from "@/components/Accordion";
import ProductGrid from "@/components/ProductGrid";
import { cn } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: Props) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAdding, setIsAdding] = useState(false);

  const { addItem } = useCart();
  const { showToast } = useToast();
  const router = useRouter();

  if (!product) {
    notFound();
  }

  const isOnSale = product.salePrice !== null;
  const discount = isOnSale
    ? getDiscountedPrice(product.price, product.salePrice!)
    : 0;
  const relatedProducts = getRelatedProducts(product);

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      showToast("Please select a size", "error");
      return;
    }
    setIsAdding(true);
    addItem({
      id: `${product.id}-${selectedSize || "nosize"}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      salePrice: product.salePrice,
      image: product.images[0],
      size: selectedSize || undefined,
      quantity,
    });
    showToast(`${product.name} added to cart`);
    setTimeout(() => setIsAdding(false), 500);
  };

  const handleBuyNow = () => {
    if (product.sizes && !selectedSize) {
      showToast("Please select a size", "error");
      return;
    }
    addItem({
      id: `${product.id}-${selectedSize || "nosize"}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      salePrice: product.salePrice,
      image: product.images[0],
      size: selectedSize || undefined,
      quantity,
    });
    router.push("/checkout");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav className="mb-6 text-sm text-muted" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link
              href={`/products?category=${product.category.toLowerCase()}`}
              className="hover:text-accent transition-colors"
            >
              {product.category}
            </Link>
          </li>
          <li>/</li>
          <li className="text-primary font-medium truncate max-w-[200px]">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
        <div className="space-y-4">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-muted-light">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.isNewArrival && <Badge variant="new">New</Badge>}
              {isOnSale && <Badge variant="sale">Sale</Badge>}
            </div>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all focus-visible:outline-2 focus-visible:outline-accent",
                    selectedImage === i
                      ? "border-accent"
                      : "border-border hover:border-muted"
                  )}
                  aria-label={`View image ${i + 1}`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-sm text-muted uppercase tracking-wider mb-2">
              {product.category}
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary leading-tight">
              {product.name}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <StarRating
              rating={product.rating}
              reviewCount={product.reviewCount}
              showCount
              size="md"
            />
          </div>

          <div className="flex items-baseline gap-3">
            {isOnSale ? (
              <>
                <span className="text-3xl font-bold text-primary">
                  {formatPrice(product.salePrice!)}
                </span>
                <span className="text-lg text-muted line-through">
                  {formatPrice(product.price)}
                </span>
                <span className="text-sm font-semibold text-sale bg-sale/10 px-2 py-0.5 rounded-md">
                  -{discount}% OFF
                </span>
              </>
            ) : (
              <span className="text-3xl font-bold text-primary">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          <p className="text-muted leading-relaxed">
            {product.shortDescription}
          </p>

          {product.sizes && (
            <div>
              <h3 className="text-sm font-semibold text-primary mb-3">Size</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "px-4 py-2 text-sm font-medium rounded-lg border transition-all focus-visible:outline-2 focus-visible:outline-accent",
                      selectedSize === size
                        ? "border-primary bg-primary text-white"
                        : "border-border text-primary hover:border-primary"
                    )}
                    aria-label={`Select size ${size}`}
                    aria-pressed={selectedSize === size}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold text-primary mb-3">Quantity</h3>
            <div className="inline-flex items-center border border-border rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 text-primary hover:bg-muted-light transition-colors focus-visible:outline-2 focus-visible:outline-accent rounded-l-lg"
                aria-label="Decrease quantity"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <span className="px-4 py-2 text-sm font-medium text-primary min-w-[3rem] text-center" aria-live="polite">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="px-3 py-2 text-primary hover:bg-muted-light transition-colors focus-visible:outline-2 focus-visible:outline-accent rounded-r-lg"
                aria-label="Increase quantity"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button size="lg" fullWidth onClick={handleAddToCart} isLoading={isAdding}>
              Add to Cart
            </Button>
            <Button size="lg" variant="secondary" fullWidth onClick={handleBuyNow}>
              Buy Now
            </Button>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
              Free shipping on orders over $50
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              30-day easy returns
            </span>
          </div>

          <Accordion
            items={[
              {
                title: "Product Details",
                content: <p>{product.description}</p>,
              },
              {
                title: "Return & Exchange Policy",
                content: (
                  <div className="space-y-2">
                    <p>We want you to love your purchase. If you&apos;re not completely satisfied, you can return unworn items within 30 days of delivery for a full refund.</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Items must be unworn and in original packaging</li>
                      <li>Free returns on all domestic orders</li>
                      <li>Refunds processed within 5-7 business days</li>
                      <li>Exchange requests are handled within 48 hours</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: "Shipping Information",
                content: (
                  <div className="space-y-2">
                    <p>We offer fast and reliable shipping worldwide. Orders are processed within 1-2 business days.</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Standard shipping: 5-7 business days (Free over $50)</li>
                      <li>Express shipping: 2-3 business days ($12.99)</li>
                      <li>International shipping: 7-14 business days</li>
                      <li>Tracking provided for all orders</li>
                    </ul>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16 sm:mt-20" aria-labelledby="related-heading">
          <h2 id="related-heading" className="text-2xl sm:text-3xl font-bold text-primary mb-8">
            You May Also Like
          </h2>
          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </div>
  );
}
