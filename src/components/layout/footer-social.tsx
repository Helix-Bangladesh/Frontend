import { NavigationItem } from "@/components/layout/navigation-item";
import { SITE_NAME } from "@/constants/site";
import { SOCIAL_LINKS } from "@/constants/social-links";

const iconClass = "h-[19px] w-[19px]";

/** Lightly frosted circles — the subtle social row inside the footer's glass brand strip. */
const ringClass =
  "flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.045] text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white";

function OutlineIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={iconClass}
    >
      {children}
    </svg>
  );
}

/** The TikTok mark is a solid glyph, not a line drawing, so it stays filled. */
function TikTokGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={iconClass}>
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

const NETWORKS = [
  {
    name: "Facebook",
    icon: (
      <OutlineIcon>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </OutlineIcon>
    ),
  },
  {
    name: "Instagram",
    icon: (
      <OutlineIcon>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </OutlineIcon>
    ),
  },
  { name: "TikTok", icon: <TikTokGlyph /> },
  {
    name: "YouTube",
    icon: (
      <OutlineIcon>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </OutlineIcon>
    ),
  },
];

/** A network links out once it is added to SOCIAL_LINKS; until then it says "coming soon". */
export function FooterSocial() {
  return (
    <ul className="flex flex-wrap items-center gap-2.5">
      {NETWORKS.map(({ name, icon }) => {
        const link = SOCIAL_LINKS.find((entry) => entry.name === name);
        return (
          <li key={name}>
            {link ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${SITE_NAME} on ${name}`}
                className={ringClass}
              >
                {icon}
              </a>
            ) : (
              <NavigationItem label={name} comingSoon className={ringClass}>
                {icon}
                <span className="sr-only">{name}</span>
              </NavigationItem>
            )}
          </li>
        );
      })}
    </ul>
  );
}
