import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  FileCheck2,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CUBEXO_CONTACT,
  CUBEXO_NAME,
  CUBEXO_RETAIL_BRAND,
  cubexoHref,
} from "@/constants/cubexo";
import { SITE_NAME, SITE_URL } from "@/constants/site";
import { buildCubexoMetadata } from "@/lib/cubexo-metadata";

export const metadata = buildCubexoMetadata({
  title: "Official Warranty Service",
  description:
    "Official Warranty Service by CUBEXO HITECH. Register your product, verify warranty status and learn how authorized warranty support works.",
  path: "/",
});

const SERVICES = [
  {
    icon: FileCheck2,
    title: "Register your product",
    text: "Submit your purchase details and authorized serial number. CUBEXO HITECH checks the serial against authorized product inventory before confirming registration.",
    href: cubexoHref("/warranty"),
    action: "Register Your Product",
  },
  {
    icon: ScanSearch,
    title: "Check warranty status",
    text: "Verify a warranty with the serial number or registration reference plus the registered mobile number. Private details stay masked or hidden.",
    href: cubexoHref("/check-warranty"),
    action: "Check Your Warranty",
  },
] as const;

export default function CubexoHomePage() {
  const hasContact = Boolean(CUBEXO_CONTACT.email || CUBEXO_CONTACT.phone || CUBEXO_CONTACT.address);

  return (
    <div>
      <section className="cubexo-mesh relative isolate overflow-hidden">
        <div aria-hidden="true" className="cubexo-grid pointer-events-none absolute inset-0 -z-10" />
        <div className="mx-auto flex max-w-6xl flex-col items-start px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28">
          <div className="cubexo-rise inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-black/60 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0a0a0a]" />
            Official Warranty Service by {CUBEXO_NAME}
          </div>

          <h1 className="cubexo-rise cubexo-rise-1 mt-7 max-w-4xl text-[42px] font-semibold leading-[1.02] tracking-[-0.045em] text-[#0a0a0a] sm:text-[64px] lg:text-[80px]">
            Technology, backed by
            <span className="block text-black/35">official care.</span>
          </h1>

          <p className="cubexo-rise cubexo-rise-2 mt-7 max-w-2xl text-base leading-7 text-black/55 sm:text-lg sm:leading-8">
            {CUBEXO_NAME} is the parent company responsible for product authorization, distribution
            and warranty services behind {CUBEXO_RETAIL_BRAND} and partner retail brands. Register
            your authorized product and carry your warranty record with confidence.
          </p>

          <div className="cubexo-rise cubexo-rise-3 mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href={cubexoHref("/warranty")}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0a0a0a] px-6 text-sm font-semibold text-white no-underline transition-all hover:bg-[#242424] active:scale-[0.99]"
            >
              Register Your Product
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={cubexoHref("/check-warranty")}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-black/15 bg-white/70 px-6 text-sm font-semibold text-[#0a0a0a] no-underline backdrop-blur transition-all hover:border-black/30 hover:bg-white active:scale-[0.99]"
            >
              Check Your Warranty
            </Link>
          </div>

          <div className="cubexo-rise cubexo-rise-3 mt-14 grid w-full gap-px overflow-hidden rounded-2xl border border-black/[0.08] bg-black/[0.08] sm:grid-cols-3">
            {[
              { icon: BadgeCheck, title: "Authorized inventory", text: "Serials checked before registration" },
              { icon: ShieldCheck, title: "Central warranty record", text: "One record per registered serial" },
              { icon: Sparkles, title: "Privacy-first verification", text: "Masked serials, no public documents" },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3 bg-white/70 p-5 backdrop-blur sm:p-6">
                <item.icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-black/55" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold tracking-[-0.01em] text-[#0a0a0a]">{item.title}</p>
                  <p className="mt-1 text-xs leading-5 text-black/45">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="border-y border-black/[0.07] bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-black/40">About us</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#0a0a0a] sm:text-4xl">
              The company behind the warranty.
            </h2>
          </div>
          <div className="space-y-5 text-[15px] leading-7 text-black/60 sm:text-base sm:leading-8">
            <p>
              {CUBEXO_NAME} is the parent company for product authorization, distribution and
              warranty services. Its name appears on warranty records and service communications
              even when a product is sold through one of its retail brands.
            </p>
            <p>
              Authorized serial numbers are recorded centrally. When a customer registers a product,
              the serial is checked against that authorized inventory before a warranty record is
              created. This keeps warranty administration consistent across brands, sales channels
              and future CUBEXO HITECH digital properties.
            </p>
          </div>
        </div>
      </section>

      <section className="cubexo-mesh">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-black/40">Our brands</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#0a0a0a] sm:text-4xl">
                One parent company.
                <span className="block text-black/35">A brand you already know.</span>
              </h2>
            </div>
            <div className="overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-[0_24px_70px_-45px_rgba(0,0,0,0.35)]">
              <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-start sm:p-8">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0a0a0a] text-sm font-bold tracking-[0.14em] text-white">
                  HX
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#0a0a0a]">{SITE_NAME}</h3>
                    <span className="rounded-full bg-black/[0.055] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-black/50">
                      Retail brand
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-black/55">
                    {SITE_NAME} is a retail brand under {CUBEXO_NAME}. Eligible {SITE_NAME} products
                    with an authorized serial number can be registered for CUBEXO HITECH warranty
                    service here.
                  </p>
                  <a
                    href={SITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a0a0a] underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-black"
                  >
                    Visit {SITE_NAME}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-black/[0.07] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-black/40">Warranty services</p>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#0a0a0a] sm:text-4xl">
              Registration and verification, in one place.
            </h2>
            <Link
              href={cubexoHref("/warranty-policy")}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0a0a0a] underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-black"
            >
              Read warranty policy
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="group flex flex-col rounded-3xl border border-black/[0.08] bg-[#fafaf9] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-black/15 hover:bg-white hover:shadow-[0_24px_60px_-40px_rgba(0,0,0,0.35)] sm:p-8"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0a0a0a] text-white">
                  <service.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-[#0a0a0a]">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-black/55">{service.text}</p>
                <Link
                  href={service.href}
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a0a0a] underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-black"
                >
                  {service.action}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="cubexo-mesh scroll-mt-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-black/40">Contact</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#0a0a0a] sm:text-4xl">
              Talk to {CUBEXO_NAME}.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-black/55">
              For warranty questions, product authorization or help with a registration, contact the
              official {CUBEXO_NAME} warranty team.
            </p>
          </div>
          <div className="rounded-3xl border border-black/[0.08] bg-white p-6 sm:p-8">
            {hasContact ? (
              <ul className="space-y-4 text-sm text-black/65">
                {CUBEXO_CONTACT.email ? (
                  <li>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-black/35">Email</span>
                    <a href={`mailto:${CUBEXO_CONTACT.email}`} className="mt-1 inline-block break-all font-medium text-[#0a0a0a] underline decoration-black/20 underline-offset-4">
                      {CUBEXO_CONTACT.email}
                    </a>
                  </li>
                ) : null}
                {CUBEXO_CONTACT.phone ? (
                  <li>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-black/35">Phone</span>
                    <a href={`tel:${CUBEXO_CONTACT.phone.replace(/[^\d+]/g, "")}`} className="mt-1 inline-block font-medium text-[#0a0a0a] underline decoration-black/20 underline-offset-4">
                      {CUBEXO_CONTACT.phone}
                    </a>
                  </li>
                ) : null}
                {CUBEXO_CONTACT.address ? (
                  <li>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-black/35">Office</span>
                    <p className="mt-1 font-medium text-[#0a0a0a]">{CUBEXO_CONTACT.address}</p>
                  </li>
                ) : null}
              </ul>
            ) : (
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/[0.05] text-black/55">
                  <Building2 className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#0a0a0a]">Official contact details coming soon</p>
                  <p className="mt-1.5 text-sm leading-6 text-black/50">
                    We have not published an unverified phone number, office address or legal detail.
                    Approved {CUBEXO_NAME} contact information will appear here once confirmed.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
