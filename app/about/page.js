import Link from "next/link";
import { categories } from "@/lib/products";
import { site } from "@/lib/site";
import { btnGold, container } from "@/lib/ui";

export const metadata = {
  title: "About us",
  description: `About ${site.name}, a supplier of industrial, building and plumbing materials.`,
};

// TODO: replace this copy with the company's own story, history and credentials.
export default function AboutPage() {
  return (
    <>
      <section className="border-b border-navy-900/10 bg-tint-100 py-12 sm:py-16">
        <div className={container}>
          <h1 className="text-5xl sm:text-6xl">About {site.short}</h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-900/75">
            {site.name} supplies quality industrial, building and plumbing materials to contractors, builders and businesses from our Lagos head office and our Osogbo and Ejigbo branches.

From seamless steel pipes and fittings to valves and couplings, we supply the materials your project needs and send you a quote from your nearest branch.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className={`${container} grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20`}>
          <div className="max-w-xl space-y-5 text-lg text-navy-900/85">
            <h2 className="text-4xl text-navy-900">Materials for the job</h2>
            <p className="text-black-600">
              Contractors, engineers and builders come to us for pipe, valves
              and joining products that match their specification. We supply
              seamless steel pipe and fittings, air release valves, flange
              butterfly valves and Viking Johnson couplings and adaptors.
            </p>
            <p>
              Tell us the size, grade and pressure rating you need. We will
              confirm availability and send a quote.
            </p>
            <Link href="/quote" className={`${btnGold} mt-2`}>
              Request a quote
            </Link>
          </div>

          <div>
            <h2 className="text-4xl">Our product lines</h2>
            <ul className="mt-6 divide-y divide-navy-900/10 border-y border-navy-900/10">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/products?category=${c.id}`}
                    className="block px-2 py-4 transition-colors hover:bg-mist"
                  >
                    <span className="block font-display text-2xl font-bold">
                      {c.name}
                    </span>
                    <span className="mt-1 block text-base text-black-900/70">
                      {c.blurb}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
