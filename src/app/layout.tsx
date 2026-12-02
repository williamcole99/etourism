import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { HOME } from "@/content/home";
import { OG_IMAGE, filled } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";

const display = Fraunces({ subsets: ["latin"], axes: ["opsz"], variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const defaultTitle = `${site.brand} | ${HOME.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: `%s | ${site.brand}` },
  description: HOME.description,
  applicationName: site.brand,
  authors: [{ name: site.brand, url: site.url }],
  creator: site.brand,
  publisher: filled(site.legalName) ? site.legalName : site.brand,
  keywords: [
    "travel agency",
    "tailor-made holidays",
    "flight and hotel booking",
    "tours and excursions",
    "honeymoon packages",
    "corporate travel",
    "airport transfers",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    siteName: site.brand,
    locale: site.locale,
    url: "/",
    title: defaultTitle,
    description: HOME.description,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: HOME.description, images: [OG_IMAGE.url] },
  verification: {
    ...(site.googleSiteVerification ? { google: site.googleSiteVerification } : {}),
    ...(site.facebookDomainVerification
      ? { other: { "facebook-domain-verification": site.facebookDomainVerification } }
      : {}),
  },
  formatDetection: { telephone: false, address: false, email: false },
  category: "travel",
};

export const viewport: Viewport = {
  themeColor: "#0A2E36",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
