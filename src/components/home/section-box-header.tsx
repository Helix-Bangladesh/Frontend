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
        "mb-6 flex min-h-[clamp(50px,4vw,56px)] items-center gap-3 rounded-[6px] border border-[#e4e4e7] bg-white px-[clamp(12px,1.1vw,16px)] py-[clamp(10px,0.8vw,12px)] sm:mb-7",
        centered ? "justify-center" : "justify-between",
      )}
    >
      <h2
        id={id}
        className={cn(
          "font-sans text-lg font-semibold leading-7 tracking-[-0.01em] text-black md:text-[clamp(20px,1.5vw,22px)]",
          centered && "text-center",
        )}
      >
        {title}
      </h2>
      {action}
    </div>
  );
}
