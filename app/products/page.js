import Catalog from "@/components/Catalog";
import { container } from "@/lib/ui";

export const metadata = {
  title: "Products",
  description:
    "Seamless steel pipes, fittings and flanges, air release valves, flange butterfly valves and Viking Johnson couplings.",
};

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const initialCategory =
    typeof params?.category === "string" ? params.category : "all";

  return (
    <>
      <section className="border-b border-navy-900/10 bg-tint-100 py-12 sm:py-16">
        <div className={container}>
          <h1 className="text-5xl text-center sm:text-6xl">Products</h1>
          <p className="mt-4 max-w-2xl text-center text-lg text-navy-900/75">
            Search by name, standard or pressure rating, or filter by product
            line. Open any product to see its specification.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className={container}>
          {/* key makes the catalogue reset when the category in the URL changes */}
          <Catalog key={initialCategory} initialCategory={initialCategory} />
        </div>
      </section>
    </>
  );
}
