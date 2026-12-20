"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { site, whatsappLink } from "@/lib/site";
import { btnGold, container } from "@/lib/ui";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu when the page changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Top information bar */}
      {/* <div className="hidden bg-tint-700 text-sm text-white sm:block">
        <div className={`${container} flex items-center justify-between gap-6 py-2`}>
          <p>Lagos head office, with branches in Osogbo and Ejigbo</p>
          <p className="flex items-center gap-6">
            <a href={`mailto:${site.email}`} className="hover:underline">
              {site.email}
            </a>
            <a
              href={whatsappLink("Hello, I would like to make an enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:underline"
            >
              WhatsApp {site.whatsappDisplay}
            </a>
          </p>
        </div>
      </div> */}

      <header className="sticky top-0 z-40 border-b-1 border-gold-200 bg-white">
        <div className={`${container} flex h-16 items-center justify-between lg:h-20`}>
          <Link href="/" aria-label="Princesaisco home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`border-b-2 py-1 text-base font-medium transition-colors ${
                  isActive(l.href)
                    ? "border-gold-500 text-navy-900"
                    : "border-transparent text-navy-900/70 hover:text-navy-900"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/quote" className={`${btnGold} !py-2.5`}>
              Request a quote
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-md text-navy-900 lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <path d="M5 5l14 14M19 5 5 19" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="menu-panel border-t border-navy-900/10 bg-white lg:hidden"
          >
            <div className={`${container} flex flex-col py-4`}>
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`border-l-4 py-3 pl-4 text-lg font-medium ${
                    isActive(l.href)
                      ? "border-gold-500 text-navy-900"
                      : "border-transparent text-navy-900/70"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <Link href="/quote" className={`${btnGold} mt-4`}>
                Request a quote
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
