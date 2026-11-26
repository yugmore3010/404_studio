import { useEffect } from "react";
import { AGENCY_NAME, SITE_CONTENT } from "@/data/content";

interface PageMetaOptions {
  title: string;
  description: string;
  path?: string;
}

function upsertMetaTag(
  attribute: "name" | "property",
  key: string,
  content: string,
) {
  let meta = document.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

/**
 * Updates document title, meta description, Open Graph tags, and canonical URL per route.
 */
export function usePageMeta({ title, description, path = "/" }: PageMetaOptions) {
  useEffect(() => {
    const fullTitle = title.includes(AGENCY_NAME)
      ? title
      : `${title} — ${AGENCY_NAME}`;
    const origin =
      typeof window !== "undefined" ? window.location.origin : "";
    const canonicalUrl = origin ? `${origin}${path}` : path;

    document.title = fullTitle;
    upsertMetaTag("name", "description", description);
    upsertMetaTag("property", "og:title", fullTitle);
    upsertMetaTag("property", "og:description", description);
    upsertMetaTag("property", "og:site_name", AGENCY_NAME);
    upsertMetaTag("property", "og:type", "website");
    upsertMetaTag("property", "og:url", canonicalUrl);
    upsertMetaTag("name", "twitter:title", fullTitle);
    upsertMetaTag("name", "twitter:description", description);
    upsertCanonical(canonicalUrl);
  }, [description, path, title]);
}

export const DEFAULT_META_DESCRIPTION = SITE_CONTENT.brand.description;
