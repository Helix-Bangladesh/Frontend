import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Rounded box heading shared by the home sections ("Categories", "Just dropped"). */
export function SectionBoxHeader({
  id,
  title,
  action,
  centered = false,
}: {
  id?: string;
  title: string;
  action?: ReactNode;
  centered?: boolean;
}) {
  return (
    <div
      className={cn(
        "mb-6 flex min-h-[60px] items-center gap-3 rounded-[14px] border border-[#ebebe9] bg-white px-4 py-3 shadow-[0_2px_12px_rgba(15,17,22,0.03)] sm:mb-7 sm:px-5 sm:py-3.5",
        centered ? "justify-center" : "justify-between",
      )}
    >
      <h2
        id={id}
        className={cn("font-sans text-lg font-semibold leading-7 text-ink md:text-xl", centered && "text-center")}
      >
        {title}
      </h2>
      {action}
    </div>
  );
}
