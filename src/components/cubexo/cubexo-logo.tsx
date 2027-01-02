import Link from "next/link";
import { CUBEXO_NAME, cubexoHref } from "@/constants/cubexo";
import { cn } from "@/lib/utils";

export function CubexoLogo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <Link
      href={cubexoHref("/")}
      aria-label={`${CUBEXO_NAME} home`}
      className={cn(
        "inline-flex items-center gap-2.5 no-underline transition-opacity hover:opacity-80",
        light ? "text-white" : "text-[#0a0a0a]",
        className
      )}
    >
      <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill="currentColor" />
        <path
          d="M23.2 11.6a8.4 8.4 0 1 0 0 12.8"
          fill="none"
          stroke={light ? "#0a0a0a" : "#ffffff"}
          strokeWidth="3.1"
          strokeLinecap="round"
        />
        <path
          d="M25.3 15.1h-5.9M25.3 20.9h-5.9"
          stroke={light ? "#0a0a0a" : "#ffffff"}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[16px] font-semibold tracking-[0.12em]">CUBEXO</span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.34em] opacity-60">HITECH</span>
      </span>
    </Link>
  );
}
