/**
 * "Notify me" requests for sold-out products, kept in this browser.
 *
 * There is no mail backend yet, so the request is remembered locally: the same
 * product cannot be requested twice from one browser, and the toast can say so.
 */
const STORAGE_KEY = "g:restock-notify";

function read(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

/** Records the request; `true` when this browser had not asked for the product before. */
export function requestRestockNotify(productId: string): boolean {
  const current = read();
  if (current.includes(productId)) return false;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...current, productId]));
  } catch {
    // Private mode or a full quota: the confirmation toast still shows.
  }
  return true;
}
