import Image from "next/image";
import Link from "next/link";
import BranchCard from "@/components/BranchCard";
import FlangeHero from "@/components/FlangeHero";
import ProductArt from "@/components/ProductArt";
import ProductCard from "@/components/ProductCard";
import {
  categories,
  countInCategory,
  firstPhotoInCategory,
  heroImage,
  products,
} from "@/lib/products";
import { site } from "@/lib/site";
import { btnGhost, btnGold, btnNavy, container } from "@/lib/ui";

// const steps = [
//   {
//     title: "Choose your products",
//     text: "Add items from the catalogue with the size, grade and quantity you need.",
//   },
//   {
//     title: "Pick your nearest branch",
//     text: "Choose Lagos, Osogbo or Ejigbo. Your request goes to that branch.",
//   },
//   {
//     title: "Send it on WhatsApp",
//     text: "Your request opens in WhatsApp, ready to send. The branch replies with availability and pricing.",
//   },
// ];

// Shown behind the hero text until a real photo is added at public/products/hero.jpg
function HeroBackdrop() {
  return (
    <div className="absolute inset-0 -z-20 bg-navy-800" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <FlangeHero className="absolute -right-24 top-1/2 w-[34rem] -translate-y-1/2 opacity-30 sm:opacity-40 lg:right-0 lg:w-[44rem]" />
    </div>
  );
}

export default function Home() {
  const featured = products.filter((p) => p.featured);

  return (
    <>
      {/* Hero: photo background with the text on top */}
      <section className="relative isolate overflow-hidden bg-navy-900 text-white">
        {heroImage ? (
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
        ) : (
          <HeroBackdrop />
        )}
        <div
          className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950/85 via-navy-950/60 to-navy-950/25"
          aria-hidden="true"
        />

        <div className={`${container} flex min-h-[30rem] flex-col justify-center py-14 sm:min-h-[32rem] lg:min-h-[34rem] lg:py-20`}>
          <div className="max-w-3xl">
            <h1
              className="rise text-5xl sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.1s" }}
            >
              Steel pipe, valves and couplings for lines that <br/> have to hold.
            </h1>
            <p
              className="rise mt-6 max-w-2xl text-lg text-white/90 sm:text-xl"
              style={{ animationDelay: "0.25s" }}
            >
              {site.name} supplies seamless steel pipe and fittings, air release
              valves, flange butterfly valves and Viking Johnson couplings for
              industrial, building and plumbing projects.
            </p>
            <div
              className="rise mt-9 flex flex-wrap gap-4"
              style={{ animationDelay: "0.4s" }}
            >
              <Link href="/quote" className={btnGold}>
                Request a quote
              </Link>
              <Link href="/products" className={btnGhost}>
                Browse products
              </Link>
            </div>
          </div>
        </div>

        {/* Branch quick pick */}
        {/* <div className={`${container} pb-8`}>
          <div
            className="rise flex flex-col gap-4 rounded-lg bg-white p-4 text-navy-900 shadow-lg shadow-navy-950/20 sm:flex-row sm:items-center sm:justify-between sm:p-5"
            style={{ animationDelay: "0.55s" }}
          >
            <p className="text-lg font-semibold">
              Get a quote from your nearest branch
            </p>
            <div className="flex flex-wrap gap-3">
              {site.branches.map((b) => (
                <Link
                  key={b.id}
                  href={`/quote?branch=${b.id}`}
                  className={`${btnNavy} !px-5 !py-2.5`}
                >
                  {b.id === "lagos" ? "Lagos" : b.id === "osogbo" ? "Osogbo" : "Ejigbo"}
                </Link>
              ))}
            </div>
          </div>
        </div> */}
      </section>

      {/* Product lines */}
      <section className="py-16 sm:py-24">
        <div className={`${container} grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16`}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-4xl sm:text-5xl">What we supply</h2>
            <p className="mt-5 max-w-md text-black-900/75">
              Each product lists its standards, sizes and
              pressure ratings so you can match it to your specification.
            </p>
            <Link href="/products" className={`${btnNavy} mt-7`}>
              See all products
            </Link>
          </div>

          <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
            {categories.map((c) => {
              const photo = firstPhotoInCategory(c.id);
              return (
                <li key={c.id}>
                  <Link
                    href={`/products?category=${c.id}`}
                    className="group grid grid-cols-[96px_1fr] items-center gap-5 px-2 py-5 transition-colors hover:bg-tint-50 sm:grid-cols-[132px_1fr_auto] sm:px-4"
                  >
                    {photo ? (
                      <span className="relative block aspect-[4/3] overflow-hidden rounded-md bg-tint-50">
                        <Image src={photo} alt="" fill sizes="132px" className="object-cover" />
                      </span>
                    ) : (
                      <ProductArt type={c.id} className="h-16 w-auto sm:h-20" />
                    )}
                    <span>
                      <span className="block font-display text-2xl font-bold text-navy-900 group-hover:text-tint-700 sm:text-3xl">
                        {c.name}
                      </span>
                      <span className="mt-1 block text-base text-black-900/70">
                        {c.blurb}
                      </span>
                    </span>
                    <span className="hidden text-sm font-semibold text-gold-600 sm:block">
                      {countInCategory(c.id)}{" "}
                      {countInCategory(c.id) === 1 ? "product" : "products"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-tint-50 py-16 sm:py-24">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl sm:text-5xl">Featured products</h2>
            <Link
              href="/products"
              className="text-base font-semibold text-tint-700 underline decoration-gold-300 decoration-2 underline-offset-2 hover:text-navy-700"
            >
              View the full catalogue
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* How a quote works */}
      <section className="bg-tint-100 py-16 sm:py-24">
        <div className={container}>
          <h2 className="text-4xl text-center sm:text-5xl">How a quote works</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-gold-400 pt-5">
                <span className="font-display text-5xl font-bold text-gold-600">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-2xl">{s.title}</h3>
                <p className="mt-2 max-w-sm text-black-900/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Branches */}
      <section className="py-16 sm:py-24">
        <div className={container}>
          <h2 className="text-4xl text-center sm:text-5xl">Find your nearest branch</h2>
          <p className="mt-4 max-w-2xl text-center text-black-900/75">
            Call, message on WhatsApp or send a quote request straight to the
            branch closest to you.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {site.branches.map((b) => (
              <BranchCard key={b.id} branch={b} />
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="bg-gold-300/35 py-14 sm:py-16">
        <div className={`${container} flex flex-wrap items-center justify-between gap-6`}>
          <div>
            <h2 className="text-4xl text-navy-900 sm:text-5xl">
              Have a materials list ready?
            </h2>
            <p className="mt-3 max-w-xl text-lg text-black-900/80">
              Send it as it is. We will match it to what we supply.
            </p>
          </div>
          <Link href="/quote" className={btnNavy}>
            Request a quote
          </Link>
        </div>
      </section>
    </>
  );
}
