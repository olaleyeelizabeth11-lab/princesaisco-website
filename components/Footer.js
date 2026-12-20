import Link from "next/link";
import Logo from "./Logo";
import Year from "./Year";
import { site, whatsappLink } from "@/lib/site";
import { categories } from "@/lib/products";
import { container } from "@/lib/ui";

const linkClass = "transition-colors hover:text-gold-400";

export default function Footer() {
  return (
    <footer className="bg-tint-100 text-black-900/80">
      <div className="h-1 bg-gold-500" />
      <div className={`${container} grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]`}>
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-base leading-relaxed">
            {site.description}
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl text-navy-900">Products</h2>
          <ul className="mt-4 space-y-2.5">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/products?category=${c.id}`} className={linkClass}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xl text-navy-900">Company</h2>
          <ul className="mt-4 space-y-2.5">
            <li><Link href="/about" className={linkClass}>About us</Link></li>
            <li><Link href="/products" className={linkClass}>All products</Link></li>
            <li><Link href="/quote" className={linkClass}>Request a quote</Link></li>
            <li><Link href="/contact" className={linkClass}>Contact and branches</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xl text-navy-900">Get in touch</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href={whatsappLink("Hello, I would like to make an enquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </li>
            {site.branches.map((b) => (
              <li key={b.id}>
                <Link href="/contact" className={linkClass}>
                  <span className="font-medium text-navy-900">{b.name}:</span> {b.area}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-black-900/10 text-center">
        <div className={`${container} py-5 text-sm`}>
          &copy; <Year /> {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
