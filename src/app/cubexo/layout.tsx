import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CubexoFooter } from "@/components/cubexo/cubexo-footer";
import { CubexoHeader } from "@/components/cubexo/cubexo-header";
import { CUBEXO_NAME } from "@/constants/cubexo";

export const metadata: Metadata = {
  title: {
    default: `${CUBEXO_NAME} — Official Warranty Service`,
    template: `%s | ${CUBEXO_NAME}`,
  },
  description:
    "Official Warranty Service by CUBEXO HITECH. Register authorized products, check warranty status and review warranty policy information.",
};

export default function CubexoLayout({ children }: { children: ReactNode }) {
  return (
    <div className="cubexo-surface flex min-h-screen flex-col font-sans antialiased">
      <CubexoHeader />
      <main className="flex-1">{children}</main>
      <CubexoFooter />
    </div>
  );
}
