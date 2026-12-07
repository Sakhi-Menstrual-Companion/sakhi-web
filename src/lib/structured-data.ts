import { appStoreLive, appStoreUrl, playStoreLive, playStoreUrl } from "@/lib/stores";
const siteUrl = "https://www.teamsakhi.com";

/**
 * Schema.org JSON-LD, site-wide and per-page. Every field here is something
 * verifiable from the live site or the App Store listing, nothing invented
 * for the sake of a richer snippet. In particular: no aggregateRating or
 * review block on the SoftwareApplication entry, because no verified App
 * Store rating figure exists yet (checked against 01-HQ, it's an unfilled
 * "[FILL]" placeholder as of this writing). Add it the day a real number
 * does, not before, Google penalises fabricated review markup and a wrong
 * one is worse than none.
 */

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Sakhi",
  url: siteUrl,
  logo: `${siteUrl}/icon.png`,
  description:
    "Sakhi is a free period tracker and health companion app built for Indian women, covering cycle tracking, symptom logging, AI-powered insights and 16 researched health conditions.",
  email: "contact@teamsakhi.com",
  areaServed: {
    "@type": "Country",
    name: "India",
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Sakhi",
  url: siteUrl,
  inLanguage: "en-IN",
};

export const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Sakhi",
  // Both platforms since 2026-11-16, read off the store flags rather than
  // typed in, so this string cannot drift from what the buttons actually do.
  operatingSystem: [
    ...(appStoreLive ? ["iOS", "watchOS"] : []),
    ...(playStoreLive ? ["Android"] : []),
  ].join(", "),
  applicationCategory: "HealthApplication",
  description:
    "A free period tracker and health companion for Indian women. Cycle tracking, symptom and mood logging, Sakhi AI, a doctor-ready health report, and Be Her Sakhi consent-based sharing with one trusted person. On iPhone, Apple Watch and Android.",
  softwareVersion: "2.0.3",
  url: `${siteUrl}/product`,
  // Only once a listing is public. downloadUrl was unconditional once and pointed at a
  // store page that did not exist, which is a broken link in the markup search engines
  // read. Google takes a single downloadUrl, so iOS wins where both are live and the
  // Play listing is carried as a sameAs instead.
  ...(appStoreLive ? { downloadUrl: appStoreUrl } : playStoreLive ? { downloadUrl: playStoreUrl } : {}),
  ...(appStoreLive && playStoreLive ? { sameAs: [appStoreUrl, playStoreUrl] } : {}),
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
};

/**
 * One ItemList entry per condition group shown on /health, matching exactly
 * what's rendered on the page (same names, same order the visible copy
 * uses). This describes the page's own content, it is not a medical claim
 * about the conditions themselves, so it doesn't need the citation-per-stat
 * treatment the prose on that page already carries.
 */
export function healthLibraryJsonLd(conditionNames: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Sakhi Health Library",
    description: "16 health conditions Sakhi helps women understand, covered on the Sakhi Health Library page.",
    url: `${siteUrl}/health`,
    numberOfItems: conditionNames.length,
    itemListElement: conditionNames.map((name, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}
