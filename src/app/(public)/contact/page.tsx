"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Headset,
  Mail,
  MessageCircle,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  SITE_EMAIL,
  SITE_PHONE,
  SITE_WHATSAPP,
  SUPPORT_HOURS,
} from "@/constants/site";

const hasEmail = SITE_EMAIL.includes("@");

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#111827] outline-hidden transition-[border-color,box-shadow] placeholder:text-gray-400 focus:border-accent focus:ring-2 focus:ring-accent/20";
const linkClass = "transition-colors hover:text-accent";

function ContactRow({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-3.5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fce5e6] text-accent">
        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h3 className="text-[15px] font-[600] leading-6 text-[#111827] sm:text-base">{title}</h3>
        <div className="mt-0.5 text-sm leading-6 text-[#6b7280]">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const [notice, setNotice] = useState("");

  // There is no message endpoint yet, so hand the text to WhatsApp or the mail app.
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("");
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const body = `Name: ${name}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\n\n${data.get("message")}`;

    if (SITE_WHATSAPP) {
      window.open(`https://wa.me/${SITE_WHATSAPP}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
    } else if (hasEmail) {
      window.location.href = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(`Support request from ${name}`)}&body=${encodeURIComponent(body)}`;
    } else {
      setNotice("Your message was not sent: this form is not connected yet.");
    }
  };

  return (
    <div className="care-page bg-[#f5f5f5] text-[#111827]">
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[340px] bg-[radial-gradient(ellipse_at_top,rgba(229,22,29,0.07),transparent_68%)]"
        />
        <section className="relative mx-auto max-w-[1280px] px-5 pb-1 pt-9 text-center sm:pt-12 lg:pt-14">
          <span className="inline-block rounded-full bg-[#fce5e6] px-3 py-1 text-xs font-[600] uppercase leading-5 tracking-[0.14em] text-accent-dark">
            Get in touch
          </span>
          <h1 className="mx-auto mt-4 max-w-[760px] text-balance text-[30px] font-[700] leading-[1.18] tracking-[-0.025em] text-[#111827] sm:text-[36px] sm:leading-[1.2]">
            We’d love to hear from you
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[16px] leading-7 text-[#6b7280]">
            Questions about an order, a product, or after-sales support? Send Helix a message and our team will
            get back to you shortly.
          </p>
        </section>
      </div>

      <div className="mx-auto grid max-w-[1280px] gap-6 px-5 pb-10 pt-9 sm:gap-8 sm:pt-10 lg:grid-cols-2 lg:gap-8 lg:pb-12 lg:pt-11">
        <section className="rounded-2xl border border-[#f0f0f0] bg-white p-6 shadow-[0_2px_10px_rgba(15,17,22,0.04)] sm:p-8">
          <h2 className="text-[24px] font-[700] leading-8 tracking-[-0.015em] text-[#111827]">Contact Helix</h2>
          <p className="mt-3 text-[15px] leading-7 text-[#6b7280] sm:text-base">
            Need a hand with an order, a product question or finding the right accessory? Wherever you shop with
            Helix, our team is here to help you get the most from your everyday tech.
          </p>

          <div className="mt-7 space-y-5 sm:mt-8">
            {SITE_PHONE ? (
              <ContactRow icon={Headset} title="Customer Support">
                <a href={`tel:${SITE_PHONE}`} className={linkClass}>
                  {SITE_PHONE}
                </a>
              </ContactRow>
            ) : null}
            {SITE_WHATSAPP ? (
              <ContactRow icon={MessageCircle} title="WhatsApp">
                <a
                  href={`https://wa.me/${SITE_WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Chat with our team
                </a>
              </ContactRow>
            ) : null}
            <ContactRow icon={Mail} title="Email">
              <a href={`mailto:${SITE_EMAIL}`} className={`${linkClass} break-all`}>
                {SITE_EMAIL}
              </a>
            </ContactRow>
            <ContactRow icon={Clock} title="Support Hours">
              <p>{SUPPORT_HOURS || "Support hours coming soon"}</p>
            </ContactRow>
            <ContactRow icon={Wrench} title="After Sales Support">
              <p>Warranty claims, replacements and product care.</p>
              <Link
                href="/after-sales-support"
                className="mt-1 inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-accent-dark"
              >
                Visit After Sales Support
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </ContactRow>
            <ContactRow icon={Truck} title="Order Tracking">
              <p>Already placed an order? Follow its progress from dispatch to delivery.</p>
              <Link
                href="/track-order"
                className="mt-1 inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-accent-dark"
              >
                Track your order
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </ContactRow>
          </div>
        </section>

        <form
          onSubmit={send}
          className="rounded-2xl border border-[#f0f0f0] bg-white p-6 shadow-[0_2px_10px_rgba(15,17,22,0.04)] sm:p-8"
        >
          <h2 className="text-[24px] font-[700] leading-8 tracking-[-0.015em] text-[#111827]">Send us a message</h2>
          <p className="mt-2 text-sm leading-6 text-[#6b7280]">Fill out the form below and we’ll respond as soon as we can.</p>

          <div className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-gray-700">
                  Your Name<span className="ml-0.5 text-accent" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-gray-700">
                  Your Email<span className="ml-0.5 text-accent" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-gray-700">
                Your Phone Number<span className="ml-0.5 text-accent" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                required
                placeholder="+880 1XXX-XXXXXX"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-gray-700">
                Your Message<span className="ml-0.5 text-accent" aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Tell us a bit more about how we can help…"
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-lg bg-[linear-gradient(95deg,#e5161d_0%,#c91218_100%)] px-5 py-3 text-[15px] font-[600] text-white shadow-[0_10px_24px_rgba(229,22,29,0.22)] transition-[filter,box-shadow] hover:brightness-[1.05] hover:shadow-[0_12px_28px_rgba(229,22,29,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Send Message
            </button>
            {notice ? (
              <p role="status" className="text-center text-sm font-medium text-accent">
                {notice}
              </p>
            ) : null}
          </div>
        </form>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:pb-12 lg:pb-14">
        <aside className="relative isolate overflow-hidden rounded-2xl bg-[linear-gradient(112deg,#1c090c_0%,#430b12_48%,#930e16_100%)] px-6 py-7 text-white shadow-[0_16px_40px_rgba(60,10,15,0.16)] sm:px-8 sm:py-8">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-accent/30 blur-[80px]" />
            <div className="absolute bottom-[-90px] left-[22%] h-48 w-72 rounded-full bg-[#ff5a60]/10 blur-[70px]" />
          </div>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/10 text-white sm:grid">
                <Wrench className="h-[22px] w-[22px]" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-[600] uppercase leading-4 tracking-[0.2em] text-white/50">
                  After sales support
                </p>
                <h2 className="mt-2 text-[22px] font-[700] leading-[1.25] tracking-[-0.015em] text-white sm:text-[26px]">
                  Here for you long after checkout.
                </h2>
                <p className="mt-2 max-w-[610px] text-sm leading-6 text-white/65">
                  Warranty claims, replacements and product care, explained clearly in one place.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href="/after-sales-support"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-white px-6 py-3 text-sm font-[600] text-brand-900 no-underline transition-colors hover:bg-[#fff0f0]"
              >
                Visit support hub
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/warranty-registration"
                className="inline-flex items-center justify-center rounded-[10px] border border-white/20 bg-white/[0.06] px-6 py-3 text-sm font-[600] text-white no-underline transition-colors hover:border-white/35 hover:bg-white/10"
              >
                Register your warranty
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
