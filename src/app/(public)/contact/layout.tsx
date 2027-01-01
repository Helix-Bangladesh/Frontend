import type { Metadata } from "next";
import { SITE_NAME } from "@/constants/site";

/**
 * `/contact` is a `"use client"` page (it holds form state), and Next forbids
 * exporting metadata from a client component, so it lives here.
 */
export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${SITE_NAME}: send a message about an order, a product or after-sales support. Email, support hours and care options for customers across Bangladesh.`,
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
