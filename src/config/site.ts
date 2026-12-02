/**
 * BUSINESS DETAILS — used on every page, in the footer, legal pages and SEO data.
 *
 * Anything in [SQUARE BRACKETS] is a placeholder. Replace it with your real
 * details, then run `npm run check` to confirm nothing is missing.
 *
 * For Meta Business Verification these must match your registration documents
 * EXACTLY (same spelling, same address format, same phone number).
 */
export const site = {
  url: "https://etourism.com",
  brand: "eTourism",
  tagline: "Travel, thoughtfully planned",

  // Legal entity — optional. Leave empty to hide. If you register a company later,
  // add its exact registered name and number here and they appear on the site.
  legalName: "",
  registrationLabel: "Company Registration No.",
  registrationNumber: "",
  taxLabel: "VAT / Tax No.",
  taxNumber: "", // optional

  // Contact
  email: "info@etourism.com",
  phone: "077 4522 0492",
  whatsapp: "", // optional, e.g. "+44 7000 000000"

  address: {
    street: "104 Roman Rd",
    city: "Leeds",
    region: "",
    postalCode: "LS1 2DX",
    country: "United Kingdom",
    countryCode: "GB",
  },

  hours: "Monday – Sunday, 9:00 am – 6:00 pm",
  hoursSchema: ["Mo-Su 09:00-18:00"],

  // Social profiles — leave empty to hide. Add your Facebook Page once created.
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    tiktok: "",
    x: "",
  },

  // Meta / Google
  facebookDomainVerification: "", // from Meta Business Settings → Brand Safety → Domains
  googleSiteVerification: "", // optional, from Google Search Console
  metaPixelId: "", // optional — loads only after cookie consent

  // Contact form — paste a Formspree / Web3Forms / Getform endpoint URL.
  // If empty, the form opens the visitor's email app addressed to `email` instead.
  formEndpoint: "",

  locale: "en_GB",
  governingLaw: "England and Wales", // used in Terms & Conditions
};

export type Site = typeof site;
