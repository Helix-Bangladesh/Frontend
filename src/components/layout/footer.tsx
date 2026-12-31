import Link from "next/link";
import { HelixWordmark } from "@/components/layout/helix-logo";
import { FooterSocial } from "@/components/layout/footer-social";
import { FooterWatcher } from "@/components/layout/footer-watcher";
import { CookiePreferencesButton } from "@/components/analytics/cookie-preferences-button";
import { SITE_NAME } from "@/constants/site";

const SECTIONS = [
  {
    title: "Company",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms and Conditions", href: "/terms" },
      { label: "Return and Refund Policy", href: "/returns" },
      { label: "Warranty Policy", href: "/warranty-policy" },
      { label: "Delivery Policy", href: "/delivery" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Track Order", href: "/track-order" },
      { label: "After Sales Support", href: "/contact" },
      { label: "Contact Us", href: "/contact" },
      { label: "Blog", href: "/blog" },
    ],
  },
];

const headingClass = "text-[15px] font-semibold text-white";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#06070a_0%,#0a0c11_30%,#120a0e_52%,#23090e_72%,#3d0c14_90%,#52111b_100%)] text-white/75">
      <FooterWatcher />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-[8%] h-80 w-[32rem] rounded-full bg-accent/20 blur-[110px]" />
        <div className="absolute bottom-[2%] left-1/2 h-80 w-[52rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-[1360px] px-4 pt-5 sm:px-8 sm:pt-7 lg:pt-8">
        <section
          aria-label="Helix"
          className="footer-brand-glass relative overflow-hidden rounded-[24px] px-6 py-6 sm:rounded-[28px] sm:px-9 sm:py-7 lg:rounded-[30px] lg:px-12 lg:py-8"
        >
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:text-left">
            <div className="flex min-w-0 flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-6 lg:gap-8">
              <Link
                href="/"
                aria-label="Helix home"
                className="group relative inline-flex w-fit shrink-0 items-center justify-center no-underline"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-16 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/30 blur-2xl sm:h-20 sm:w-48 lg:h-24 lg:w-60"
                />
                <HelixWordmark className="relative h-11 text-white drop-shadow-[0_6px_22px_rgba(229,22,29,0.38)] sm:h-12 lg:h-16" />
              </Link>
              <span
                aria-hidden="true"
                className="hidden h-12 w-px shrink-0 bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.24)_50%,transparent)] sm:block lg:h-14"
              />
              <p className="max-w-[19rem] text-[15px] leading-relaxed text-white/60 sm:max-w-[16rem] sm:text-[17px] sm:leading-[1.55] lg:max-w-[19rem] lg:text-[20px]">
                Thoughtful technology for the everyday.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-center gap-2.5 sm:items-end">
              <span className="text-[10px] font-semibold uppercase leading-none tracking-[0.24em] text-white/40">
                Follow us
              </span>
              <FooterSocial />
            </div>
          </div>
        </section>

        <div className="px-2">
          <div className="grid max-w-[640px] grid-cols-2 gap-x-4 gap-y-8 pb-1 pt-6 sm:gap-x-16 sm:pb-0 sm:pt-7">
            {SECTIONS.map((section) => (
              <nav key={section.title} aria-label={section.title}>
                <p className={headingClass}>{section.title}</p>
                <ul className="mt-3 space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm leading-snug text-white/65 no-underline transition-colors hover:text-white sm:text-[15px]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative flex select-none justify-center overflow-hidden text-brand-500"
      >
        <HelixWordmark className="h-auto w-[min(74vw,42rem)] max-w-none opacity-[0.17]" />
      </div>

      <div className="relative mx-auto max-w-[1360px] px-6 pb-7 sm:px-10 sm:pb-9 max-md:pb-[calc(112px+env(safe-area-inset-bottom))]">
        <div className="flex flex-col gap-3 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {SITE_NAME}. All rights reserved.
          </p>
          <CookiePreferencesButton />
        </div>
      </div>
    </footer>
  );
}
