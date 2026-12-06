import { ogImage } from "@/lib/brand-image";
import { TAGLINE } from "@/lib/site";

export const alt = "baraqa.lab: web design and development studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage(size, TAGLINE);
}
