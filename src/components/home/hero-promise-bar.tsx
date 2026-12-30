import { WARRANTY_MONTHS } from "@/constants/site";

const PROMISES = [
  "24/7 Support",
  "100% Original",
  `${WARRANTY_MONTHS} Months Warranty`,
  "Cash on Delivery",
];

export function HeroPromiseBar() {
  return (
    <section aria-label="Our promises" className="hero-promise-bar">
      <ul className="hero-promise-list">
        {PROMISES.map((promise) => (
          <li key={promise} className="hero-promise-item">
            {promise}
          </li>
        ))}
      </ul>
    </section>
  );
}
