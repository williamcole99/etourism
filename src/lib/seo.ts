import type { Metadata } from "next";
import { site } from "@/config/site";
import { HOME } from "@/content/home";

export const isPlaceholder = (v: unknown) => typeof v === "string" && v.trim().startsWith("[");
export const filled = (v: unknown): v is string => typeof v === "string" && v.length > 0 && !isPlaceholder(v);

export const phoneHref = (p: string) => (filled(p) ? "tel:" + p.replace(/[^\d+]/g, "") : "#");
export const waHref = (p: string) => "https://wa.me/" + p.replace(/\D/g, "");

export function addressLines() {
  const a = site.address;
  const line2 = [a.city, a.region, a.postalCode].filter(Boolean).join(", ");
  return [a.street, line2, a.country].filter(Boolean);
}

export const absUrl = (path = "/") => site.url.replace(/\/$/, "") + path;

/** Social share image (public/og-image.png, 1200×630). */
export const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: `${site.brand} — ${site.tagline}`, type: "image/png" };

/** Full per-page metadata (title, description, canonical, Open Graph, Twitter). */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  absoluteTitle = false,
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
  publishedTime?: string;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.brand}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: site.brand,
      locale: site.locale,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [OG_IMAGE.url] },
  };
}

/* ----------------------------------------------------------- JSON-LD */
export function organizationSchema() {
  const a = site.address;
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": absUrl("/#organization"),
    name: site.brand,
    url: absUrl("/"),
    logo: absUrl("/logo.png"),
    image: absUrl("/og-image.png"),
    description: HOME.description,
    email: site.email,
    openingHours: site.hoursSchema,
    areaServed: "Worldwide",
  };
  if (filled(site.legalName)) org.legalName = site.legalName;
  if (filled(site.phone)) org.telephone = site.phone;
  if (filled(site.registrationNumber)) org.identifier = site.registrationNumber;
  if (filled(site.taxNumber)) org.vatID = site.taxNumber;

  const addr: Record<string, string> = { "@type": "PostalAddress" };
  if (filled(a.street)) addr.streetAddress = a.street;
  if (filled(a.city)) addr.addressLocality = a.city;
  if (filled(a.region)) addr.addressRegion = a.region;
  if (filled(a.postalCode)) addr.postalCode = a.postalCode;
  if (filled(a.countryCode)) addr.addressCountry = a.countryCode;
  else if (filled(a.country)) addr.addressCountry = a.country;
  if (Object.keys(addr).length > 1) org.address = addr;

  const sameAs = Object.values(site.social).filter(Boolean);
  if (sameAs.length) org.sameAs = sameAs;
  return org;
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absUrl("/#website"),
    url: absUrl("/"),
    name: site.brand,
    publisher: { "@id": absUrl("/#organization") },
    inLanguage: "en",
  };
}

export function breadcrumbSchema(crumbs: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absUrl(path),
    })),
  };
}
