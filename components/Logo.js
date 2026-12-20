import Image from "next/image";
import { site } from "@/lib/site";

// Roof icon from the company logo, with the company name beside it.
export default function Logo() {
  const [w, h] = site.logoSize;
  return (
    <span className="flex items-center gap-3">
      <Image
        src={site.logo}
        alt=""
        width={w}
        height={h}
        priority
        className="h-10 w-auto sm:h-11"
      />
      <span className="leading-none">
        <span className="block font-display text-2xl font-bold tracking-wide text-navy-900">
          {site.short}
        </span>
        <span className="mt-0.5 block text-xs font-medium text-gold-600">
          Global Service Limited
        </span>
      </span>
    </span>
  );
}
