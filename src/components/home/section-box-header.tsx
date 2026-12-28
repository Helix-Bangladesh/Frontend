import type { ReactNode } from "react";

/** Rounded box heading shared by the home sections ("Categories", "Just dropped"). */
export function SectionBoxHeader({ id, title, action }: { id?: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex min-h-14 items-center justify-between gap-3 rounded-[8px] border border-[#ebebe9] bg-white px-3 py-2.5 sm:mb-5 sm:px-5 sm:py-3.5">
      <h2 id={id} className="font-sans text-lg font-semibold leading-7 text-ink md:text-xl">
        {title}
      </h2>
      {action}
    </div>
  );
}
