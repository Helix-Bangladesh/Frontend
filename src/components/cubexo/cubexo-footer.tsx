import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { CubexoLogo } from "@/components/cubexo/cubexo-logo";
import {
  CUBEXO_CONTACT,
  CUBEXO_NAME,
  CUBEXO_RETAIL_BRAND,
  cubexoHref,
} from "@/constants/cubexo";

export function CubexoFooter() {
  const year = new Date().getFullYear();
  const hasContact = Boolean(CUBEXO_CONTACT.email || CUBEXO_CONTACT.phone || CUBEXO_CONTACT.address);

  return (
    <footer className="bg-[#080808] text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_0.8fr_1fr] md:gap-12 md:py-16">
        <div>
          <CubexoLogo tone="light" />
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/55">
            Official Warranty Service by {CUBEXO_NAME}. Product authorization, distribution and
            warranty support for {CUBEXO_RETAIL_BRAND} and partner retail brands.
          </p>
          <p className="mt-4 text-xs leading-5 text-white/35">
            {CUBEXO_RETAIL_BRAND} is a retail brand under {CUBEXO_NAME}.
          </p>
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/40">
            Warranty
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href={cubexoHref("/warranty")} className="text-white/70 no-underline transition-colors hover:text-white">
                Register Warranty
              </Link>
            </li>
            <li>
              <Link href={cubexoHref("/check-warranty")} className="text-white/70 no-underline transition-colors hover:text-white">
                Check Warranty
              </Link>
            </li>
            <li>
              <Link href={cubexoHref("/warranty-policy")} className="text-white/70 no-underline transition-colors hover:text-white">
                Warranty Policy
              </Link>
            </li>
            <li>
              <Link href={`${cubexoHref("/")}#contact`} className="text-white/70 no-underline transition-colors hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/40">
            Contact
          </p>
          {hasContact ? (
            <ul className="mt-4 space-y-3 text-sm text-white/65">
              {CUBEXO_CONTACT.email ? (
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
                  <a href={`mailto:${CUBEXO_CONTACT.email}`} className="break-all text-white/70 no-underline hover:text-white">
                    {CUBEXO_CONTACT.email}
                  </a>
                </li>
              ) : null}
              {CUBEXO_CONTACT.phone ? (
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
                  <a href={`tel:${CUBEXO_CONTACT.phone.replace(/[^\d+]/g, "")}`} className="text-white/70 no-underline hover:text-white">
                    {CUBEXO_CONTACT.phone}
                  </a>
                </li>
              ) : null}
              {CUBEXO_CONTACT.address ? (
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
                  <span>{CUBEXO_CONTACT.address}</span>
                </li>
              ) : null}
            </ul>
          ) : (
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/45">
              Official {CUBEXO_NAME} contact information will be published here once confirmed.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-white/[0.08]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-[11px] tracking-wide text-white/35 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} {CUBEXO_NAME}. All rights reserved.</p>
          <p>Official Warranty Service by {CUBEXO_NAME}</p>
        </div>
      </div>
    </footer>
  );
}
