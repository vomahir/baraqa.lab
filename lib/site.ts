export const SITE_NAME = "baraqa.lab";

export const SITE_DESCRIPTION =
  "baraqa.lab is a two-person web design and development studio in Bangladesh, building websites for businesses and organisations in the UAE, UK and USA.";

/*
 * SHARE IMAGE: drop your own 1200x630 images at
 *   app/opengraph-image.png   (Open Graph: Facebook, WhatsApp, LinkedIn…)
 *   app/twitter-image.png     (Twitter/X card)
 * .jpg, .jpeg and .gif also work. No code changes needed; until the files exist
 * no share image is emitted. See lib/metadata.ts.
 */
export const TAGLINE = "Websites for businesses of every kind.";

/**
 * Public site URL, used for canonical links, Open Graph, sitemap and JSON-LD.
 * Set NEXT_PUBLIC_SITE_URL once the real domain is live. Until then it falls
 * back to Vercel's production URL, then to a placeholder .vercel.app address
 * that should be replaced with the real project URL.
 */
export const SITE_URL: string = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://baraqa-lab.vercel.app")
).replace(/\/$/, "");

export const EMAIL = "baraqalab@gmail.com";
export const WHATSAPP_NUMBER = "+8801791307248";
export const WHATSAPP_URL = "https://wa.me/8801791307248";

/**
 * Cal.com booking link: the part of your Cal.com URL after "cal.com/",
 * e.g. "username/consultation" for https://cal.com/username/consultation.
 * Leave empty to show the "Booking calendar coming soon" panel on /book.
 */
export const CAL_LINK: string = "baraqa-lab/consultation";

export const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
] as const;

export function whatsappLink(message?: string) {
  return message
    ? `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
    : WHATSAPP_URL;
}

export function mailLink(subject: string, body?: string) {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${EMAIL}?${params.toString().replace(/\+/g, "%20")}`;
}
