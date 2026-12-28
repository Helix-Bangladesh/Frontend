import Link from "next/link";
import { HelixMark, HelixWordmark } from "@/components/layout/helix-logo";
import { cn } from "@/lib/utils";

const SIZE_CLASSES = {
  sm: { wordmark: "h-4", mark: "h-4 w-4" },
  md: { wordmark: "h-5", mark: "h-5 w-5" },
  lg: { wordmark: "h-6", mark: "h-6 w-6" },
  header: { wordmark: "h-[19px] lg:h-[22px]", mark: "h-5 w-5 lg:h-6 lg:w-6" },
  footer: { wordmark: "h-6", mark: "h-6 w-6" },
} as const;

type BrandLogoProps = {
  href?: string;
  size?: keyof typeof SIZE_CLASSES;
  variant?: "full" | "icon";
  className?: string;
  label?: string;
  priority?: boolean;
};

/** The helix. wordmark link — official kit artwork, tinted through text colour. */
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
      className={cn("inline-flex shrink-0 items-center no-underline", className)}
    >
      {variant === "icon" ? (
        <HelixMark className={cn("text-ink", dimensions.mark)} />
      ) : (
        <HelixWordmark className={cn("text-ink", dimensions.wordmark)} />
      )}
    </Link>
  );
}
