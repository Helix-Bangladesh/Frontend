import type { Metadata } from "next";
import { CUBEXO_NAME, CUBEXO_PUBLIC_URL } from "@/constants/cubexo";

export function buildCubexoMetadata(input: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${input.title} | ${CUBEXO_NAME}`;
  const url =
    input.path === "/" || input.path === ""
      ? CUBEXO_PUBLIC_URL
      : `${CUBEXO_PUBLIC_URL}${input.path.startsWith("/") ? input.path : `/${input.path}`}`;

  return {
    title: { absolute: fullTitle },
    description: input.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: fullTitle,
      description: input.description,
      url,
      siteName: CUBEXO_NAME,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: input.description,
    },
  };
}
