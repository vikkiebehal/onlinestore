import { Product, Category } from "@/types/product";

export const categories: Category[] = [
  {
    id: "cat-1",
    name: "Electronics",
    slug: "electronics",
    image: "https://picsum.photos/seed/electronics/600/400",
    productCount: 12,
  },
  {
    id: "cat-2",
    name: "Clothing",
    slug: "clothing",
    image: "https://picsum.photos/seed/clothing/600/400",
    productCount: 18,
  },
  {
    id: "cat-3",
    name: "Home & Living",
    slug: "home-living",
    image: "https://picsum.photos/seed/home/600/400",
    productCount: 10,
  },
  {
    id: "cat-4",
    name: "Accessories",
    slug: "accessories",
    image: "https://picsum.photos/seed/accessories/600/400",
    productCount: 15,
  },
  {
    id: "cat-5",
    name: "Beauty",
    slug: "beauty",
    image: "https://picsum.photos/seed/beauty/600/400",
    productCount: 8,
  },
  {
    id: "cat-6",
    name: "Sports",
    slug: "sports",
    image: "https://picsum.photos/seed/sports/600/400",
    productCount: 9,
  },
];

export const products: Product[] = [
  {
    id: "prod-1",
    slug: "premium-wireless-headphones",
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 299.99,
    salePrice: 199.99,
    description:
      "Experience studio-quality sound with our premium wireless headphones. Featuring active noise cancellation, 30-hour battery life, and ultra-comfortable ear cushions for extended listening sessions. The advanced drivers deliver rich bass and crystal-clear highs across all genres.",
    shortDescription:
      "Studio-quality sound with active noise cancellation and 30-hour battery life.",
    images: [
      "https://picsum.photos/seed/headphones1/800/800",
      "https://picsum.photos/seed/headphones2/800/800",
      "https://picsum.photos/seed/headphones3/800/800",
    ],
    rating: 4.8,
    reviewCount: 234,
    stock: 45,
    sizes: undefined,
    tags: ["wireless", "audio", "noise-cancelling", "premium"],
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    createdAt: "2025-01-15",
  },
  {
    id: "prod-2",
    slug: "minimalist-leather-watch",
    name: "Minimalist Leather Watch",
    category: "Accessories",
    price: 149.99,
    salePrice: null,
    description:
      "A timeless timepiece crafted from genuine Italian leather with a precision quartz movement. The minimalist dial features slim hour markers and a date window, making it perfect for both casual and formal occasions.",
    shortDescription:
      "Timeless Italian leather watch with precision quartz movement.",
    images: [
      "https://picsum.photos/seed/watch1/800/800",
      "https://picsum.photos/seed/watch2/800/800",
      "https://picsum.photos/seed/watch3/800/800",
    ],
    rating: 4.6,
    reviewCount: 189,
    stock: 30,
    sizes: undefined,
    tags: ["watch", "leather", "minimalist", "accessories"],
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    createdAt: "2025-02-10",
  },
  {
    id: "prod-3",
    slug: "organic-cotton-t-shirt",
    name: "Organic Cotton T-Shirt",
    category: "Clothing",
    price: 39.99,
    salePrice: 29.99,
    description:
      "Made from 100% organic cotton with a relaxed fit and reinforced stitching. This essential tee is pre-shrunk, breathable, and available in a range of earth-toned colors. Perfect for everyday wear with a conscience.",
    shortDescription:
      "100% organic cotton essential tee with a relaxed fit.",
    images: [
      "https://picsum.photos/seed/tshirt1/800/800",
      "https://picsum.photos/seed/tshirt2/800/800",
      "https://picsum.photos/seed/tshirt3/800/800",
    ],
    rating: 4.3,
    reviewCount: 567,
    stock: 200,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    tags: ["organic", "cotton", "essential", "sustainable"],
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: true,
    createdAt: "2025-03-01",
  },
  {
    id: "prod-4",
    slug: "smart-fitness-tracker",
    name: "Smart Fitness Tracker Pro",
    category: "Electronics",
    price: 199.99,
    salePrice: 149.99,
    description:
      "Track your health and fitness with precision. Features include heart rate monitoring, GPS tracking, sleep analysis, SpO2 measurement, and 14-day battery life. Water-resistant to 50 meters with a vibrant AMOLED display.",
    shortDescription:
      "Advanced fitness tracker with heart rate monitoring and GPS.",
    images: [
      "https://picsum.photos/seed/fitness1/800/800",
      "https://picsum.photos/seed/fitness2/800/800",
      "https://picsum.photos/seed/fitness3/800/800",
    ],
    rating: 4.4,
    reviewCount: 412,
    stock: 78,
    sizes: undefined,
    tags: ["fitness", "smart", "tracker", "health"],
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    createdAt: "2025-01-20",
  },
  {
    id: "prod-5",
    slug: "ceramic-coffee-mug-set",
    name: "Artisan Ceramic Coffee Mug Set",
    category: "Home & Living",
    price: 49.99,
    salePrice: 39.99,
    description:
      "Handcrafted set of 4 ceramic mugs, each with a unique glaze pattern. Microwave and dishwasher safe. Each mug holds 12 oz of your favorite beverage. The organic shapes and earthy tones add warmth to any kitchen.",
    shortDescription:
      "Handcrafted set of 4 ceramic mugs with unique glaze patterns.",
    images: [
      "https://picsum.photos/seed/mugs1/800/800",
      "https://picsum.photos/seed/mugs2/800/800",
      "https://picsum.photos/seed/mugs3/800/800",
    ],
    rating: 4.7,
    reviewCount: 98,
    stock: 60,
    sizes: undefined,
    tags: ["ceramic", "handcrafted", "kitchen", "gift"],
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    createdAt: "2025-02-25",
  },
  {
    id: "prod-6",
    slug: "wool-blend-blazer",
    name: "Wool Blend Tailored Blazer",
    category: "Clothing",
    price: 249.99,
    salePrice: 189.99,
    description:
      "A sophisticated wool blend blazer with a modern slim fit. Features notch lapels, a two-button closure, and interior pockets. The breathable fabric blend ensures comfort from the boardroom to dinner.",
    shortDescription:
      "Sophisticated wool blend blazer with a modern slim fit.",
    images: [
      "https://picsum.photos/seed/blazer1/800/800",
      "https://picsum.photos/seed/blazer2/800/800",
      "https://picsum.photos/seed/blazer3/800/800",
    ],
    rating: 4.5,
    reviewCount: 76,
    stock: 25,
    sizes: ["S", "M", "L", "XL"],
    tags: ["wool", "blazer", "formal", "tailored"],
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: false,
    createdAt: "2025-03-10",
  },
  {
    id: "prod-7",
    slug: "natural-skincare-set",
    name: "Natural Skincare Essentials Set",
    category: "Beauty",
    price: 79.99,
    salePrice: 59.99,
    description:
      "A complete skincare routine with cleanser, serum, moisturizer, and eye cream. Formulated with natural ingredients like hyaluronic acid, vitamin C, and green tea extract. Free from parabens, sulfates, and synthetic fragrances.",
    shortDescription:
      "Complete natural skincare routine with cleanser, serum, and moisturizer.",
    images: [
      "https://picsum.photos/seed/skincare1/800/800",
      "https://picsum.photos/seed/skincare2/800/800",
      "https://picsum.photos/seed/skincare3/800/800",
    ],
    rating: 4.9,
    reviewCount: 321,
    stock: 90,
    sizes: undefined,
    tags: ["skincare", "natural", "organic", "beauty"],
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: true,
    createdAt: "2025-03-05",
  },
  {
    id: "prod-8",
    slug: "portable-bluetooth-speaker",
    name: "Portable Bluetooth Speaker",
    category: "Electronics",
    price: 89.99,
    salePrice: 69.99,
    description:
      "Take your music anywhere with this rugged portable speaker. Delivers 360-degree sound with deep bass. IP67 waterproof and dustproof rating. 20-hour battery life with USB-C charging. Built-in microphone for calls.",
    shortDescription:
      "Rugged portable speaker with 360-degree sound and 20-hour battery.",
    images: [
      "https://picsum.photos/seed/speaker1/800/800",
      "https://picsum.photos/seed/speaker2/800/800",
      "https://picsum.photos/seed/speaker3/800/800",
    ],
    rating: 4.5,
    reviewCount: 678,
    stock: 120,
    sizes: undefined,
    tags: ["speaker", "bluetooth", "portable", "waterproof"],
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    createdAt: "2025-03-12",
  },
  {
    id: "prod-9",
    slug: "linen-shirt",
    name: "Premium Linen Shirt",
    category: "Clothing",
    price: 69.99,
    salePrice: null,
    description:
      "Lightweight and breathable linen shirt perfect for warm weather. Features a classic collar, chest pocket, and mother-of-pearl buttons. The relaxed fit and natural fabric make it a wardrobe staple.",
    shortDescription:
      "Lightweight and breathable linen shirt for warm weather.",
    images: [
      "https://picsum.photos/seed/linen1/800/800",
      "https://picsum.photos/seed/linen2/800/800",
      "https://picsum.photos/seed/linen3/800/800",
    ],
    rating: 4.2,
    reviewCount: 145,
    stock: 85,
    sizes: ["S", "M", "L", "XL", "XXL"],
    tags: ["linen", "shirt", "summer", "casual"],
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    createdAt: "2025-03-15",
  },
  {
    id: "prod-10",
    slug: "yoga-mat-premium",
    name: "Premium Non-Slip Yoga Mat",
    category: "Sports",
    price: 59.99,
    salePrice: 44.99,
    description:
      "Extra thick 6mm yoga mat with superior grip and cushioning. Made from eco-friendly TPE material. Non-slip surface on both sides. Includes carrying strap for easy transport. Perfect for yoga, pilates, and stretching.",
    shortDescription:
      "Extra thick 6mm eco-friendly yoga mat with superior grip.",
    images: [
      "https://picsum.photos/seed/yoga1/800/800",
      "https://picsum.photos/seed/yoga2/800/800",
      "https://picsum.photos/seed/yoga3/800/800",
    ],
    rating: 4.6,
    reviewCount: 234,
    stock: 150,
    sizes: undefined,
    tags: ["yoga", "fitness", "eco-friendly", "sports"],
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    createdAt: "2025-02-01",
  },
  {
    id: "prod-11",
    slug: "scented-candle-collection",
    name: "Artisan Scented Candle Collection",
    category: "Home & Living",
    price: 34.99,
    salePrice: null,
    description:
      "Set of 3 hand-poured soy wax candles in premium glass jars. Scents include Vanilla & Sandalwood, Fresh Linen, and Cedar & Sage. Each candle burns for 45+ hours. Made with natural essential oils and cotton wicks.",
    shortDescription:
      "Set of 3 hand-poured soy wax candles with natural essential oils.",
    images: [
      "https://picsum.photos/seed/candle1/800/800",
      "https://picsum.photos/seed/candle2/800/800",
      "https://picsum.photos/seed/candle3/800/800",
    ],
    rating: 4.7,
    reviewCount: 189,
    stock: 75,
    sizes: undefined,
    tags: ["candle", "home", "gift", "aromatherapy"],
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    createdAt: "2025-01-28",
  },
  {
    id: "prod-12",
    slug: "leather-backpack",
    name: "Vintage Leather Backpack",
    category: "Accessories",
    price: 189.99,
    salePrice: 149.99,
    description:
      "Handcrafted full-grain leather backpack that ages beautifully. Features a padded laptop compartment, multiple interior pockets, and brass hardware. The roll-top closure provides extra storage when needed.",
    shortDescription:
      "Handcrafted full-grain leather backpack with padded laptop compartment.",
    images: [
      "https://picsum.photos/seed/backpack1/800/800",
      "https://picsum.photos/seed/backpack2/800/800",
      "https://picsum.photos/seed/backpack3/800/800",
    ],
    rating: 4.8,
    reviewCount: 156,
    stock: 35,
    sizes: undefined,
    tags: ["leather", "backpack", "vintage", "travel"],
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    createdAt: "2025-02-15",
  },
];

export const reviews = [
  {
    id: "rev-1",
    name: "Sarah Mitchell",
    rating: 5,
    text: "Absolutely love my purchase! The quality exceeded my expectations. Fast shipping and beautiful packaging. Will definitely be ordering again.",
    avatar: "https://picsum.photos/seed/sarah/100/100",
    date: "2025-02-15",
  },
  {
    id: "rev-2",
    name: "James Chen",
    rating: 5,
    text: "Best online shopping experience I've had in years. The product photos are accurate, sizing is perfect, and customer service was incredibly helpful.",
    avatar: "https://picsum.photos/seed/james/100/100",
    date: "2025-02-28",
  },
  {
    id: "rev-3",
    name: "Emily Rodriguez",
    rating: 4,
    text: "Great quality for the price. The minimalist design is exactly what I was looking for. Only wish there were more color options available.",
    avatar: "https://picsum.photos/seed/emily/100/100",
    date: "2025-03-05",
  },
  {
    id: "rev-4",
    name: "Michael Park",
    rating: 5,
    text: "This is my third purchase and I'm consistently impressed. The attention to detail in both products and packaging shows they truly care about their customers.",
    avatar: "https://picsum.photos/seed/michael/100/100",
    date: "2025-03-10",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.isBestSeller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.isNewArrival);
}

export function getRelatedProducts(product: Product): Product[] {
  return products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getAllTags(): string[] {
  const tagSet = new Set<string>();
  products.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
  return Array.from(tagSet);
}

export function searchProducts(query: string): Product[] {
  const lower = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lower) ||
      p.category.toLowerCase().includes(lower) ||
      p.tags.some((t) => t.toLowerCase().includes(lower))
  );
}
