import type { Metadata } from "next";
import Link from "next/link";
import { WARRANTY_MONTHS } from "@/constants/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Helix: the biggest online gadget shop in Bangladesh for chargers, cables, power banks, audio and smart accessories at the best price, with exceptional customer service.",
  alternates: { canonical: "/about" },
};

const linkClass =
  "font-medium text-accent underline decoration-accent/35 underline-offset-[3px] transition-colors hover:text-accent-dark hover:decoration-accent-dark";

export default function AboutPage() {
  return (
    <div className="care-page bg-[#f5f5f5] pb-8 sm:pb-10">
      <article className="mx-auto w-full max-w-[1200px] bg-white px-5 pb-10 pt-7 sm:px-9 sm:pb-11 sm:pt-8 lg:px-10 lg:pb-12 lg:pt-9">
        <h1 className="text-center text-[30px] font-[700] leading-[1.2] tracking-[-0.02em] text-black">About Us</h1>

        <div className="mt-5 space-y-5 text-[16.5px] font-normal leading-[1.75] text-[#1b1b1d] sm:mt-6 sm:space-y-6 sm:text-[18.5px] sm:leading-[1.8] lg:text-justify">
          <p>
            Helix is the biggest online gadget shop in Bangladesh. We bring together chargers, cables, power
            banks, audio and smart accessories from trusted brands at the best price, with exceptional customer
            service — so every gadget you need for daily life is simpler to find, compare and trust.
          </p>

          <h2 className="text-center text-[21px] font-[700] leading-snug tracking-[-0.01em] text-black sm:text-[23px]">
            Our Vision
          </h2>
          <p>
            We believe the technology you rely on every day should feel simple, dependable and considered. Our
            vision is to make well-chosen charging and mobile essentials accessible across Bangladesh, backed
            by clear product information and a local team that remains helpful long after checkout.
          </p>

          <h2 className="text-[21px] font-[700] leading-snug tracking-[-0.01em] text-black sm:text-[23px]">
            What You’ll Find at Helix
          </h2>
          <p>Our range is shaped around the devices people carry, charge, study, work and travel with:</p>
          <ul className="list-disc space-y-3 pl-5 marker:text-[#a1a1aa]">
            <li>
              <strong className="font-[600] text-black">Charging essentials:</strong> wall chargers, car
              chargers, wireless chargers, power banks and durable cables for home, desk and travel.
            </li>
            <li>
              <strong className="font-[600] text-black">Everyday audio and add-ons:</strong> earbuds, speakers,
              holders and other practical accessories chosen for the way people actually use their devices.
            </li>
            <li>
              <strong className="font-[600] text-black">Clearer choices:</strong> product information focused on
              what matters, so you can compare connector type, output, compatibility and price with confidence.
            </li>
          </ul>

          <h2 className="text-[21px] font-[700] leading-snug tracking-[-0.01em] text-black sm:text-[23px]">
            Why Choose Helix?
          </h2>
          <ul className="list-disc space-y-3 pl-5 marker:text-[#a1a1aa]">
            <li>
              <strong className="font-[600] text-black">A wide, trusted range:</strong> we bring together the
              gadgets and accessories people use every day and offer them at the best price we can.
            </li>
            <li>
              <strong className="font-[600] text-black">Guidance you can use:</strong> if a charger or cable is
              not right for your device, we would rather help you choose correctly than sell you the wrong
              thing. Ask us before you order.
            </li>
            <li>
              <strong className="font-[600] text-black">Support after the sale:</strong> eligible products carry
              a {WARRANTY_MONTHS}-month warranty against manufacturing defects. Our care team helps you
              register, diagnose and claim, with the full terms in our{" "}
              <Link href="/warranty-policy" className={linkClass}>
                Warranty Policy
              </Link>
              .
            </li>
          </ul>

          <h3 className="pt-1 text-[22px] font-[700] leading-[1.3] tracking-[-0.015em] text-black sm:text-[25px]">
            Built Around Everyday Life
          </h3>
          <p>
            At Helix, we care about more than boxes and specifications. We care about the charger that is ready
            before a long commute, the cable that stays dependable on your desk, the power bank that keeps your
            plans moving and the sound that makes a break feel better. Whether you are replacing one accessory
            or building a setup from scratch, we want to help you choose well and stay supported.
          </p>
          <p>
            Explore the range in our{" "}
            <Link href="/shop" className={linkClass}>
              online shop
            </Link>
            , or{" "}
            <Link href="/contact" className={linkClass}>
              get in touch with our team
            </Link>{" "}
            whenever you need a hand. Welcome to Helix, your ultimate destination for every gadget you need in
            daily life.
          </p>
        </div>
      </article>
    </div>
  );
}
