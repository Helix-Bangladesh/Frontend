import { SITE_URL } from "./site.ts";

/**
 * CUBEXO HITECH warranty front end.
 *
 * The routes live under /cubexo today. `NEXT_PUBLIC_CUBEXO_URL` lets metadata
 * point at the future standalone domain without changing warranty records or
 * backend logic; `NEXT_PUBLIC_CUBEXO_BASE_PATH` can change internal links if the
 * pages are mounted elsewhere.
 */
const rawBasePath = process.env.NEXT_PUBLIC_CUBEXO_BASE_PATH?.trim();
export const CUBEXO_BASE_PATH =
  rawBasePath && rawBasePath !== "/" ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}` : "/cubexo";

export const CUBEXO_PUBLIC_URL = (
  process.env.NEXT_PUBLIC_CUBEXO_URL?.trim() || `${SITE_URL}${CUBEXO_BASE_PATH}`
).replace(/\/+$/, "");

export const CUBEXO_NAME = "CUBEXO HITECH";
export const CUBEXO_PARENT_COMPANY = "CUBEXO HITECH";
export const CUBEXO_RETAIL_BRAND = "HELIX";
export const CUBEXO_DEFAULT_WARRANTY_MONTHS = 12;
export const CUBEXO_MAX_RECEIPT_BYTES = 5 * 1024 * 1024;
export const CUBEXO_RECEIPT_ACCEPT = ".pdf,.jpg,.jpeg,.png";

export const cubexoHref = (path = ""): string => {
  if (!path || path === "/") return CUBEXO_BASE_PATH;
  return `${CUBEXO_BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
};

/** Placeholders stay honest until CUBEXO HITECH supplies approved details. */
export const CUBEXO_CONTACT = {
  email: process.env.NEXT_PUBLIC_CUBEXO_CONTACT_EMAIL?.trim() || "",
  phone: process.env.NEXT_PUBLIC_CUBEXO_CONTACT_PHONE?.trim() || "",
  address: process.env.NEXT_PUBLIC_CUBEXO_CONTACT_ADDRESS?.trim() || "",
} as const;

export const CUBEXO_NAV = [
  { label: "Home", href: cubexoHref("/") },
  { label: "Register Warranty", href: cubexoHref("/warranty") },
  { label: "Check Warranty", href: cubexoHref("/check-warranty") },
  { label: "Warranty Policy", href: cubexoHref("/warranty-policy") },
  { label: "Contact", href: `${CUBEXO_BASE_PATH}#contact` },
] as const;

export type CubexoPolicySection = {
  id: string;
  title: string;
  paragraphs: string[];
};

/**
 * Editable placeholder policy. Final terms must be approved by CUBEXO HITECH
 * before launch; nothing here should be read as a published legal commitment.
 */
export const CUBEXO_POLICY_SECTIONS: readonly CubexoPolicySection[] = [
  {
    id: "warranty-duration",
    title: "Warranty duration",
    paragraphs: [
      "The default registration period is 12 months from the purchase date. CUBEXO HITECH can configure a different warranty duration for an individual product, and the registration confirmation shows the period that applies to the registered product.",
    ],
  },
  {
    id: "warranty-coverage",
    title: "Warranty coverage",
    paragraphs: [
      "This section will explain which CUBEXO HITECH products and faults are eligible for warranty service. Final coverage wording is pending approval by CUBEXO HITECH.",
    ],
  },
  {
    id: "manufacturing-defects",
    title: "Manufacturing defects",
    paragraphs: [
      "Placeholder: the approved policy will describe how defects in materials or workmanship are assessed and the remedies available after inspection.",
    ],
  },
  {
    id: "warranty-exclusions",
    title: "Warranty exclusions",
    paragraphs: [
      "Placeholder: the approved policy will list the situations that fall outside warranty coverage. No exclusion should be relied upon until the final policy is published.",
    ],
  },
  {
    id: "physical-damage",
    title: "Physical damage",
    paragraphs: [
      "Placeholder: the approved policy will explain how CUBEXO HITECH treats accidental damage, cracks, impact and other physical damage.",
    ],
  },
  {
    id: "water-liquid-damage",
    title: "Water or liquid damage",
    paragraphs: [
      "Placeholder: the approved policy will explain how CUBEXO HITECH treats water, moisture, sweat and other liquid exposure.",
    ],
  },
  {
    id: "unauthorized-repair",
    title: "Unauthorized repair or modification",
    paragraphs: [
      "Placeholder: the approved policy will explain how repairs, disassembly or modifications by unauthorized parties affect warranty eligibility.",
    ],
  },
  {
    id: "proof-of-purchase",
    title: "Proof of purchase",
    paragraphs: [
      "Keep the invoice or purchase receipt. CUBEXO HITECH may ask for the proof of purchase, the registered serial number or the warranty registration reference when a claim is reviewed.",
    ],
  },
  {
    id: "claim-procedure",
    title: "Warranty claim procedure",
    paragraphs: [
      "Placeholder: the approved policy will set out the step-by-step claim process, including how to submit a claim, how the product is inspected and how a decision is communicated.",
    ],
  },
  {
    id: "customer-support",
    title: "Customer support",
    paragraphs: [
      "CUBEXO HITECH customer-support contact details will be published here once confirmed. This placeholder does not invent a phone number, address or service-level commitment.",
    ],
  },
];
