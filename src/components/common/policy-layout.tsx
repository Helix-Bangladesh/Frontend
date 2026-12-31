import Link from "next/link";
import type { ReactNode } from "react";
import { SITE_EMAIL, SITE_NAME, SITE_PHONE, SITE_URL } from "@/constants/site";

export function PolicyLayout({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="policy-page bg-[#f5f5f5] py-3 sm:py-5 lg:py-8">
      <article className="mx-auto w-[calc(100%-16px)] max-w-[1188px] bg-white px-4 pb-10 pt-5 sm:px-6 sm:pb-12 sm:pt-7 lg:px-4 lg:pb-14 lg:pt-8">
        <h1 className="text-balance text-center text-[30px] font-[700] leading-9 tracking-[-0.01em] text-black">
          {title}
        </h1>
        {updated ? (
          <p className="mt-5 text-[16px] font-[700] leading-6 text-black">Effective Date: {updated}</p>
        ) : null}
        <p className="mt-4 text-[16px] font-normal leading-6 text-black">{intro}</p>
        <div className="mt-9">{children}</div>
      </article>
    </div>
  );
}

export function PolicySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mb-8">
      <h2 className="mb-3.5 text-[18.4px] font-[700] leading-[1.5] tracking-[-0.005em] text-black">{title}</h2>
      <div className="space-y-4 text-[16px] font-normal leading-6 text-black [&_a]:font-medium [&_h3]:text-[16.8px] [&_h3]:font-[700] [&_h3]:leading-[1.5] [&_h3]:text-black [&_li]:leading-6 [&_strong]:font-[700]">
        {children}
      </div>
    </section>
  );
}

/** Bulleted list matching the policy body copy. */
export function PolicyList({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-1.5 pl-5 marker:text-black/70">{children}</ul>;
}

/** Shared contact block for the company policy pages. */
export function PolicyContactDetails() {
  return (
    <PolicyList>
      <li>
        <strong>Brand:</strong> {SITE_NAME}, Bangladesh
      </li>
      <li>
        <strong>Email:</strong>{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="text-accent underline">
          {SITE_EMAIL}
        </a>
      </li>
      {SITE_PHONE ? (
        <li>
          <strong>Phone:</strong>{" "}
          <a href={`tel:${SITE_PHONE}`} className="text-accent underline">
            {SITE_PHONE}
          </a>
        </li>
      ) : null}
      <li>
        <strong>Website:</strong>{" "}
        <a href={SITE_URL} className="text-accent underline">
          {SITE_URL.replace(/^https?:\/\//, "")}
        </a>
      </li>
      <li>
        <strong>Customer care:</strong>{" "}
        <Link href="/contact" className="text-accent underline">
          contact us through our support page
        </Link>
      </li>
    </PolicyList>
  );
}
