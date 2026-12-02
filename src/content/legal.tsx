/**
 * Legal page content. These are sensible starting templates for a travel agency.
 * Have them reviewed by a qualified professional in your country before launch.
 */
import Link from "next/link";
import { site } from "@/config/site";
import { addressLines } from "@/lib/seo";
import type { LegalSection } from "@/components/LegalPage";

const B = site.brand;
const L = site.legalName || site.brand;
const E = site.email;
const addr = () => addressLines().join(", ");
const domain = site.url.replace(/^https?:\/\//, "");

const Who = () => (
  <p>
    {site.legalName && site.legalName !== B ? <>{B} is a trading name of {L}</> : B} (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
    &ldquo;our&rdquo;), based at {addr()}.
    {site.registrationNumber && <> {site.registrationLabel}: {site.registrationNumber}.</>}
  </p>
);
const Contact = () => (
  <p>
    Questions? Contact us at <a href={`mailto:${E}`}>{E}</a> or write to {L}, {addr()}.
  </p>
);

export const PRIVACY: LegalSection[] = [
  {
    heading: "Who we are",
    body: (
      <>
        <Who />
        <p>
          We are responsible for the personal information you share with us through {domain} and when you book or
          enquire about travel services.
        </p>
      </>
    ),
  },
  {
    heading: "Information we collect",
    body: (
      <ul>
        <li><strong>Details you give us:</strong> name, email address, phone number, travel preferences, dates, destinations and any other information in your enquiry.</li>
        <li><strong>Booking information:</strong> traveller names, dates of birth, passport details, special requirements and payment information needed to make bookings on your behalf.</li>
        <li><strong>Technical information:</strong> IP address, browser type, device information and pages visited, collected through cookies and similar technologies (see our <Link href="/cookie-policy/">Cookie Policy</Link>).</li>
      </ul>
    ),
  },
  {
    heading: "How we use your information",
    body: (
      <ul>
        <li>To respond to enquiries and prepare quotes and itineraries.</li>
        <li>To make and manage bookings with airlines, hotels and other travel suppliers.</li>
        <li>To send booking confirmations, travel documents and service messages.</li>
        <li>To improve our website and services.</li>
        <li>To send marketing communications, only where you have agreed. You can unsubscribe at any time.</li>
        <li>To comply with legal, regulatory and accounting obligations.</li>
      </ul>
    ),
  },
  {
    heading: "Legal basis",
    body: (
      <p>
        We process your information to take steps at your request before entering a contract and to perform that
        contract, to meet legal obligations, for our legitimate interests in running and improving our business, and,
        where required, with your consent.
      </p>
    ),
  },
  {
    heading: "Sharing your information",
    body: (
      <p>
        We share information only as needed to provide our services: with travel suppliers (airlines, hotels, transport
        and tour providers), payment processors, IT and hosting providers, and authorities where required by law. Some
        suppliers may be located outside your country. Where this happens we take steps to make sure your information
        is protected. We never sell your personal information.
      </p>
    ),
  },
  {
    heading: "Data retention",
    body: (
      <p>
        We keep enquiry information for up to 24 months and booking records for as long as required by tax and
        accounting laws. After that we securely delete or anonymise it.
      </p>
    ),
  },
  {
    heading: "Your rights",
    body: (
      <p>
        Depending on where you live, you may have the right to access, correct, delete or restrict the use of your
        personal information, to object to processing, to data portability, and to withdraw consent at any time. To
        exercise these rights, email us at <a href={`mailto:${E}`}>{E}</a>. You also have the right to complain to the
        Information Commissioner&apos;s Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noopener">ico.org.uk</a>.
      </p>
    ),
  },
  {
    heading: "Security",
    body: (
      <p>
        We use appropriate technical and organisational measures to protect your information, including encrypted
        (HTTPS) connections and restricted access to personal data.
      </p>
    ),
  },
  {
    heading: "Children",
    body: (
      <p>
        Our website is not directed at children under 16. We only process children&apos;s information as part of a
        booking made by a parent or guardian.
      </p>
    ),
  },
  {
    heading: "Changes and contact",
    body: (
      <>
        <p>We may update this policy from time to time. The latest version will always be on this page.</p>
        <Contact />
      </>
    ),
  },
];

export const TERMS: LegalSection[] = [
  {
    heading: "About these terms",
    body: (
      <>
        <Who />
        <p>
          These terms apply to your use of our website and to travel arrangements you book through us. Please read
          them carefully before making a booking.
        </p>
      </>
    ),
  },
  {
    heading: "Our role",
    body: (
      <p>
        Unless we tell you otherwise in writing, we act as a booking agent for third-party travel suppliers such as
        airlines, hotels, transport and tour operators. Your contract for each travel service is with the supplier, and
        their own terms and conditions also apply. We will make these available on request.
      </p>
    ),
  },
  {
    heading: "Quotes and bookings",
    body: (
      <p>
        Quotes are valid for the period stated and are subject to availability until confirmed. A booking is confirmed
        only when we have received the required payment and issued a written confirmation. Please check all names,
        dates and details on your confirmation and tell us about any errors immediately.
      </p>
    ),
  },
  {
    heading: "Prices and payment",
    body: (
      <p>
        Prices are shown in the currency stated on your quote and include the items listed. The deposit and balance due
        dates will be set out on your quote and confirmation. Some suppliers require full payment at the time of
        booking. If payment is not received on time, we may cancel the booking and apply the cancellation charges
        described in our <Link href="/cancellation-and-refund-policy/">Cancellation &amp; Refund Policy</Link>.
      </p>
    ),
  },
  {
    heading: "Changes and cancellations",
    body: (
      <p>
        Changes and cancellations are subject to supplier conditions and may incur fees. Please see our{" "}
        <Link href="/cancellation-and-refund-policy/">Cancellation &amp; Refund Policy</Link> for details.
      </p>
    ),
  },
  {
    heading: "Passports, visas and health",
    body: (
      <p>
        You are responsible for holding a valid passport, any required visas and entry documents, and meeting health
        and vaccination requirements for your destination. We can provide general guidance, but you should confirm
        requirements with the relevant embassy or authority.
      </p>
    ),
  },
  {
    heading: "Travel insurance",
    body: (
      <p>
        We strongly recommend that you take out adequate travel insurance covering cancellation, medical expenses and
        personal belongings from the time of booking.
      </p>
    ),
  },
  {
    heading: "Liability",
    body: (
      <p>
        We will exercise reasonable skill and care in arranging your travel. We are not responsible for the acts,
        omissions or failures of independent suppliers, or for events beyond our reasonable control. Nothing in these
        terms limits liability that cannot be limited by law.
      </p>
    ),
  },
  {
    heading: "Website use",
    body: (
      <p>
        Content on this website is for general information and may change without notice. All content, including
        text, graphics and logos, belongs to us or our licensors and may not be reproduced without permission.
      </p>
    ),
  },
  {
    heading: "Complaints",
    body: (
      <>
        <p>
          If you are unhappy with any part of our service, please tell us as soon as possible, and within 28 days of
          returning from your trip, so we can try to resolve it.
        </p>
        <Contact />
      </>
    ),
  },
  {
    heading: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of {site.governingLaw}, and the courts of {site.governingLaw} have
        jurisdiction over any disputes.
      </p>
    ),
  },
];

export const COOKIES: LegalSection[] = [
  {
    heading: "What are cookies?",
    body: (
      <p>
        Cookies are small text files stored on your device when you visit a website. They help websites work properly
        and provide information to site owners.
      </p>
    ),
  },
  {
    heading: "How we use cookies",
    body: (
      <ul>
        <li><strong>Essential cookies:</strong> needed for the website to function, such as remembering your cookie preferences. These cannot be switched off.</li>
        <li><strong>Analytics cookies:</strong> help us understand how visitors use the site so we can improve it. Only set with your consent.</li>
        <li><strong>Marketing cookies:</strong> such as the Meta (Facebook) Pixel, used to measure the effectiveness of our advertising and show relevant ads. Only set with your consent.</li>
      </ul>
    ),
  },
  {
    heading: "Managing your preferences",
    body: (
      <p>
        When you first visit our website, you can accept or decline non-essential cookies. To change your choice,
        clear this site&apos;s cookies and local storage in your browser and revisit the site. You can also block
        cookies in your browser settings, although some features may not work properly.
      </p>
    ),
  },
  {
    heading: "Third-party cookies",
    body: (
      <p>
        Some cookies are set by third parties, such as Meta Platforms and Google, who process information according to
        their own privacy policies.
      </p>
    ),
  },
  { heading: "Contact", body: <Contact /> },
];

export const REFUNDS: LegalSection[] = [
  {
    heading: "Overview",
    body: (
      <p>
        Because we book services from many different travel suppliers, cancellation and refund terms depend on the
        specific services in your booking. The applicable terms will be shown on your quote and confirmation{" "}
        <strong>before you pay</strong>.
      </p>
    ),
  },
  {
    heading: "Cancellations by you",
    body: (
      <p>
        To cancel, notify us in writing by email. Cancellation takes effect on the date we receive your notice.
        Cancellation charges are made up of the charges applied by each supplier (for example, non-refundable airfares
        or hotel rates) plus any service fee stated on your confirmation.
      </p>
    ),
  },
  {
    heading: "Changes by you",
    body: (
      <p>
        We will do our best to make changes you request, but this depends on availability and supplier rules. Changes
        may incur supplier charges and an amendment fee, which we will confirm before making the change.
      </p>
    ),
  },
  {
    heading: "Changes or cancellations by suppliers",
    body: (
      <p>
        If a supplier makes a significant change to, or cancels, a booked service, we will tell you as soon as possible
        and help you choose an alternative or obtain a refund from that supplier, in line with their terms and
        applicable law.
      </p>
    ),
  },
  {
    heading: "Refunds",
    body: (
      <p>
        Approved refunds are made to the original payment method. We process refunds within 14 days of receiving the
        funds from the relevant supplier. Supplier processing times vary. Some services, including many discounted
        airfares, are non-refundable.
      </p>
    ),
  },
  {
    heading: "No-shows and unused services",
    body: <p>No refund is normally available for missed services or for parts of a trip you choose not to use.</p>,
  },
  { heading: "Contact", body: <Contact /> },
];
