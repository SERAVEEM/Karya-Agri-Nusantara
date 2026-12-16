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

export const SITE = {
  legalName: 'CV. Karya Agri Nusantara',
  shortName: 'Karya Agri Nusantara',
  email: 'karyaagrinusantara@gmail.com',
  phoneDisplay: '+62 823 2021 1516',
  whatsappNumber: '6282320211516',
  location: 'Malang, East Java, Indonesia',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Malang,+East+Java,+Indonesia&t=&z=13&ie=UTF8&iwloc=&output=embed',
  mapsShareUrl: 'https://maps.google.com/?q=Malang,+East+Java,+Indonesia',
} as const;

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
    image: '/images/blade-pallets.webp',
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
    image: '/images/blade-pellets.webp',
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
    image: '/images/blade-shavings.webp',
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
    image: '/images/stage-1.webp',
    width: 1200,
    height: 675,
  },
  {
    step: '2',
    title: 'Product Variety',
    description:
      'Offering wood shavings, wood pellets, and wood pallets tailored for warehousing, biomass energy, animal bedding, and industrial needs.',
    image: '/images/stage-2.webp',
    width: 1200,
    height: 1600,
  },
  {
    step: '3',
    title: 'Flexible Business Cooperation',
    description:
      'Open to discussing product specifications, Fine or Medium grades, order quantities, and supply requirements to fit your operations.',
    image: '/images/stage-3.webp',
    width: 1200,
    height: 675,
  },
  {
    step: '4',
    title: 'Long-Term Partnership',
    description:
      'Focused on building reliable, transparent, and mutually beneficial long-term business relationships with consistent communication.',
    image: '/images/stage-4.webp',
    width: 1200,
    height: 1600,
  },
];

export function openQuoteModal(product?: TimberProductName) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<{ product?: TimberProductName }>('kan:open-quote', {
      detail: { product },
    })
  );
}
