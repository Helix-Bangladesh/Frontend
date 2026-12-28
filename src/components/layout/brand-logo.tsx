import Link from "next/link";
import { cn } from "@/lib/utils";

const SIZE_CLASSES = {
  sm: { mark: "h-6 w-6 rounded-[8px] text-[15px]", name: "text-[15px]" },
  md: { mark: "h-7 w-7 rounded-[9px] text-[17px]", name: "text-[17px]" },
  lg: { mark: "h-8 w-8 rounded-[10px] text-[20px]", name: "text-[20px]" },
  header: {
    mark: "h-[31px] w-[31px] rounded-[10px] text-[20px] lg:h-[34px] lg:w-[34px] lg:text-[22px]",
    name: "text-[19px] lg:text-[20px]",
  },
  footer: { mark: "h-9 w-9 rounded-[11px] text-[23px]", name: "text-[22px]" },
} as const;

type BrandLogoProps = {
  href?: string;
  size?: keyof typeof SIZE_CLASSES;
  variant?: "full" | "icon";
  className?: string;
  label?: string;
  priority?: boolean;
};

/** The Helix wordmark: a black mark with the letter, wordmark and red full stop. */
export function BrandLogo({
  href = "/",
  size = "md",
  variant = "full",
  className,
  label = "Helix home",
}: BrandLogoProps) {
  const dimensions = SIZE_CLASSES[size];

  return (
    <Link
      href={href}
      aria-label={label}
      className={cn("inline-flex shrink-0 items-center gap-[9px] no-underline", className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid place-items-center bg-ink font-semibold leading-none text-white",
          dimensions.mark,
        )}
      >
        H
      </span>
      {variant === "full" ? (
        <span
          aria-hidden="true"
          className={cn(
            "font-semibold leading-none tracking-[-0.075em] text-ink",
            dimensions.name,
          )}
        >
          Helix<span className="text-accent">.</span>
        </span>
      ) : null}
    </Link>
  );
}
