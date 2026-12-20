import QuoteForm from "@/components/QuoteForm";
import { container } from "@/lib/ui";

export const metadata = {
  title: "Request a quote",
  description:
    "Choose your nearest branch and the products you need, then send your quote request on WhatsApp.",
};

export default async function QuotePage({ searchParams }) {
  const params = await searchParams;
  const raw = params?.product;
  const initialSlugs = Array.isArray(raw) ? raw : raw ? [raw] : [];
  const initialBranch = typeof params?.branch === "string" ? params.branch : "";

  return (
    <>
      <section className="border-b border-navy-900/10 bg-tint-100 py-12 sm:py-16">
        <div className={container}>
          <h1 className="text-5xl sm:text-6xl">Request a quote</h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-900/75">
            Pick your nearest branch, list the products you need with sizes and
            quantities, and send it on WhatsApp. The branch replies with
            availability and pricing.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className={`${container} max-w-4xl`}>
          <QuoteForm initialSlugs={initialSlugs} initialBranch={initialBranch} />
        </div>
      </section>
    </>
  );
}
