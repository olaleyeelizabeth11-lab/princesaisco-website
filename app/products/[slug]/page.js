import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductArt from "@/components/ProductArt";
import ProductCard from "@/components/ProductCard";
import { getCategory, getProduct, products } from "@/lib/products";
import { btnGold, btnOutline, container } from "@/lib/ui";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: product.name, description: product.summary };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  return (
    <>
      <section className="bg-tint-50">
        <div className={`${container} py-4 text-sm text-navy-900/70`}>
          <nav aria-label="Breadcrumb">
            <Link href="/products" className="hover:text-navy-700 hover:underline">
              Products
            </Link>
            <span className="mx-2">/</span>
            <Link
              href={`/products?category=${product.category}`}
              className="hover:text-navy-700 hover:underline"
            >
              {category?.name}
            </Link>
          </nav>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className={`${container} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          {product.image ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-tint-50 lg:self-start">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="flex items-center justify-center rounded-lg bg-tint-50 px-8 py-12 lg:self-start">
              <ProductArt type={product.category} className="h-56 w-auto sm:h-72" />
            </div>
          )}

          <div>
            <p className="text-base font-medium text-gold-600">{category?.name}</p>
            <h1 className="mt-2 text-5xl sm:text-6xl">{product.name}</h1>
            <p className="mt-5 max-w-xl text-lg text-navy-900/80">
              {product.summary}
            </p>

            <h2 className="mt-10 text-3xl">Specification</h2>
            <dl className="mt-4 divide-y divide-navy-900/10 border-y border-navy-900/10">
              {product.specs.map(([label, value]) => (
                <div
                  key={label}
                  className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-6"
                >
                  <dt className="font-semibold">{label}</dt>
                  <dd className="text-navy-900/80">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-navy-900/60">
              Typical specification. Confirm the grade, size and pressure rating
              you need when you request a quote.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={`/quote?product=${product.slug}`} className={btnGold}>
                Add to quote request
              </Link>
              <Link href="/products" className={btnOutline}>
                Back to products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-mist py-14 sm:py-20">
          <div className={container}>
            <h2 className="text-4xl">More in {category?.name.toLowerCase()}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
