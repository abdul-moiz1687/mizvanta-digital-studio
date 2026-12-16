/**
 * Single source of truth for the production origin used in SEO output
 * (canonical URLs, Open Graph, Twitter, JSON-LD and the sitemap).
 */
export const SITE_URL = "https://mizvanta-tech.vercel.app";

/** Resolve a site-relative path against the production origin. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_URL).href;
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
