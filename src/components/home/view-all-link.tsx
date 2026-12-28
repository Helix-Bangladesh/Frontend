import Link from "next/link";

/** Red "View All" link shared by homepage section boxes. */
export function ViewAllLink({ href, label = "View All" }: { href: string; label?: string }) {
  return (
    <Link href={href} className="shrink-0 text-sm font-normal text-accent no-underline hover:text-accent-dark sm:text-base">
      {label}
    </Link>
  );
}
