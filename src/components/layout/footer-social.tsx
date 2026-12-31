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

/** The X logo is a solid glyph, not a line drawing, so it stays filled. */
function XGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={iconClass}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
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
  { name: "X", icon: <XGlyph /> },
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
  {
    name: "LinkedIn",
    icon: (
      <OutlineIcon>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </OutlineIcon>
    ),
  },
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
