import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

/**
 * Official "helix." wordmark from `helix-logo-kit` (pixel h/e/i/x, script l, red
 * dot). It paints in `currentColor`, so the caller picks the tone with a text
 * colour class (`text-ink` on light surfaces, `text-white` on dark).
 */
export function HelixWordmark({ className }: LogoProps) {
  return (
    <svg
      viewBox="104 343 816 337"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn("w-auto", className)}
    >
      <path transform="translate(128 451) scale(29.17)" d="M0 0h1v3h-1zM2 2h2v1h-2zM0 3h2v1h-2zM4 3h1v4h-1zM0 4h1v3h-1zM7 2h3v1h-3zM6 3h1v1h-1zM10 3h1v1h-1zM6 4h4v1h-4zM6 5h1v1h-1zM7 6h3v1h-3z"/>
      <path transform="translate(633.66 451) scale(29.17)" d="M0 0h1v1h-1zM0 2h1v5h-1zM2 2h1v1h-1zM6 2h1v1h-1zM3 3h1v1h-1zM5 3h1v1h-1zM4 4h1v1h-1zM3 5h1v1h-1zM5 5h1v1h-1zM2 6h1v1h-1zM6 6h1v1h-1z"/>
      <path fillRule="evenodd" d="M486.75 656.59C479.30 655.87 475.15 654.73 470.92 652.22C459.30 645.33 454.73 628.26 458.78 606.88C460.05 600.15 462.66 589.67 464.90 582.32C471.12 561.82 480.09 538.29 489.18 518.62C490.00 516.84 491.33 513.91 492.13 512.12C506.52 479.81 535.63 431.35 553.63 409.73C575.21 383.81 593.32 370.38 610.25 367.75C630.02 364.68 643.97 374.49 643.85 391.38C643.77 401.56 639.10 412.19 624.59 435.19C614.93 450.50 599.61 471.58 589.10 484.00C588.11 485.17 586.09 487.59 584.60 489.38C569.74 507.21 547.54 530.35 527.01 549.38C516.93 558.72 512.19 563.02 508.12 566.50C506.61 567.79 504.70 569.48 503.87 570.24C502.41 571.58 495.19 577.64 492.12 580.10C488.01 583.40 486.58 584.91 485.91 586.69C484.05 591.67 481.40 602.98 480.13 611.38C477.24 630.40 484.52 644.50 497.23 644.50C513.48 644.50 546.33 618.84 571.50 586.49C580.37 575.08 580.68 574.75 582.62 574.75C586.80 574.75 587.22 578.26 583.68 583.54C576.90 593.66 563.86 609.74 554.54 619.48C534.99 639.90 522.82 648.71 506.50 654.24C500.87 656.15 492.54 657.14 486.75 656.59ZM496.54 564.03C499.10 562.20 503.53 558.46 512.11 550.88C519.62 544.25 535.81 527.87 543.25 519.38C544.82 517.59 547.18 514.94 548.50 513.50C550.75 511.04 556.13 504.93 559.28 501.25C567.23 491.96 584.35 469.69 591.46 459.38C592.32 458.14 593.85 455.94 594.88 454.50C608.18 435.74 622.75 411.00 627.33 399.38C635.31 379.11 622.10 374.05 601.32 389.42C585.62 401.03 561.78 430.90 543.88 461.38C542.26 464.12 539.84 468.23 538.50 470.50C534.18 477.80 531.11 483.35 525.38 494.25C523.02 498.74 516.21 512.38 514.90 515.25C514.36 516.42 513.33 518.67 512.61 520.25C511.90 521.83 510.67 524.48 509.88 526.12C507.76 530.58 503.06 541.46 500.80 547.14C493.99 564.21 493.94 564.36 494.42 564.84C494.67 565.09 495.51 564.77 496.54 564.03Z"/>
      <rect x="867.02" y="626.02" width="29.17" height="29.17" fill="#E8090B"/>
    </svg>
  );
}

/** The compact "h." mark from the same kit — favicons, avatars and empty states. */
export function HelixMark({ className, monochrome = false }: LogoProps & { monochrome?: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn("w-auto", className)}
    >
      <path fill={monochrome ? "currentColor" : "#000000"} d="M2.5 2.5h1v3h-1zM4.5 4.5h2v1h-2zM2.5 5.5h2v1h-2zM6.5 5.5h1v4h-1zM2.5 6.5h1v3h-1z"/>
      <rect x="8.5" y="8.5" width="1" height="1" fill={monochrome ? "currentColor" : "#E8090B"} />
    </svg>
  );
}
