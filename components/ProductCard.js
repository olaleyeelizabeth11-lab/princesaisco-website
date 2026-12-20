import Image from "next/image";
import Link from "next/link";
import ProductArt from "./ProductArt";
import { getCategory } from "@/lib/products";

export default function ProductCard({ product }) {
  const category = getCategory(product.category);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-t-4 border-navy-900/10 border-t-navy-900/10 bg-white transition-colors duration-200 hover:border-gold-500 hover:border-t-gold-500"
    >
      {product.image ? (
        <div className="relative aspect-[4/3] overflow-hidden bg-tint-50">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="bg-tint-50 px-6 py-7">
          <ProductArt
            type={product.category}
            className="mx-auto h-32 w-auto transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-medium text-gold-600">{category?.name}</p>
        <h3 className="mt-1.5 text-2xl text-navy-900">{product.name}</h3>
        <p className="mt-3 text-base text-navy-900/75">{product.summary}</p>
        <p className="mt-auto pt-5 text-base font-semibold text-tint-700 group-hover:text-gold-600">
          View details
        </p>
      </div>
    </Link>
  );
}
