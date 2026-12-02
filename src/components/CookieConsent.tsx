"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/config/site";

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
declare global {
  interface Window { fbq?: Fbq; _fbq?: Fbq }
}

const KEY = "etourism-consent";

function loadPixel(id: string) {
  if (window.fbq) return;
  const n = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue!.push(args);
  } as Fbq;
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  window.fbq = window._fbq = n;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  window.fbq("init", id);
  window.fbq("track", "PageView");
}

/**
 * Cookie banner + Meta Pixel. Only active when `metaPixelId` is set in site.ts —
 * without tracking there is nothing to consent to, so no banner is shown.
 */
export default function CookieConsent() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!site.metaPixelId) return;
    const choice = localStorage.getItem(KEY);
    if (!choice) setShow(true);
    if (choice === "granted") loadPixel(site.metaPixelId);
  }, []);

  useEffect(() => {
    if (window.fbq && localStorage.getItem(KEY) === "granted") window.fbq("track", "PageView");
  }, [pathname]);

  if (!show) return null;

  const decide = (choice: "granted" | "denied") => {
    localStorage.setItem(KEY, choice);
    setShow(false);
    if (choice === "granted") loadPixel(site.metaPixelId);
  };

  return (
    <div className="cookie-banner" role="dialog" aria-label="Cookie consent">
      <p>
        We use cookies to measure and improve our advertising. See our <Link href="/cookie-policy/">Cookie Policy</Link>.
      </p>
      <div className="cookie-actions">
        <button type="button" className="btn btn-outline btn-sm" onClick={() => decide("denied")}>Decline</button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => decide("granted")}>Accept</button>
      </div>
    </div>
  );
}
