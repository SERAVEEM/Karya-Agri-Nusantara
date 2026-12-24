export type TimberProductName = 'Wood Pallets' | 'Wood Pellets' | 'Wood Shavings';
export type ProductCategoryKey = 'all' | 'industrial' | 'biomass' | 'bedding';
export type PageId = 'home' | 'products' | 'about';

export interface ProductSpec {
  label: string;
  value: string;
}

export type TimberProductSlug = 'wood-pallets' | 'wood-pellets' | 'wood-shavings';

export interface TimberLine {
  id: string;
  slug: TimberProductSlug;
  title: TimberProductName;
  filterKey: Exclude<ProductCategoryKey, 'all'>;
  category: string;
  catalogCategory: string;
  description: string;
  overview: string;
  desktopSpecs: string;
  mobileSpecs: string;
  specs: ProductSpec[];
  metrics: string[];
  applicationsLeft: string[];
  applicationsRight: string[];
  exportSpecs: ProductSpec[];
  ctaLabel: string;
  image: string;
  gallery: string[];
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

export interface CatalogFilter {
  key: ProductCategoryKey;
  desktopLabel: string;
  mobileLabel: string;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a root-relative public asset or route path with the configured Astro base URL. */
export function asset(path: string): string {
  const clean = path.replace(/^\//, '');
  return clean ? `${BASE}/${clean}` : `${BASE}/`;
}

export function productDetailUrl(slug: TimberProductSlug): string {
  return asset(`/products/${slug}/`);
}

export const ROUTES = {
  home: asset('/'),
  products: asset('/products/'),
  about: asset('/AboutUs/'),
} as const;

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

export function buildWhatsAppProductUrl(product: TimberProductName): string {
  const text = encodeURIComponent(
    `Hello ${SITE.legalName}, I would like to inquire about ${product}.`
  );
  return `${SITE.whatsappUrl}?text=${text}`;
}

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
  about: {
    label: 'About Us',
    heading: 'Lorem ipsum dolor sit amet, aliquet felis viverra congue',
    paragraphs: [
      'Vivamus arcu felis bibendum ut tristique et egestas quis ipsum suspendisse ultrices gravida dictum fusce. Amet venenatis urna cursus eget nunc scelerisque viverra mauris in aliquam sem fringilla ut morbi tincidunt augue. Nunc lobortis mattis aliquam faucibus purus in massa tempor nec feugiat nisl pretium fusce id velit ut tortor.',
      'Lorem ipsum dolor sit amet',
    ],
    features: [
      {
        id: 'about-transit',
        heading: 'Lorem Ipsum',
        paragraphs: [
          'Vivamus arcu felis bibendum ut tristique et egestas quis ipsum suspendisse ultrices gravida dictum fusce. Amet venenatis urna cursus eget nunc scelerisque viverra mauris.',
          'Vivamus arcu felis bibendum ut tristique et egestas quis ipsum suspendisse ultrices.',
        ],
        image: asset('/images/stage-1.webp'),
        imageAlt: 'CV. Karya Agri Nusantara export wood processing facility',
        width: 1200,
        height: 675,
        imagePosition: 'right' as const,
      },
      {
        id: 'about-sourcing',
        heading: 'Lorem Ipsum',
        paragraphs: [
          'Vivamus arcu felis bibendum ut tristique et egestas quis ipsum suspendisse ultrices gravida dictum fusce. Amet venenatis urna cursus eget nunc scelerisque viverra mauris.',
          'Vivamus arcu felis bibendum ut tristique et egestas quis ipsum suspendisse ultrices.',
        ],
        image: asset('/images/monograph-mill-yard.webp'),
        imageAlt: 'Stacked export timber racks inside CV. Karya Agri Nusantara mill yard',
        width: 682,
        height: 910,
        imagePosition: 'left' as const,
      },
    ],
    gallery: {
      heading: 'Our Gallery',
      images: [
        {
          src: asset('/images/stage-4.webp'),
          alt: 'Mill yard loading operations and wood shavings stockpile',
          width: 1200,
          height: 1600,
        },
        {
          src: asset('/images/stage-2.webp'),
          alt: 'Craftsman milling timber inside Karya Agri Nusantara workshop',
          width: 1200,
          height: 1600,
        },
        {
          src: asset('/images/blade-shavings.webp'),
          alt: '100% Mahogany fine wood shavings inspection',
          width: 1440,
          height: 1920,
        },
        {
          src: asset('/images/blade-pallets.webp'),
          alt: 'Export-grade stacked timber inside Indonesian mill yard',
          width: 1440,
          height: 1920,
        },
        {
          src: asset('/images/mill-yard-contact.webp'),
          alt: 'Cyclone dust extraction and conveyor line at Karya Agri Nusantara',
          width: 1800,
          height: 1012,
        },
      ],
    },
    globalReach: {
      heading: 'Global Reach',
      origin: {
        code: 'IDN',
        country: 'Indonesia',
        lon: 112.6326,
        lat: -7.9666,
        targetsLabel: 'Origin & Export Routes',
        targets: ['Malang, East Java (Base)', 'China', 'Japan'],
      },
      destinations: [
        {
          code: 'CHN',
          country: 'China',
          lon: 105.0,
          lat: 35.0,
          archLift: 44,
          departDelayMs: 800,
          targetsLabel: 'Reached Region',
          targets: ['Shanghai', 'Qingdao', 'Guangzhou'],
        },
        {
          code: 'JPN',
          country: 'Japan',
          lon: 138.2,
          lat: 36.2,
          archLift: 50,
          departDelayMs: 2250,
          targetsLabel: 'Reached Region',
          targets: ['Tokyo', 'Yokohama', 'Osaka'],
        },
      ],
    },
  },
  catalog: {
    eyebrow: 'EXPORT TIMBER CATALOG · INDONESIA',
    title: 'Timber lines milled for global transit.',
    lead: 'Indonesian wood-based products for industrial and commercial applications, connecting forestry resources to global buyers.',
    meta: '03 EXPORT LINES · EXPANDABLE CATALOG',
  },
  customSpec: {
    eyebrow: 'BESPOKE MILLING & NEW LINES',
    title: 'Need custom dimensions or container specifications?',
    body: 'Open to discussing product specifications, Fine or Medium grades, order quantities, and supply requirements tailored to your industrial needs.',
    cta: 'Request Custom Spec',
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

export const CATALOG_FILTERS: CatalogFilter[] = [
  { key: 'all', desktopLabel: 'All (03)', mobileLabel: 'All (03)' },
  { key: 'industrial', desktopLabel: 'Industrial (01)', mobileLabel: 'Industrial' },
  { key: 'biomass', desktopLabel: 'Biomass (01)', mobileLabel: 'Biomass' },
  { key: 'bedding', desktopLabel: 'Bedding (01)', mobileLabel: 'Bedding' },
];

export const FOOTER_NAV = {
  desktopSitemap: [
    { label: 'About', href: ROUTES.about },
    { label: 'Mill Craft', href: `${ROUTES.home}#mill-story` },
    { label: 'Process', href: `${ROUTES.home}#process` },
    { label: 'Timber Lines', href: ROUTES.products },
  ] satisfies NavItem[],
  desktopProducts: [
    { label: 'Wood Shavings', href: productDetailUrl('wood-shavings') },
    { label: 'Wood Pallets', href: productDetailUrl('wood-pallets') },
    { label: 'Wood Pellets', href: productDetailUrl('wood-pellets') },
  ] satisfies NavItem[],
  mobileSitemapHome: [
    { label: 'Home', href: ROUTES.home },
    { label: 'Products', href: ROUTES.products },
    { label: 'About', href: ROUTES.about },
    { label: 'Contact', openQuote: true },
  ] satisfies NavItem[],
  mobileSitemapProducts: [
    { label: 'Home', href: ROUTES.home },
    { label: 'Catalog', href: ROUTES.products },
    { label: 'About', href: ROUTES.about },
    { label: 'Contact', openQuote: true },
  ] satisfies NavItem[],
  mobileProducts: [
    { label: 'Wood Pallets', href: productDetailUrl('wood-pallets') },
    { label: 'Wood Pellets', href: productDetailUrl('wood-pellets') },
    { label: 'Wood Shavings', href: productDetailUrl('wood-shavings') },
  ] satisfies NavItem[],
};

export const TIMBER_LINES: TimberLine[] = [
  {
    id: '01',
    slug: 'wood-pallets',
    title: 'Wood Pallets',
    filterKey: 'industrial',
    category: 'EXPORT & INDUSTRIAL',
    catalogCategory: 'INDUSTRIAL · EXPORT GRADE',
    description:
      'Wooden platforms designed for handling, storing, and transporting goods. Suitable for warehousing, logistics, and industrial supply chains.',
    overview:
      'Engineered in our Malang facility for domestic and international cargo handling. Available in standard export footprints or custom deck and stringer dimensions, kiln-dried and heat-treated to meet international phytosanitary transit rules.',
    desktopSpecs: 'EXPORT GRADE  |  KILN-DRIED  |  CUSTOM LOAD',
    mobileSpecs: 'WAREHOUSING  /  LOGISTICS  /  CUSTOM SPECS',
    specs: [
      { label: 'TREATMENT', value: 'ISPM-15 HT' },
      { label: 'MOISTURE', value: '< 20% KD' },
      { label: 'DISPATCH', value: '40FT HC FCL' },
    ],
    exportSpecs: [
      { label: 'Raw Material', value: '100% Indonesian Hardwood' },
      { label: 'Ash Content', value: '< 1.5%' },
      { label: 'Bark & Fines', value: '< 2.0%' },
      { label: 'Certification', value: 'SVLK Verified Legal' },
    ],
    metrics: ['15-35 mm', '< 15%', '3,000+ MT'],
    applicationsLeft: ['Vivamus arcu felis', 'Vivamus arcu felis', 'Vivamus arcu felis'],
    applicationsRight: ['Vivamus arcu felis', 'Vivamus arcu felis', 'Vivamus arcu felis'],
    ctaLabel: 'Explore Wood Pallets',
    image: asset('/images/blade-pallets.webp'),
    gallery: [
      asset('/images/blade-pallets.webp'),
      asset('/images/monograph-mill-yard.webp'),
      asset('/images/hero-desktop.webp'),
    ],
    width: 1440,
    height: 1920,
  },
  {
    id: '02',
    slug: 'wood-pellets',
    title: 'Wood Pellets',
    filterKey: 'biomass',
    category: 'BIOMASS FUEL',
    catalogCategory: 'BIOMASS · RENEWABLE FUEL',
    description:
      'Compressed biomass fuel made from processed wood materials. Commonly used for heating systems, industrial boilers, and biomass energy applications.',
    overview:
      'Vivamus arcu felis bibendum ut tristique et egestas quis ipsum suspendisse ultrices gravida dictum fusce. Amet venenatis urna cursus eget nunc scelerisque viverra.',
    desktopSpecs: 'HIGH CALORIFIC  |  LOW ASH  |  BULK FCL',
    mobileSpecs: 'BIOMASS FUEL  /  INDUSTRIAL BOILERS  /  BULK FCL',
    specs: [
      { label: 'DIAMETER', value: '6MM / 8MM' },
      { label: 'ASH CONTENT', value: '< 1.5% LOW' },
      { label: 'PACKING', value: 'JUMBO / BULK' },
    ],
    exportSpecs: [
      { label: 'Raw Material', value: '100% Indonesian Hardwood' },
      { label: 'Ash Content', value: '< 1.5%' },
      { label: 'Bark & Fines', value: '< 2.0%' },
      { label: 'Certification', value: 'SVLK Verified Legal' },
    ],
    metrics: ['15-35 mm', '< 15%', '3,000+ MT'],
    applicationsLeft: ['Vivamus arcu felis', 'Vivamus arcu felis', 'Vivamus arcu felis'],
    applicationsRight: ['Vivamus arcu felis', 'Vivamus arcu felis', 'Vivamus arcu felis'],
    ctaLabel: 'Explore Wood Pellets',
    image: asset('/images/blade-pellets.webp'),
    gallery: [
      asset('/images/blade-pellets.webp'),
      asset('/images/stage-1.webp'),
      asset('/images/stage-3.webp'),
    ],
    width: 1440,
    height: 810,
  },
  {
    id: '03',
    slug: 'wood-shavings',
    title: 'Wood Shavings',
    filterKey: 'bedding',
    category: '100% MAHOGANY WOOD',
    catalogCategory: 'BEDDING · 100% MAHOGANY',
    description:
      'Produced from 100% Mahogany wood-processing activities, available in Fine and Medium grades for animal bedding and industrial uses depending on customer specifications.',
    overview:
      'Vivamus arcu felis bibendum ut tristique et egestas quis ipsum suspendisse ultrices gravida dictum fusce. Amet venenatis urna cursus eget nunc scelerisque viverra.',
    desktopSpecs: '100% MAHOGANY  /  FINE & MEDIUM GRADE  /  CUSTOM SPECS',
    mobileSpecs: '100% MAHOGANY  /  FINE & MEDIUM GRADE  /  CUSTOM SPECS',
    specs: [
      { label: 'SCREENING', value: 'LOW DUST' },
      { label: 'MOISTURE', value: '< 15% KD' },
      { label: 'PACKING', value: 'PRESSED BALES' },
    ],
    exportSpecs: [
      { label: 'Raw Material', value: '100% Indonesian Hardwood' },
      { label: 'Ash Content', value: '< 1.5%' },
      { label: 'Bark & Fines', value: '< 2.0%' },
      { label: 'Certification', value: 'SVLK Verified Legal' },
    ],
    metrics: ['15-35 mm', '< 15%', '3,000+ MT'],
    applicationsLeft: ['Vivamus arcu felis', 'Vivamus arcu felis', 'Vivamus arcu felis'],
    applicationsRight: ['Vivamus arcu felis', 'Vivamus arcu felis', 'Vivamus arcu felis'],
    ctaLabel: 'Explore Wood Shavings',
    image: asset('/images/blade-shavings.webp'),
    gallery: [
      asset('/images/blade-shavings.webp'),
      asset('/images/stage-2.webp'),
      asset('/images/stage-4.webp'),
    ],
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
