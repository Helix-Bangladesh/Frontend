import type { HomePromiseBar } from "@/types/home-promise-bar";

const FETCH_TIMEOUT_MS = 3000;

/**
 * Reads the admin-managed strip during the server render so the first HTML
 * already contains the real artwork. Best-effort: no API configured, a timeout
 * or a malformed response simply means "no strip" and the client may retry.
 */
export async function getInitialHomePromiseBar(): Promise<HomePromiseBar | null> {
  const base = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

  if (!base) return null;

  try {
    const response = await fetch(`${base}/home-promise-bar`, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: "no-store",
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      promiseBar?: Partial<HomePromiseBar> | null;
    };
    const bar = payload.promiseBar;

    if (
      !bar ||
      typeof bar.enabled !== "boolean" ||
      typeof bar.imageUrl !== "string"
    ) {
      return null;
    }

    return {
      enabled: bar.enabled,
      imageUrl: bar.imageUrl,
      mobileImageUrl: typeof bar.mobileImageUrl === "string" ? bar.mobileImageUrl : undefined,
      altText: typeof bar.altText === "string" ? bar.altText : undefined,
    };
  } catch {
    return null;
  }
}
