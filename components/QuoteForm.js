"use client";

import { useState } from "react";
import BranchPicker from "./BranchPicker";
import { categories, getProduct, products } from "@/lib/products";
import { getBranch, site, whatsappLink } from "@/lib/site";
import { btnGold } from "@/lib/ui";

const field =
  "w-full rounded-md border bg-white px-4 py-3 text-base placeholder:text-navy-900/45";

export default function QuoteForm({ initialSlugs = [], initialBranch = "" }) {
  const [branch, setBranch] = useState(getBranch(initialBranch) ? initialBranch : "");
  const [items, setItems] = useState(
    initialSlugs
      .filter((slug) => getProduct(slug))
      .map((slug) => ({ slug, qty: "", spec: "" }))
  );
  const [form, setForm] = useState({ name: "", company: "", phone: "", notes: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const setField = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setSent(false);
  };

  const pickBranch = (id) => {
    setBranch(id);
    setSent(false);
  };

  const addItem = (slug) => {
    if (!slug) return;
    setItems((list) =>
      list.some((i) => i.slug === slug) ? list : [...list, { slug, qty: "", spec: "" }]
    );
    setSent(false);
  };

  const updateItem = (slug, key, value) =>
    setItems((list) => list.map((i) => (i.slug === slug ? { ...i, [key]: value } : i)));

  const removeItem = (slug) =>
    setItems((list) => list.filter((i) => i.slug !== slug));

  function validate() {
    const next = {};
    if (!branch) next.branch = "Choose the branch nearest to you so your request reaches the right team.";
    if (items.length === 0) next.items = "Add at least one product to your request.";
    if (!form.name.trim()) next.name = "Enter your name so we know who to reply to.";
    if (!form.phone.trim()) next.phone = "Enter a phone or WhatsApp number we can reach you on.";
    return next;
  }

  function onSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const chosen = getBranch(branch);

    const lines = items.map((i, n) => {
      const p = getProduct(i.slug);
      const details = [
        i.qty.trim() && `Quantity: ${i.qty.trim()}`,
        i.spec.trim() && `Size / grade: ${i.spec.trim()}`,
      ]
        .filter(Boolean)
        .join(", ");
      return `${n + 1}. ${p.name}${details ? ` (${details})` : ""}`;
    });

    const message = [
      `Quote request for ${site.short}`,
      `Branch: ${chosen.name}`,
      "",
      `Name: ${form.name.trim()}`,
      form.company.trim() && `Company: ${form.company.trim()}`,
      `Phone: ${form.phone.trim()}`,
      "",
      "Products:",
      ...lines,
      form.notes.trim() && `\nNotes: ${form.notes.trim()}`,
    ]
      .filter((l) => l !== false && l !== "")
      .join("\n");

    window.open(whatsappLink(message, chosen.whatsapp), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-10">
      {/* Branch */}
      <BranchPicker
        legend="Your nearest branch"
        hint="Your request opens in WhatsApp addressed to the branch you choose."
        value={branch}
        onChange={pickBranch}
        error={errors.branch}
      />

      {/* Products */}
      <fieldset>
        <legend className="font-display text-3xl font-bold">Products</legend>

        <div className="mt-4">
          <label htmlFor="add-product" className="mb-2 block text-base font-semibold">
            Add a product
          </label>
          <select
            id="add-product"
            value=""
            onChange={(e) => addItem(e.target.value)}
            className={`${field} max-w-xl border-navy-900/25`}
          >
            <option value="">Choose a product to add</option>
            {categories.map((c) => (
              <optgroup key={c.id} label={c.name}>
                {products
                  .filter((p) => p.category === c.id)
                  .map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          {errors.items && (
            <p className="mt-2 text-base font-medium text-red-700" role="alert">
              {errors.items}
            </p>
          )}
        </div>

        {items.length > 0 && (
          <ul className="mt-6 space-y-4">
            {items.map((i) => {
              const p = getProduct(i.slug);
              return (
                <li key={i.slug} className="rounded-md border border-l-4 border-navy-900/15 border-l-gold-500 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-lg font-semibold">{p.name}</p>
                    <button
                      type="button"
                      onClick={() => removeItem(i.slug)}
                      className="text-sm font-semibold text-tint-700 underline underline-offset-4 hover:text-red-700"
                      aria-label={`Remove ${p.name}`}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-[10rem_1fr]">
                    <div>
                      <label htmlFor={`qty-${i.slug}`} className="mb-1 block text-sm font-medium">
                        Quantity
                      </label>
                      <input
                        id={`qty-${i.slug}`}
                        value={i.qty}
                        onChange={(e) => updateItem(i.slug, "qty", e.target.value)}
                        placeholder="e.g. 50 pcs"
                        className={`${field} border-navy-900/25`}
                      />
                    </div>
                    <div>
                      <label htmlFor={`spec-${i.slug}`} className="mb-1 block text-sm font-medium">
                        Size, grade or rating
                      </label>
                      <input
                        id={`spec-${i.slug}`}
                        value={i.spec}
                        onChange={(e) => updateItem(i.slug, "spec", e.target.value)}
                        placeholder="For example 6 in, SCH 40, PN16"
                        className={`${field} border-navy-900/25`}
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </fieldset>

      {/* Contact details */}
      <fieldset>
        <legend className="font-display text-3xl font-bold">Your details</legend>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-base font-semibold">
              Name
            </label>
            <input
              id="name"
              value={form.name}
              onChange={setField("name")}
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={`${field} ${errors.name ? "border-red-700" : "border-navy-900/25"}`}
            />
            {errors.name && (
              <p id="name-error" className="mt-2 text-base font-medium text-red-700" role="alert">
                {errors.name}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="company" className="mb-2 block text-base font-semibold">
              Company (optional)
            </label>
            <input
              id="company"
              value={form.company}
              onChange={setField("company")}
              autoComplete="organization"
              className={`${field} border-navy-900/25`}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="phone" className="mb-2 block text-base font-semibold">
              Phone or WhatsApp number
            </label>
            <input
              id="phone"
              type="tel"
              value={form.phone}
              onChange={setField("phone")}
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={`${field} max-w-md ${errors.phone ? "border-red-700" : "border-navy-900/25"}`}
            />
            {errors.phone && (
              <p id="phone-error" className="mt-2 text-base font-medium text-red-700" role="alert">
                {errors.phone}
              </p>
            )}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="notes" className="mb-2 block text-base font-semibold">
              Project notes (optional)
            </label>
            <textarea
              id="notes"
              rows={4}
              value={form.notes}
              onChange={setField("notes")}
              placeholder="Delivery location, timeline or anything else we should know"
              className={`${field} border-navy-900/25`}
            />
          </div>
        </div>
      </fieldset>

      <div>
        <button type="submit" className={btnGold}>
          Send request on WhatsApp
        </button>
        <p className="mt-3 max-w-xl text-sm text-navy-900/65">
          This opens WhatsApp with your request already written. Press send in
          WhatsApp to deliver it.
        </p>
        {sent && (
          <p
            className="mt-4 max-w-xl rounded-md border-l-4 border-gold-500 bg-tint-50 px-4 py-3 text-base font-medium"
            role="status"
          >
            WhatsApp opened with your request for the {getBranch(branch)?.name}.
            Press send there to finish. If nothing opened, allow pop-ups for
            this site and try again.
          </p>
        )}
      </div>
    </form>
  );
}
