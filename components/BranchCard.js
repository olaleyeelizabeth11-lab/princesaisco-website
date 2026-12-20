import Link from "next/link";
import { phoneInfo, whatsappLink } from "@/lib/site";
import { btnGold, btnOutline } from "@/lib/ui";

export default function BranchCard({ branch }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-t-4 border-navy-900/10 border-t-gold-500 bg-white p-6">
      <h3 className="text-3xl text-navy-900">{branch.name}</h3>
      <p className="mt-3 text-base text-navy-900/80">{branch.address}</p>

      <ul className="mt-4 space-y-1 text-base">
        {branch.phones.map((digits) => {
          const p = phoneInfo(digits);
          return (
            <li key={digits}>
              {p.href ? (
                <a
                  href={p.href}
                  className="font-medium text-tint-700 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-navy-700"
                >
                  {p.display}
                </a>
              ) : (
                <span className="font-medium">{p.display}</span>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <Link href={`/quote?branch=${branch.id}`} className={`${btnGold} !px-5 !py-2.5`}>
          Request a quote
        </Link>
        <a
          href={whatsappLink(`Hello ${branch.name}, I would like to make an enquiry.`, branch.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Message the ${branch.name} on WhatsApp`}
          className={`${btnOutline} !px-5 !py-2.5`}
        >
          WhatsApp us
        </a>
      </div>
    </article>
  );
}
