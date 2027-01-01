import Link from "next/link";

/** Cool blue action link shared by section boxes and the mobile brand strip. */
export function ViewAllLink({ href, label = "View All" }: { href: string; label?: string }) {
  return (
    <Link
      href={href}
      className="shrink-0 text-sm font-normal text-[#2c5cf2] no-underline transition-colors hover:text-[#1f46c7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c5cf2] sm:text-[clamp(15px,1.2vw,16px)]"
    >
      {label}
    </Link>
  );
}
