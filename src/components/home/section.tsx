import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared width, spacing and centred heading for homepage sections. */
export function Section({ title, className, children }: { title?: string; className?: string; children: ReactNode }) {
  return (
    <section className={cn("mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-12 lg:py-20", className)}>
      {title ? (
        <h2 className="mb-8 text-center font-sans text-xl font-semibold leading-7 md:text-2xl lg:mb-10">{title}</h2>
      ) : null}
      {children}
    </section>
  );
}
