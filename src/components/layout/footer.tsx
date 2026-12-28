import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { FooterSocial } from "@/components/layout/footer-social";
import { FooterWatcher } from "@/components/layout/footer-watcher";
import { SITE_EMAIL, SITE_NAME, SITE_PHONE, SITE_WHATSAPP } from "@/constants/site";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "Brands", href: "/brands" },
      { label: "Pre-order", href: "/pre-order" },
      { label: "About Us", href: "/about" },
      { label: "Read Our Blogs", href: "/blog" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Track Order", href: "/track-order" },
      { label: "Warranty Registration", href: "/warranty-registration" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

const POLICIES = [
  { label: "Delivery", href: "/delivery" },
  { label: "Returns", href: "/returns" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

const headingClass = "text-[15px] font-semibold text-white";

export function Footer() {
  return (
    <footer className="mt-8">
      <div className="relative overflow-hidden bg-[linear-gradient(160deg,#2a2f3a_0%,#15181e_55%,#0b0c10_100%)] text-white/75">
        <FooterWatcher />
        <div className="mx-auto max-w-[1360px] px-6 pb-7 pt-10 sm:px-10 sm:pt-12 max-md:pb-[calc(112px+env(safe-area-inset-bottom))]">
          <div className="flex flex-col gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2.5">
              <Link href="/" aria-label="Helix home" className="inline-flex w-fit items-center gap-2.5 no-underline">
                <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-white text-[23px] font-semibold leading-none text-ink">
                  H
                </span>
                <span className="text-[22px] font-semibold leading-none tracking-[-0.075em] text-white">
                  Helix<span className="text-accent">.</span>
                </span>
              </Link>
              <p className="text-sm text-white/50">Thoughtful technology for the everyday.</p>
            </div>
            <FooterSocial />
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 py-8 sm:grid-cols-3 sm:gap-x-6 sm:py-10">
            {COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className={headingClass}>{column.title}</p>
                <ul className="mt-3 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-[15px] text-white/65 no-underline transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="col-span-2 min-w-0 sm:col-span-1">
              <p className={headingClass}>Contact</p>
              <ul className="mt-3 space-y-3 text-[15px] leading-5">
                <li className="flex min-w-0 items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white/45" aria-hidden="true" />
                  {SITE_PHONE ? (
                    <a href={`tel:${SITE_PHONE}`} className="break-words text-white/65 no-underline hover:text-white">
                      {SITE_PHONE}
                    </a>
                  ) : (
                    <span className="text-white/65">Phone number coming soon</span>
                  )}
                </li>
                {SITE_WHATSAPP ? (
                  <li className="flex min-w-0 items-start gap-2">
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-white/45" aria-hidden="true" />
                    <a
                      href={`https://wa.me/${SITE_WHATSAPP}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/65 no-underline hover:text-white"
                    >
                      Say Hi! on WhatsApp
                    </a>
                  </li>
                ) : null}
                <li className="flex min-w-0 items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white/45" aria-hidden="true" />
                  <a href={`mailto:${SITE_EMAIL}`} className="break-words text-white/65 no-underline hover:text-white">
                    {SITE_EMAIL}
                  </a>
                </li>
                <li className="flex min-w-0 items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/45" aria-hidden="true" />
                  <Link href="/where-to-buy" className="text-white/65 no-underline hover:text-white">
                    Store Location
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; 2026 {SITE_NAME}. All rights reserved.
            </p>
            <nav aria-label="Policies" className="flex flex-wrap gap-x-4 gap-y-1">
              {POLICIES.map((policy) => (
                <Link key={policy.label} href={policy.href} className="text-white/45 no-underline transition-colors hover:text-white">
                  {policy.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
