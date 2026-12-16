export type TimberProductName = 'Wood Pallets' | 'Wood Pellets' | 'Wood Shavings';

export interface TimberLine {
  id: string;
  title: TimberProductName;
  category: string;
  description: string;
  desktopSpecs: string;
  mobileSpecs: string;
  ctaLabel: string;
  image: string;
  width: number;
  height: number;
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  image: string;
  width: number;
  height: number;
}

export interface NavItem {
  label: string;
  href?: string;
  openQuote?: boolean;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a root-relative public asset path with the configured Astro base URL. */
export function asset(path: string): string {
  return `${BASE}/${path.replace(/^\//, '')}`;
}

export const QUOTE_EVENT = 'kan:open-quote';

export function openQuoteModal(product?: TimberProductName) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<{ product?: TimberProductName }>(QUOTE_EVENT, {
      detail: { product },
    })
  );
}

export const SITE = {
  legalName: 'CV. Karya Agri Nusantara',
  shortName: 'Karya Agri Nusantara',
  email: 'karyaagrinusantara@gmail.com',
  mailtoUrl: 'mailto:karyaagrinusantara@gmail.com',
  phoneDisplay: '+62 823 2021 1516',
  whatsappNumber: '6282320211516',
  whatsappUrl: 'https://wa.me/6282320211516',
  location: 'Malang, East Java, Indonesia',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Malang,+East+Java,+Indonesia&t=&z=13&ie=UTF8&iwloc=&output=embed',
  copyright: '© 2026 Karya Agri Nusantara. All Rights Reserved.',
} as const;

export const COPY = {
  hero: {
    headlineLine1: 'We organise export, precision timber,',
    headlineLine2: 'milled for global transit',
    subline: "Connecting Indonesia's Wood Resources to the World.",
    cta: 'All Our Product',
  },
  monograph: {
    eyebrow: 'CV. KARYA AGRI NUSANTARA',
    storyLink: 'Read our mill story',
    meta: '03 EXPORT TIMBER LINES | INDONESIA',
    heading:
      'One controlled Indonesian mill yard, engineered for consistent global timber supply.',
    paragraphs: [
      "CV. Karya Agri Nusantara is an Indonesian wood company specializing in Wood Shavings, Wood Pellets, and Wood Pallets. We aim to connect Indonesia's wood resources with domestic and international markets through reliable sourcing and professional partnerships.",
      "We focus on providing wood-based products for industrial and commercial applications. With a commitment to long-term business relationships, we deliver reliable sourcing, consistent communication, and solutions tailored to each customer's requirements.",
    ],
  },
  contact: {
    heading: 'We are ready to plan your next shipment.',
    mobileHeadingLine1: 'We are ready to plan',
    mobileHeadingLine2: 'your next shipment.',
    body: "Open to discussing product specifications, quantities, and supply requirements for domestic and international markets. Bringing Indonesia's wood resources to the world.",
    cta: 'Request a Quote',
  },
  footer: {
    description: `Bringing Indonesia's wood resources to the world through reliable sourcing and professional partnerships. ${SITE.location}.`,
    legalLinks: 'Terms & Condition · Privacy Policy',
  },
} as const;

export const FOOTER_NAV = {
  desktopSitemap: [
    { label: 'About', href: '#mill-story' },
    { label: 'Mill Craft', href: '#mill-story' },
    { label: 'Process', href: '#process' },
    { label: 'Timber Lines', href: '#timber-lines' },
  ] satisfies NavItem[],
  desktopProducts: [
    { label: 'Wood Shavings', href: '#timber-lines' },
    { label: 'Wood Pallets', href: '#timber-lines' },
    { label: 'Wood Pellets', href: '#timber-lines' },
  ] satisfies NavItem[],
  mobileSitemap: [
    { label: 'Home', href: '#home' },
    { label: 'Products', href: '#timber-lines' },
    { label: 'Why KAN', href: '#process' },
    { label: 'Contact', openQuote: true },
  ] satisfies NavItem[],
  mobileProducts: [
    { label: 'Wood Pallets', href: '#timber-lines' },
    { label: 'Wood Pellets', href: '#timber-lines' },
    { label: 'Wood Shavings', href: '#timber-lines' },
  ] satisfies NavItem[],
};

export const TIMBER_LINES: TimberLine[] = [
  {
    id: '01',
    title: 'Wood Pallets',
    category: 'EXPORT & INDUSTRIAL',
    description:
      'Wooden platforms designed for handling, storing, and transporting goods. Suitable for warehousing, logistics, and industrial supply chains.',
    desktopSpecs: 'EXPORT GRADE  |  KILN-DRIED  |  CUSTOM LOAD',
    mobileSpecs: 'WAREHOUSING  /  LOGISTICS  /  CUSTOM SPECS',
    ctaLabel: 'Explore Wood Pallets',
    image: asset('/images/blade-pallets.webp'),
    width: 1440,
    height: 1920,
  },
  {
    id: '02',
    title: 'Wood Pellets',
    category: 'BIOMASS FUEL',
    description:
      'Compressed biomass fuel made from processed wood materials. Commonly used for heating systems, industrial boilers, and biomass energy applications.',
    desktopSpecs: 'HIGH CALORIFIC  |  LOW ASH  |  BULK FCL',
    mobileSpecs: 'BIOMASS FUEL  /  INDUSTRIAL BOILERS  /  BULK FCL',
    ctaLabel: 'Explore Wood Pellets',
    image: asset('/images/blade-pellets.webp'),
    width: 1440,
    height: 810,
  },
  {
    id: '03',
    title: 'Wood Shavings',
    category: '100% MAHOGANY WOOD',
    description:
      'Produced from 100% Mahogany wood-processing activities, available in Fine and Medium grades for animal bedding and industrial uses depending on customer specifications.',
    desktopSpecs: '100% MAHOGANY  /  FINE & MEDIUM GRADE  /  CUSTOM SPECS',
    mobileSpecs: '100% MAHOGANY  /  FINE & MEDIUM GRADE  /  CUSTOM SPECS',
    ctaLabel: 'Explore Wood Shavings',
    image: asset('/images/blade-shavings.webp'),
    width: 1440,
    height: 1920,
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '1',
    title: 'Indonesia-Based Sourcing',
    description:
      'Access to wood-based products sourced directly from Indonesia, connecting local forestry resources with domestic and international markets.',
    image: asset('/images/stage-1.webp'),
    width: 1200,
    height: 675,
  },
  {
    step: '2',
    title: 'Product Variety',
    description:
      'Offering wood shavings, wood pellets, and wood pallets tailored for warehousing, biomass energy, animal bedding, and industrial needs.',
    image: asset('/images/stage-2.webp'),
    width: 1200,
    height: 1600,
  },
  {
    step: '3',
    title: 'Flexible Business Cooperation',
    description:
      'Open to discussing product specifications, Fine or Medium grades, order quantities, and supply requirements to fit your operations.',
    image: asset('/images/stage-3.webp'),
    width: 1200,
    height: 675,
  },
  {
    step: '4',
    title: 'Long-Term Partnership',
    description:
      'Focused on building reliable, transparent, and mutually beneficial long-term business relationships with consistent communication.',
    image: asset('/images/stage-4.webp'),
    width: 1200,
    height: 1600,
  },
];
