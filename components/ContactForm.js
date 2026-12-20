"use client";

import { useState } from "react";
import BranchPicker from "./BranchPicker";
import { getBranch, site, whatsappLink } from "@/lib/site";
import { btnGold } from "@/lib/ui";

const field =
  "w-full rounded-md border bg-white px-4 py-3 text-base placeholder:text-navy-900/45";

export default function ContactForm() {
  const [branch, setBranch] = useState("general");
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const setField = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setSent(false);
  };

  function onSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name so we know who to reply to.";
    if (!form.message.trim()) next.message = "Write a short message so we know how to help.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const chosen = getBranch(branch);
    const text = [
      `Message for ${site.short}`,
      chosen && `Branch: ${chosen.name}`,
      "",
      `Name: ${form.name.trim()}`,
      form.phone.trim() && `Phone: ${form.phone.trim()}`,
      "",
      form.message.trim(),
    ]
      .filter((l) => l !== false && l !== undefined)
      .join("\n");

    window.open(
      whatsappLink(text, chosen ? chosen.whatsapp : site.whatsapp),
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <BranchPicker
        legend="Send your message to"
        small
        value={branch}
        onChange={(id) => {
          setBranch(id);
          setSent(false);
        }}
        allowGeneral
      />

      <div>
        <label htmlFor="c-name" className="mb-2 block text-base font-semibold">
          Name
        </label>
        <input
          id="c-name"
          value={form.name}
          onChange={setField("name")}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "c-name-error" : undefined}
          className={`${field} ${errors.name ? "border-red-700" : "border-navy-900/25"}`}
        />
        {errors.name && (
          <p id="c-name-error" className="mt-2 text-base font-medium text-red-700" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="c-phone" className="mb-2 block text-base font-semibold">
          Phone (optional)
        </label>
        <input
          id="c-phone"
          type="tel"
          value={form.phone}
          onChange={setField("phone")}
          autoComplete="tel"
          className={`${field} border-navy-900/25`}
        />
      </div>

      <div>
        <label htmlFor="c-message" className="mb-2 block text-base font-semibold">
          Message
        </label>
        <textarea
          id="c-message"
          rows={5}
          value={form.message}
          onChange={setField("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "c-message-error" : undefined}
          className={`${field} ${errors.message ? "border-red-700" : "border-navy-900/25"}`}
        />
        {errors.message && (
          <p id="c-message-error" className="mt-2 text-base font-medium text-red-700" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button type="submit" className={btnGold}>
        Send message on WhatsApp
      </button>

      {sent && (
        <p
          className="rounded-md border-l-4 border-gold-500 bg-tint-50 px-4 py-3 text-base font-medium"
          role="status"
        >
          WhatsApp opened with your message. Press send there to finish. If
          nothing opened, allow pop-ups for this site and try again.
        </p>
      )}
    </form>
  );
}
