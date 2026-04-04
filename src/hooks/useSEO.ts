import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { siteConfig, type SeoMetadata } from "@/data/site";

const TITLE_SUFFIX = "AI Engineering";

/**
 * Helper to set or update a meta tag.
 */
function setMeta(name: string, content: string, attribute = "name") {
  let el = document.querySelector(`meta[${attribute}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function toAbsoluteUrl(value: string) {
  if (/^https?:\/\//.test(value)) {
    return value;
  }

  return `${siteConfig.baseUrl}${value.startsWith("/") ? value : `/${value}`}`;
}

export function useSEO({
  title,
  description,
  canonicalPath,
  ogImage,
  ogType = "website",
  robots = "index, follow",
}: SeoMetadata) {
  const location = useLocation();

  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteConfig.name} ${TITLE_SUFFIX}`
      : `${siteConfig.name} | ${TITLE_SUFFIX}`;
    const path = canonicalPath || location.pathname;
    const currentUrl = `${siteConfig.baseUrl}${path}`;
    const absoluteOgImage = toAbsoluteUrl(ogImage ?? siteConfig.defaultOgImage);

    // Basic meta
    document.title = fullTitle;
    setMeta("description", description);
    setMeta("robots", robots);

    // Canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    (canonicalLink as HTMLLinkElement).href = currentUrl;

    // Open Graph
    setMeta("og:title", fullTitle, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", currentUrl, "property");
    setMeta("og:type", ogType, "property");
    setMeta("og:site_name", siteConfig.name, "property");
    setMeta("og:image", absoluteOgImage, "property");
    setMeta("og:image:width", "1200", "property");
    setMeta("og:image:height", "630", "property");
    setMeta("og:locale", "en_US", "property");

    // Twitter Card
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", description);
    setMeta("twitter:image", absoluteOgImage);
  }, [title, description, canonicalPath, location.pathname, ogImage, ogType, robots]);
}
