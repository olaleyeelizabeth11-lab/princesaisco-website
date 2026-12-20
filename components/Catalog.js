"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { categories, products } from "@/lib/products";

export default function Catalog({ initialCategory = "all" }) {
  const [category, setCategory] = useState(
    categories.some((c) => c.id === initialCategory) ? initialCategory : "all"
  );
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      const haystack = [
        p.name,
        p.summary,
        ...p.specs.map(([label, value]) => `${label} ${value}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query]);

  const chip = (active) =>
    `rounded-md px-4 py-2 text-base font-medium transition-colors ${
      active
        ? "bg-tint-700 text-white"
        : "bg-mist text-navy-900 hover:bg-gold-500/20"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-navy-900/10 pb-6">
        <div>
          <label htmlFor="product-search" className="mb-2 block text-base font-semibold">
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try ASTM A106, PN16 or elbow"
            className="w-full max-w-xl rounded-md border border-navy-900/25 bg-white px-4 py-3 text-base placeholder:text-navy-900/45"
          />
        </div>

        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={category === "all"}
            className={chip(category === "all")}
          >
            All products
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              aria-pressed={category === c.id}
              className={chip(category === c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-base text-navy-900/70" aria-live="polite">
        Showing {results.length} {results.length === 1 ? "product" : "products"}
      </p>

      {results.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-lg border border-dashed border-navy-900/25 p-8">
          <p className="text-lg font-semibold">No products match your search.</p>
          <p className="mt-1 text-navy-900/75">
            Check the spelling, try a shorter term, or choose a different
            category. You can also send us what you need and we will find it.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="mt-5 rounded-md bg-tint-700 px-5 py-2.5 font-semibold text-white hover:bg-navy-700"
          >
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}
