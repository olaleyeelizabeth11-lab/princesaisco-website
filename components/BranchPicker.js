import { site } from "@/lib/site";

// Radio cards for choosing a branch. Used by the quote and contact forms.
export default function BranchPicker({
  value,
  onChange,
  error,
  allowGeneral = false,
  legend,
  hint,
  small = false,
}) {
  const options = [
    ...(allowGeneral
      ? [{ id: "general", name: "Any branch", detail: `General WhatsApp ${site.whatsappDisplay}` }]
      : []),
    ...site.branches.map((b) => ({ id: b.id, name: b.name, detail: b.area })),
  ];

  return (
    <fieldset aria-describedby={error ? "branch-error" : undefined}>
      <legend className={small ? "text-lg font-semibold" : "font-display text-3xl font-bold"}>{legend}</legend>
      {hint && <p className="mt-2 max-w-xl text-navy-900/75">{hint}</p>}

      <div className={`mt-4 grid gap-3 ${allowGeneral ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
        {options.map((o) => (
          <label key={o.id} className="relative block cursor-pointer">
            <input
              type="radio"
              name="branch"
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="peer sr-only"
            />
            <span className="block rounded-md border border-navy-900/25 bg-white p-4 pr-10 transition-colors hover:border-gold-500 peer-checked:border-gold-500 peer-checked:bg-gold-400/20 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold-500">
              <span className="block text-lg font-semibold">{o.name}</span>
              <span className="mt-1 block text-sm text-navy-900/70">{o.detail}</span>
            </span>
            <span
              aria-hidden="true"
              className="absolute right-3 top-4 h-4 w-4 rounded-full border-2 border-navy-900/30 bg-white peer-checked:border-gold-600 peer-checked:bg-gold-500"
            />
          </label>
        ))}
      </div>

      {error && (
        <p id="branch-error" className="mt-3 text-base font-medium text-red-700" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
