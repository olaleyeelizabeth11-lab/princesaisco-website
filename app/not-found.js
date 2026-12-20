import Link from "next/link";
import { btnGold, container } from "@/lib/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="py-24">
      <div className={container}>
        <h1 className="text-5xl sm:text-6xl">We could not find that page</h1>
        <p className="mt-4 max-w-xl text-lg text-navy-900/75">
          The link may be out of date or the product may have moved. Browse the
          catalogue to find what you need.
        </p>
        <Link href="/products" className={`${btnGold} mt-8`}>
          Browse products
        </Link>
      </div>
    </section>
  );
}
