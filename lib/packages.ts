export type AddonId =
  | "seo"
  | "pixel"
  | "analytics"
  | "whatsapp"
  | "gbp"
  | "shop"
  | "email"
  | "ordering"
  | "support";

export type TierId = "essential" | "growth" | "complete" | "custom";

export const ADDONS: { id: AddonId; label: string }[] = [
  { id: "seo", label: "SEO setup" },
  { id: "pixel", label: "Meta Pixel and conversion tracking" },
  { id: "analytics", label: "Google Analytics" },
  { id: "whatsapp", label: "WhatsApp button" },
  { id: "gbp", label: "Google Business Profile" },
  { id: "shop", label: "Instagram/Facebook Shop" },
  { id: "email", label: "Email marketing setup" },
  { id: "ordering", label: "Online ordering, bookings or payments" },
  { id: "support", label: "Ongoing support" },
];

const GROWTH_INCLUDES: AddonId[] = [
  "seo",
  "pixel",
  "analytics",
  "whatsapp",
  "gbp",
];

export const TIERS: {
  id: TierId;
  name: string;
  blurb: string;
  includes: AddonId[];
}[] = [
  {
    id: "essential",
    name: "Essential",
    blurb: "A clean, fast website, on Shopify or coded, that looks great and works.",
    includes: [],
  },
  {
    id: "growth",
    name: "Growth",
    blurb:
      "Essential, plus SEO setup, Meta Pixel, Google Analytics, a WhatsApp button and Google Business Profile.",
    includes: GROWTH_INCLUDES,
  },
  {
    id: "complete",
    name: "Complete",
    blurb:
      "Growth, plus online ordering, bookings or payments, Instagram/Facebook Shop, email marketing setup and ongoing support.",
    includes: [...GROWTH_INCLUDES, "ordering", "shop", "email", "support"],
  },
  {
    id: "custom",
    name: "Custom",
    blurb: "A fully coded site or special integrations, scoped together.",
    includes: [],
  },
];

const addonLabel = (id: AddonId) => ADDONS.find((a) => a.id === id)!.label;

export function isTierId(v: string | null | undefined): v is TierId {
  return TIERS.some((t) => t.id === v);
}

export function parseAddons(raw: string | null | undefined): AddonId[] {
  if (!raw) return [];
  const known = new Set<string>(ADDONS.map((a) => a.id));
  // Ignore unknown ids and duplicates; a malformed query just yields fewer items.
  const ids = raw
    .slice(0, 300)
    .split(",")
    .map((x) => x.trim())
    .filter((x): x is AddonId => known.has(x));
  return Array.from(new Set(ids));
}

/** Query string carrying the selection to /book. Empty when nothing chosen. */
export function selectionQuery(tier: TierId | null, addons: AddonId[]) {
  const p = new URLSearchParams();
  if (tier) p.set("tier", tier);
  if (addons.length) p.set("addons", addons.join(","));
  const s = p.toString();
  return s ? `?${s}` : "";
}

/** Plain-language description, e.g. "Growth + Instagram/Facebook Shop". */
export function describeSelection(
  tierId: TierId | null,
  addons: AddonId[],
): string {
  const tier = TIERS.find((t) => t.id === tierId);
  const ticked = new Set(addons);
  const included = tier?.includes ?? [];
  const extras = ADDONS.filter(
    (a) => ticked.has(a.id) && !included.includes(a.id),
  ).map((a) => a.label);
  const dropped = included.filter((id) => !ticked.has(id)).map(addonLabel);

  if (!tier) return extras.join(", ");
  let out = tier.name;
  if (extras.length) out += ` + ${extras.join(", ")}`;
  if (dropped.length) out += ` (without ${dropped.join(", ")})`;
  return out;
}

export function selectionMessage(tier: TierId | null, addons: AddonId[]) {
  const d = describeSelection(tier, addons);
  return d ? `Interested in: ${d}` : "";
}
