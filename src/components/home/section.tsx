import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared width, spacing and centred heading for homepage sections. */
export function Section({
  title,
  className,
  titleClassName,
  children,
}: {
  title?: string;
  className?: string;
  titleClassName?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn("mx-auto mb-[25px] max-w-[1440px] px-4 sm:px-6 lg:px-12", className)}>
      {title ? (
        <h2 className={cn("mb-8 text-center font-sans text-xl font-semibold leading-7 md:text-2xl lg:mb-10", titleClassName)}>
          {title}
        </h2>
      ) : null}
      {children}
    </section>
  );
}
