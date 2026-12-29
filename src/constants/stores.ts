/**
 * PLACEHOLDER shops and service centres. Replace every entry with the real
 * details before launch (or tell me the real list and I will fill it in).
 */
export type StoreKind = "shop" | "service";

export type StoreEntry = {
  name: string;
  kind: StoreKind;
  city: string;
  address: string;
  phone: string;
  hours: string;
};

// Demo addresses removed. Add real Helix outlets here when confirmed.
export const STORES: StoreEntry[] = [];
