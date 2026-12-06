export const SITE_NAME = "baraqa.lab";

export const EMAIL = "baraqalab@gmail.com";
export const WHATSAPP_NUMBER = "+8801791307248";
export const WHATSAPP_URL = "https://wa.me/8801791307248";

/**
 * Cal.com booking link: the part of your Cal.com URL after "cal.com/",
 * e.g. "username/consultation" for https://cal.com/username/consultation.
 * Leave empty to show the "Booking calendar coming soon" panel on /book.
 */
export const CAL_LINK: string = "";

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
