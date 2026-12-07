import fs from "node:fs";
import nodePath from "node:path";
import type { Metadata } from "next";
import { SITE_NAME } from "./site";

const IMAGE_EXTS = ["png", "jpg", "jpeg", "gif"];

/**
 * Finds app/<name>.(png|jpg|jpeg|gif), the file-convention share images.
 * Next serves them at /<name>.<ext>. Returns undefined when absent, so the
 * build passes without them and no broken image URL is ever emitted.
 * (Pages that set their own openGraph/twitter would otherwise drop the
 * file-convention image, so it is added here explicitly.)
 */
function shareImage(name: "opengraph-image" | "twitter-image") {
  const ext = IMAGE_EXTS.find((e) =>
    fs.existsSync(nodePath.join(process.cwd(), "app", `${name}.${e}`)),
  );
  return ext ? `/${name}.${ext}` : undefined;
}

/** Per-page metadata: title, description, canonical, Open Graph and Twitter. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const full = `${title} · ${SITE_NAME}`;
  const og = shareImage("opengraph-image");
  const tw = shareImage("twitter-image");
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: full,
      description,
      url: path,
      locale: "en_GB",
      ...(og ? { images: [{ url: og, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      ...(tw ? { images: [tw] } : {}),
    },
  };
}
