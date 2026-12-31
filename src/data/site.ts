export type TimberProductName = 'Wood Pallets' | 'Wood Pellets' | 'Wood Shavings' | 'Sawdust';
export type ProductCategoryKey = 'all' | 'industrial' | 'biomass' | 'bedding';
export type PageId = 'home' | 'products' | 'about';

export interface ProductSpec {
  label: string;
  value: string;
}

export type TimberProductSlug = 'wood-pallets' | 'wood-pellets' | 'wood-shavings' | 'sawdust';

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
  pageId?: PageId;
  slug?: TimberProductSlug;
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
  location: 'Araya, Malang, East Java, Indonesia',
  // shortcut: area-level Araya Malang address until exact street/block/ruko number is confirmed
  address: 'Kawasan Kota Araya, Kec. Blimbing, Kota Malang, Jawa Timur 65126, Indonesia',
  mapsUrl: 'https://maps.google.com/?q=Araya,+Malang,+East+Java,+Indonesia',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Araya,+Malang,+East+Java,+Indonesia&t=&z=15&ie=UTF8&iwloc=&output=embed',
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
    subline:
      "Connecting Indonesia's wood resources to the world — supplying export-grade wood shavings, sawdust, biomass wood pellets, and wood pallets for global industrial buyers.",
    cta: 'All Our Products',
  },
  monograph: {
    eyebrow: 'CV. KARYA AGRI NUSANTARA',
    storyLink: 'Read our mill story',
    meta: '04 EXPORT TIMBER LINES | INDONESIA',
    heading:
      'One controlled Indonesian mill yard, engineered for consistent global timber supply.',
    paragraphs: [
      "CV. Karya Agri Nusantara is an Indonesian wood company specializing in Wood Shavings, Sawdust, Wood Pellets, and Wood Pallets. We aim to connect Indonesia's wood resources with domestic and international markets through reliable sourcing and professional partnerships.",
      "We focus on providing wood-based products for industrial and commercial applications. With a commitment to long-term business relationships, we deliver reliable sourcing, consistent communication, and solutions tailored to each customer's requirements.",
    ],
  },
  about: {
    label: 'About Us',
    heading: "Connecting Indonesia's Wood Resources to the World",
    paragraphs: [
      "An Indonesia-based trading and supply company specializing in wood-based products. We are committed to connecting Indonesia's wood resources with domestic and international markets through reliable sourcing, professional partnerships, and customer-oriented supply solutions.",
      "CV Karya Agri Nusantara",
    ],
    features: [
      {
        id: 'about-transit',
        heading: 'Our Products',
        paragraphs: [
          "We focus on trading and supplying wood products, including wood shavings, sawdust, wood pellets, and wood pallets. ",
          "Working closely with suppliers and producers, we connect businesses with quality materials and a supply they can rely on."
        ],
        image: asset('/images/stage-1.webp'),
        imageAlt: 'CV. Karya Agri Nusantara export wood processing facility',
        width: 1200,
        height: 675,
        imagePosition: 'right' as const,
      },
      {
        id: 'about-sourcing',
        heading: 'Our Commitment',
        paragraphs: [
          'Every buyer works around different specs, order volumes, and delivery schedules. Rather than forcing a rigid catalog, we coordinate directly with your team to align grading, pricing, and dispatch timelines.',
          'Behind each shipment is a close partnership with trusted Indonesian producers, built on clear communication, steady quality, and supply you can plan around long term.',
        ],
        image: asset('/images/monograph-mill-yard.webp'),
        imageAlt: 'Stacked export timber racks inside CV. Karya Agri Nusantara mill yard',
        width: 682,
        height: 910,
        imagePosition: 'left' as const,
      },
    ],
    visionMission: {
      vision: {
        eyebrow: 'OUR VISION',
        headline:
          'To be a trusted Indonesian wood products partner for domestic and global markets.',
        subline:
          "Connecting local timber resources with reliable industrial trade while supporting the long-term growth of Indonesia's wood-based industry.",
        tags: ['Indonesian Resources', 'Domestic & Export', 'Industry Growth'],
      },
      mission: {
        heading: 'Our Mission',
        items: [
          {
            step: '01',
            icon: 'network' as const,
            title: 'Connecting Markets',
            description:
              'Linking Indonesian wood suppliers and producers directly with domestic and international buyers.',
          },
          {
            step: '02',
            icon: 'box' as const,
            title: 'Reliable Supply Solutions',
            description:
              'Delivering dependable sourcing tailored to each customer’s product specs and volume needs.',
          },
          {
            step: '03',
            icon: 'handshake' as const,
            title: 'Long-Term Partnerships',
            description:
              'Building transparent, professional relationships grounded in mutual trust and consistency.',
          },
          {
            step: '04',
            icon: 'globe' as const,
            title: 'Market Opportunities',
            description:
              'Expanding domestic and export reach for Indonesian wood-based industrial products.',
          },
          {
            step: '05',
            icon: 'leaf' as const,
            title: 'Responsible Utilization',
            description:
              'Turning wood-processing by-products into valuable supply through efficient sourcing.',
          },
        ],
      },
    },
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
        targets: ['Malang, East Java (Base)', 'Singapore', 'China', 'Japan'],
      },
      destinations: [
        {
          code: 'SGP',
          country: 'Singapore',
          lon: 103.8198,
          lat: 1.3521,
          archLift: 20,
          departDelayMs: 500,
          targetsLabel: 'Reached Region',
          targets: ['Jurong Port', 'Tuas', 'Pasir Panjang'],
        },
        {
          code: 'CHN',
          country: 'China',
          lon: 105.0,
          lat: 35.0,
          archLift: 44,
          departDelayMs: 1450,
          targetsLabel: 'Reached Region',
          targets: ['Shanghai', 'Qingdao', 'Guangzhou'],
        },
        {
          code: 'JPN',
          country: 'Japan',
          lon: 138.2,
          lat: 36.2,
          archLift: 50,
          departDelayMs: 2600,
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
    meta: '04 EXPORT LINES · EXPANDABLE CATALOG',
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
    description:
      "Connecting Indonesia's wood resources with domestic and international markets through reliable sourcing, professional business partnerships, and customer-oriented supply solutions.",
  },
} as const;

export const CATALOG_FILTERS: CatalogFilter[] = [
  { key: 'all', desktopLabel: 'All (04)', mobileLabel: 'All (04)' },
  { key: 'industrial', desktopLabel: 'Industrial (01)', mobileLabel: 'Industrial' },
  { key: 'biomass', desktopLabel: 'Biomass (02)', mobileLabel: 'Biomass' },
  { key: 'bedding', desktopLabel: 'Bedding (01)', mobileLabel: 'Bedding' },
];

export const FOOTER_NAV = {
  sitemap: [
    { label: 'Home', href: ROUTES.home, pageId: 'home' },
    { label: 'Products', href: ROUTES.products, pageId: 'products' },
    { label: 'About Us', href: ROUTES.about, pageId: 'about' },
    { label: 'Contact', openQuote: true },
  ] satisfies NavItem[],
  products: [
    { label: 'Wood Shavings', href: productDetailUrl('wood-shavings'), slug: 'wood-shavings' },
    { label: 'Sawdust', href: productDetailUrl('sawdust'), slug: 'sawdust' },
    { label: 'Wood Pellets', href: productDetailUrl('wood-pellets'), slug: 'wood-pellets' },
    { label: 'Wood Pallets', href: productDetailUrl('wood-pallets'), slug: 'wood-pallets' },
  ] satisfies NavItem[],
};

export const TIMBER_LINES: TimberLine[] = [
  {
    id: '01',
    slug: 'wood-shavings',
    title: 'Wood Shavings',
    filterKey: 'bedding',
    category: '100% MAHOGANY WOOD',
    catalogCategory: 'BEDDING · 100% MAHOGANY',
    description:
      'Wood shavings are wood flakes generated from wood-processing activities. Available in different grades, they can be utilized for industrial applications, biomass purposes, and animal bedding.',
    overview:
      'Wood shavings are wood flakes generated from wood-processing activities across our Indonesian supplier network. Available in different grades—including Fine and Medium—they can be utilized for industrial applications, biomass purposes, and animal bedding.',
    desktopSpecs: '100% MAHOGANY  /  FINE & MEDIUM GRADE  /  CUSTOM SPECS',
    mobileSpecs: '100% MAHOGANY  /  FINE & MEDIUM GRADE  /  CUSTOM SPECS',
    specs: [
      { label: 'SCREENING', value: 'LOW DUST' },
      { label: 'MOISTURE', value: '< 15% KD' },
      { label: 'PACKING', value: 'PRESSED BALES' },
    ],
    exportSpecs: [
      { label: 'Raw Material', value: '100% Indonesian Mahogany' },
      { label: 'Available Grades', value: 'Fine & Medium (Low Dust)' },
      { label: 'Moisture Content', value: '< 15% Kiln-Dried' },
      { label: 'Packing', value: 'Compressed Bales / Bulk FCL' },
      { label: 'Certification', value: 'SVLK Verified Legal' },
    ],
    metrics: ['Fine & Medium', '< 15% KD', '3,000+ MT'],
    applicationsLeft: [
      'Animal & Livestock Bedding',
      'Industrial Applications',
      'Biomass Fuel & Purposes',
    ],
    applicationsRight: [
      '100% Mahogany Wood Material',
      'Fine & Medium Screened Grades',
      'Pressed Bales · FCL Export',
    ],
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
  {
    id: '02',
    slug: 'sawdust',
    title: 'Sawdust',
    filterKey: 'biomass',
    category: 'WOOD BY-PRODUCT',
    catalogCategory: 'BIOMASS · WOOD BY-PRODUCT',
    description:
      'Sawdust is a fine wood by-product produced through cutting, sawing, and other wood-processing activities. It serves as a raw material for various applications, including biomass fuel and wood-based manufacturing.',
    overview:
      'Sawdust is a fine wood by-product produced through cutting, sawing, and other wood-processing activities across our Indonesian supplier network. It serves as a raw material for various applications, including biomass fuel and wood-based manufacturing.',
    desktopSpecs: 'FINE SCREENING  |  DRY GRADE  |  BULK FCL',
    mobileSpecs: 'BIOMASS FUEL  /  MANUFACTURING  /  BULK FCL',
    specs: [
      { label: 'PARTICLE', value: 'FINE BY-PRODUCT' },
      { label: 'MOISTURE', value: '< 15% KD' },
      { label: 'PACKING', value: 'JUMBO / BULK' },
    ],
    exportSpecs: [
      { label: 'Raw Material', value: '100% Indonesian Hardwood' },
      { label: 'Particle Size', value: '1–5 mm Fine Screened' },
      { label: 'Moisture Content', value: '< 15% Kiln-Dried' },
      { label: 'Packing', value: 'Jumbo Bags / Bulk FCL' },
      { label: 'Certification', value: 'SVLK Verified Legal' },
    ],
    metrics: ['1–5 mm', '< 15% KD', '3,000+ MT'],
    applicationsLeft: [
      'Biomass Fuel & Briquettes',
      'Wood-Based Manufacturing',
      'Composite Board & Pellet Feedstock',
    ],
    applicationsRight: [
      'Fine Screened By-Product',
      'Consistent Dry Moisture Grade',
      'Jumbo Bags or Bulk Container',
    ],
    ctaLabel: 'Explore Sawdust',
    image: asset('/images/blade-sawdust.webp'),
    gallery: [
      asset('/images/blade-sawdust.webp'),
      asset('/images/stage-4.webp'),
      asset('/images/mill-yard-contact.webp'),
    ],
    width: 1440,
    height: 810,
  },
  {
    id: '03',
    slug: 'wood-pellets',
    title: 'Wood Pellets',
    filterKey: 'biomass',
    category: 'BIOMASS FUEL',
    catalogCategory: 'BIOMASS · RENEWABLE FUEL',
    description:
      'Wood pellets are compressed biomass products made from processed wood materials. They are commonly used as an alternative fuel source for heating systems and industrial energy applications.',
    overview:
      'Wood pellets are compressed biomass products made from processed wood materials. They are commonly used as an alternative fuel source for heating systems, industrial boilers, and industrial energy applications.',
    desktopSpecs: 'HIGH CALORIFIC  |  LOW ASH  |  BULK FCL',
    mobileSpecs: 'BIOMASS FUEL  /  INDUSTRIAL BOILERS  /  BULK FCL',
    specs: [
      { label: 'DIAMETER', value: '6MM / 8MM' },
      { label: 'ASH CONTENT', value: '< 1.5% LOW' },
      { label: 'PACKING', value: 'JUMBO / BULK' },
    ],
    exportSpecs: [
      { label: 'Raw Material', value: '100% Indonesian Hardwood' },
      { label: 'Diameter', value: '6 mm / 8 mm' },
      { label: 'Ash Content', value: '< 1.5%' },
      { label: 'Moisture Content', value: '< 10%' },
      { label: 'Packing', value: 'Jumbo Bags / Bulk FCL' },
      { label: 'Certification', value: 'SVLK Verified Legal' },
    ],
    metrics: ['6–8 mm', '< 1.5% Ash', '3,000+ MT'],
    applicationsLeft: [
      'Industrial Steam Boilers',
      'Commercial Heating Systems',
      'Biomass Power & Energy Plants',
    ],
    applicationsRight: [
      'High Calorific · Low Ash',
      'Compressed Processed Wood',
      'Jumbo Bags or Bulk FCL',
    ],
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
    id: '04',
    slug: 'wood-pallets',
    title: 'Wood Pallets',
    filterKey: 'industrial',
    category: 'EXPORT & INDUSTRIAL',
    catalogCategory: 'INDUSTRIAL · EXPORT GRADE',
    description:
      'Wood pallets are wooden platforms designed to support the storage, handling, and transportation of goods. They play an important role in logistics, warehousing, and industrial distribution.',
    overview:
      'Wood pallets are wooden platforms designed to support the storage, handling, and transportation of goods across domestic and international cargo operations. Available in standard export footprints or custom dimensions, they play an important role in logistics, warehousing, and industrial distribution.',
    desktopSpecs: 'EXPORT GRADE  |  KILN-DRIED  |  CUSTOM LOAD',
    mobileSpecs: 'WAREHOUSING  /  LOGISTICS  /  CUSTOM SPECS',
    specs: [
      { label: 'TREATMENT', value: 'ISPM-15 HT' },
      { label: 'MOISTURE', value: '< 20% KD' },
      { label: 'DISPATCH', value: '40FT HC FCL' },
    ],
    exportSpecs: [
      { label: 'Raw Material', value: '100% Indonesian Hardwood' },
      { label: 'Treatment', value: 'ISPM-15 Heat Treated (HT)' },
      { label: 'Moisture Content', value: '< 20% Kiln-Dried' },
      { label: 'Dimensions', value: 'Standard Export or Custom Specs' },
      { label: 'Certification', value: 'SVLK Verified Legal' },
    ],
    metrics: ['ISPM-15 HT', '< 20% KD', '40ft HC FCL'],
    applicationsLeft: [
      'Warehousing & Cargo Storage',
      'Goods Handling & Freight',
      'Logistics & Industrial Distribution',
    ],
    applicationsRight: [
      'ISPM-15 Heat-Treated Export',
      'Standard Euro/ISO or Custom Sizes',
      'Kiln-Dried Structural Hardwood',
    ],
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
];

export const PRODUCT_DETAIL_LINES: TimberLine[] = TIMBER_LINES;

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
      'Offering wood shavings, sawdust, wood pellets, and wood pallets tailored for industrial manufacturing, biomass energy, animal bedding, and warehousing needs.',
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
