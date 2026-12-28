import Link from "next/link";
import { Home } from "lucide-react";

/** Blue scalloped seal with a white check mark, as on the reference brand page. */
function VerifiedSeal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Verified brand">
      <path
        fill="#3b82f6"
        d="M23 12l-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69L23 12z"
      />
      <path
        d="M8.4 12.2l2.5 2.5 4.8-4.9"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Brand page header, following the reference brand layout: a rounded cover
 * banner, breadcrumb trail, then the round brand mark beside the name, verified
 * badge and the brand motto.
 */
const BANNER_ART = ["/art/cable.svg", "/art/charger.svg", "/art/power-bank.svg"];
const TILE_TILT = ["-rotate-6", "rotate-3", "rotate-6"];

export function BrandHero({
  name,
  tagline,
  logoSrc,
  logoAlt,
  initials,
}: {
  name: string;
  tagline?: string;
  logoSrc: string | null;
  logoAlt?: string;
  initials: string;
}) {
  return (
    <>
      <div className="relative h-[136px] overflow-hidden rounded-[18px] bg-[linear-gradient(150deg,#2a2f3a_0%,#15181e_55%,#0b0c10_100%)] sm:h-[180px] sm:rounded-[22px] lg:h-[220px]">
        <span aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-accent/35 blur-3xl" />
        <span aria-hidden="true" className="pointer-events-none absolute -right-10 bottom-[-35%] h-60 w-60 rounded-full bg-[#2f6bff]/25 blur-3xl" />
        <div className="relative flex h-full items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/50 sm:text-[11px]">
              Official brand store
            </p>
            <p className="mt-1.5 truncate text-[28px] font-bold leading-none tracking-[-0.04em] text-white sm:text-[42px] lg:text-[54px]">
              {name}
            </p>
            {tagline ? (
              <p className="mt-2 line-clamp-1 text-[11px] font-normal text-white/60 sm:text-[13px] lg:text-sm">
                {tagline}
              </p>
            ) : null}
          </div>
          <div aria-hidden="true" className="hidden h-full shrink-0 items-center sm:flex">
            {BANNER_ART.map((src, index) => (
              <span
                key={src}
                className={`grid h-[72px] w-[72px] place-items-center rounded-[16px] bg-white/95 shadow-[0_16px_36px_rgba(0,0,0,0.38)] ring-1 ring-white/50 lg:h-[96px] lg:w-[96px] lg:rounded-[20px] ${
                  index > 0 ? "-ml-4 lg:-ml-5" : ""
                } ${TILE_TILT[index]} ${index === 2 ? "hidden md:grid" : ""}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="h-[82%] w-[82%] select-none object-contain" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <nav aria-label="Breadcrumb" className="mt-4 flex items-center gap-1.5 text-[13px] text-ink-soft sm:text-sm lg:mt-5">
        <Link href="/" className="inline-flex items-center gap-1.5 text-ink-soft no-underline transition-colors hover:text-ink">
          <Home className="h-4 w-4" aria-hidden="true" />
          Home
        </Link>
        <span aria-hidden="true" className="text-ink-muted">/</span>
        <Link href="/brands" className="text-ink-soft no-underline transition-colors hover:text-ink">
          Brands
        </Link>
        <span aria-hidden="true" className="text-ink-muted">/</span>
        <span className="truncate font-medium text-ink" aria-current="page">
          {name}
        </span>
      </nav>

      <div className="mt-5 flex items-center gap-4 lg:mt-7 lg:gap-6">
        <span className="grid h-[72px] w-[72px] shrink-0 place-items-center overflow-hidden rounded-full border border-border bg-white shadow-[0_6px_20px_rgba(15,17,22,0.06)] lg:h-[104px] lg:w-[104px]">
          {logoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoSrc} alt={logoAlt?.trim() || `${name} logo`} className="h-full w-full object-contain p-3 lg:p-4" />
          ) : (
            <span className="text-[26px] font-bold tracking-[-0.04em] text-ink lg:text-[38px]" aria-hidden="true">
              {initials}
            </span>
          )}
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-[24px] font-bold tracking-[-0.035em] text-ink sm:text-[28px] lg:text-[34px]">
              {name}
            </h1>
            <VerifiedSeal className="h-5 w-5 shrink-0 lg:h-[26px] lg:w-[26px]" />
          </div>
          {tagline ? (
            <p className="mt-1 line-clamp-1 text-[12px] font-normal text-ink-soft sm:text-[13px] lg:text-[14px]">
              {tagline}
            </p>
          ) : null}
        </div>
      </div>
    </>
  );
}
