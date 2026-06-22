import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/types/product";

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/products?category=${category.slug}`}
      className="group relative overflow-hidden rounded-xl bg-muted-light aspect-[3/2] block focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 rounded-xl"
      aria-label={`Browse ${category.name}`}
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
        <h3 className="text-white font-semibold text-lg sm:text-xl">{category.name}</h3>
        <p className="text-white/70 text-sm mt-1">{category.productCount} Products</p>
      </div>
    </Link>
  );
}
