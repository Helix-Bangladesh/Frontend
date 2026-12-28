import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { WARRANTY_MONTHS } from "@/constants/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "About Helix: thoughtfully chosen chargers, cables, power banks and mobile accessories in Bangladesh.",
  alternates: { canonical: "/about" },
};

const linkClass = "text-accent underline";

// DRAFT wording. Add the company's own story, name and address before launch.
const SECTIONS: { title: string; body: ReactNode }[] = [
  {
    title: "A considered edit of everyday tech",
    body: "Helix brings together thoughtfully chosen chargers, cables, power banks and mobile accessories in one dependable place. We want people in Bangladesh to find the technology they use every day, with someone local to turn to afterwards.",
  },
  {
    title: "Charging for Everyday Life",
    body: "Our phones carry work, study and family calls, so keeping them charged should be easy. The range covers power banks, wall chargers, car chargers, wireless chargers, cables and other accessories for home, office and travel.",
  },
  {
    title: "Support After You Buy",
    body: (
      <>
        Products carry a {WARRANTY_MONTHS} month warranty against manufacturing defects. Keep your invoice, and see{" "}
        <Link href="/warranty-registration" className={linkClass}>Warranty Registration</Link> for details.
      </>
    ),
  },
  {
    title: "Growing With Our Dealers",
    body: (
      <>
        We want Helix to be easy to find across Bangladesh. Retailers and wholesalers are welcome to{" "}
        <Link href="/dealer-enquiry" className={linkClass}>send a dealer enquiry</Link>.
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-14 pt-8 lg:pt-6">
      <h1 className="text-center text-[32px] font-semibold! text-ink">About Us</h1>

      {/* A drawing until there is a real photo of the team, office or warehouse. */}
      <div className="mt-5 flex aspect-[3/2] items-end justify-center overflow-hidden bg-gradient-to-br from-[#f5c46a] via-[#f5c46a] to-[#f2a93b] px-[4%] pb-[8%]">
        {["car-charger", "charger", "power-bank", "wireless-charger", "cable"].map((name) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={name}
            src={`/art/${name}.svg`}
            alt=""
            className={name === "power-bank" ? "-mx-[3%] mb-[6%] w-[42%]" : "-mx-[3%] w-[24%]"}
          />
        ))}
      </div>

      <div className="mt-5 text-sm leading-[21px] text-[#97979d]">
        {SECTIONS.map((section) => (
          <section key={section.title}>
            <h2 className="text-sm font-bold! text-[#97979d]">{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
