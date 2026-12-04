// Single source for brand, legal, contact data and feature flags.
// Open values are written in double braces; `pnpm placeholders` lists them.

export const siteConfig = {
  // Registered by the owner and added to the Vercel project on 2026-10-29.
  brandName: "Buildsieve",
  domain: "buildsieve.com",
  url: "https://buildsieve.com",
  tagline: "Independent research on AI website and app builders",
  scoreName: "Buildsieve Research Score",
  scoreMethodVersion: "R1.0",

  // Site ownership checks from affiliate networks. Public values, not secrets.
  verification: {
    impact: "7d911e6b-8940-49ec-98f5-4624c4678053",
  },

  owner: {
    name: "{{OWNER_NAME}}",
    country: "{{OWNER_COUNTRY}}",
    businessForm: "{{OWNER_BUSINESS_FORM}}",
    postalAddress: "{{POSTAL_ADDRESS}}",
    responsiblePerson: "{{RESPONSIBLE_PERSON}}",
  },
  email: {
    contact: "{{CONTACT_EMAIL}}",
    editorial: "{{EDITORIAL_EMAIL}}",
    partner: "{{PARTNER_EMAIL}}",
  },
  providers: {
    registrar: "{{REGISTRAR}}",
    mail: "{{MAIL_PROVIDER}}",
    database: "{{DATABASE_PROVIDER}}",
    affiliateNetworks: "Impact, Awin",
    adNetwork: "{{AD_NETWORK}}",
    maxAdsPerPage: "{{MAX_ADS_PER_PAGE}}",
  },

  flags: {
    // Forms stay hidden until a mail provider is configured and named in the privacy policy.
    newsletter: false,
    contactForm: false,
    // On since 2026-10-29: Base44 through Impact; pdfFiller through Awin since 2026-12-04.
    // Tools without an active link still go to the vendor untracked.
    affiliateLinks: true,
    ads: false,
    userReviews: false,
    // Vercel Web Analytics, cookieless. Enable it in the Vercel project's Analytics tab too.
    analytics: true,
    // Off until launch content is published (launch checklist item).
    indexing: false,
  },
} as const;

export type SiteConfig = typeof siteConfig;

export function isPlaceholder(value: string): boolean {
  return /^\{\{[A-Z_]+\}\}$/.test(value);
}
