import Link from "next/link";
import { site } from "@/config/site";
import { addressLines, filled, phoneHref, waHref } from "@/lib/seo";
import Icon from "./Icon";
import Logo from "./Logo";
import Socials from "./Socials";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo id="lm-footer" />
          <p className="footer-about">{site.tagline}. Holidays, bookings, tours and group travel, planned with care.</p>
          <Socials />
        </div>

        <div>
          <h2 className="footer-title">Pages</h2>
          <ul className="footer-links">
            <li><Link href="/about/">About Us</Link></li>
            <li><Link href="/services/">Services</Link></li>
            <li><Link href="/articles/">Articles</Link></li>
            <li><Link href="/contact/">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-title">Legal</h2>
          <ul className="footer-links">
            <li><Link href="/privacy-policy/">Privacy Policy</Link></li>
            <li><Link href="/terms-and-conditions/">Terms &amp; Conditions</Link></li>
            <li><Link href="/cookie-policy/">Cookie Policy</Link></li>
            <li><Link href="/cancellation-and-refund-policy/">Cancellation &amp; Refunds</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-title">Contact</h2>
          <ul className="footer-contact">
            <li><Icon name="pin" /><address>{addressLines().join(", ")}</address></li>
            <li><Icon name="phone" /><a href={phoneHref(site.phone)}>{site.phone}</a></li>
            {filled(site.whatsapp) && (
              <li><Icon name="whatsapp" /><a href={waHref(site.whatsapp)} target="_blank" rel="noopener">WhatsApp {site.whatsapp}</a></li>
            )}
            <li><Icon name="mail" /><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><Icon name="clock" /><span>{site.hours}</span></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} {site.legalName || site.brand}. All rights reserved.
          {site.legalName && site.legalName !== site.brand && <> {site.brand} is a trading name of {site.legalName}.</>}
          {site.registrationNumber && <> {site.registrationLabel}: {site.registrationNumber}.</>}
          {site.taxNumber && <> {site.taxLabel}: {site.taxNumber}.</>}
        </p>
      </div>
    </footer>
  );
}
