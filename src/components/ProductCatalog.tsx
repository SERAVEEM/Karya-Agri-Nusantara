import { useState } from 'react';
import {
  CATALOG_FILTERS,
  COPY,
  TIMBER_LINES,
  asset,
  buildWhatsAppProductUrl,
  openQuoteModal,
  productDetailUrl,
  type ProductCategoryKey,
} from '@/data/site';
import { useLang } from '@/data/i18n';

const ID_FILTERS: Record<ProductCategoryKey, { desktop: string; mobile: string }> = {
  all: { desktop: 'Semua (04)', mobile: 'Semua (04)' },
  industrial: { desktop: 'Industri (01)', mobile: 'Industri' },
  biomass: { desktop: 'Biomassa (02)', mobile: 'Biomassa' },
  bedding: { desktop: 'Bedding (01)', mobile: 'Bedding' },
};

const ID_CATALOG_LINES: Record<string, { catalogCategory: string; description: string }> = {
  'wood-shavings': {
    catalogCategory: 'BEDDING · 100% MAHONI',
    description:
      'Serutan kayu adalah serpihan kayu yang dihasilkan dari aktivitas pemrosesan kayu. Tersedia dalam berbagai grade untuk kebutuhan industri, biomassa, dan alas hewan ternak.',
  },
  sawdust: {
    catalogCategory: 'BIOMASSA · HASIL SAMPING KAYU',
    description:
      'Serbuk gergaji halus hasil pemotongan, penggergajian, dan aktivitas pengolahan kayu lainnya. Digunakan sebagai bahan baku bahan bakar biomassa dan manufaktur berbasis kayu.',
  },
  'wood-pellets': {
    catalogCategory: 'BIOMASSA · BAHAN BAKAR TERBARUKAN',
    description:
      'Produk biomassa terkompresi dari material kayu olahan. Umumnya digunakan sebagai sumber bahan bakar alternatif untuk sistem pemanas dan aplikasi energi industri.',
  },
  'wood-pallets': {
    catalogCategory: 'INDUSTRI · KELAS EKSPOR',
    description:
      'Platform kayu yang dirancang untuk mendukung penyimpanan, penanganan, dan pengangkutan barang. Berperan penting dalam logistik, pergudangan, dan distribusi industri.',
  },
};

export default function ProductCatalog() {
  const [activeFilter, setActiveFilter] = useState<ProductCategoryKey>('all');
  const [lang] = useLang();
  const isId = lang === 'id';

  const visibleLines =
    activeFilter === 'all'
      ? TIMBER_LINES
      : TIMBER_LINES.filter((line) => line.filterKey === activeFilter);

  const countLabel =
    activeFilter === 'all'
      ? isId
        ? '04 LINI EKSPOR · KATALOG BERKEMBANG'
        : COPY.catalog.meta
      : isId
        ? `0${visibleLines.length} LINI SESUAI · KATALOG BERKEMBANG`
        : `0${visibleLines.length} MATCHING ${visibleLines.length === 1 ? 'LINE' : 'LINES'} · EXPANDABLE CATALOG`;

  return (
    <section aria-label="Product catalog" className="bg-[#ebebeb]">
      {/* Filter Bar */}
      <div className="px-5 md:px-[var(--gutter)] pb-7 md:pb-[clamp(24px,2.1vw,40px)]">
        <div className="md:border-b md:border-[#dad5c9] md:pb-[clamp(14px,1.04vw,20px)] flex items-center justify-between gap-4">
          <div role="tablist" aria-label="Filter products by category" className="flex flex-wrap gap-2">
            {CATALOG_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`rounded-full px-3.5 py-2 md:px-[clamp(14px,1.04vw,20px)] md:py-[clamp(7px,0.52vw,10px)] text-[13px] md:text-[clamp(12px,0.73vw,14px)] leading-[18px] cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#111] text-white font-medium border border-[#111]'
                      : 'border border-[#dad5c9] text-[#4a4a4a] hover:border-[#111] hover:text-[#111]'
                  }`}
                >
                  <span className="md:hidden">
                    {isId ? ID_FILTERS[filter.key].mobile : filter.mobileLabel}
                  </span>
                  <span className="hidden md:inline">
                    {isId ? ID_FILTERS[filter.key].desktop : filter.desktopLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="hidden md:inline text-[clamp(10px,0.625vw,12px)] tracking-[0.06em] tabular-nums text-[#737373]">
            {countLabel}
          </span>
        </div>
      </div>

      {/* Product Cards Stack */}
      <div className="px-5 md:px-[var(--gutter)] pb-11 md:pb-[clamp(56px,5vw,96px)] flex flex-col gap-5 md:gap-[clamp(20px,1.67vw,32px)]">
        {visibleLines.map((line) => (
          <article
            key={line.id}
            onClick={(e) => {
              if (e.target instanceof Element && e.target.closest('a, button')) return;
              window.location.href = productDetailUrl(line.slug);
            }}
            className="bg-white p-5 md:p-[clamp(24px,2.08vw,40px)] flex flex-col-reverse lg:flex-row lg:items-center lg:justify-between gap-[18px] lg:gap-[clamp(28px,3.1vw,60px)] lg:h-[clamp(420px,31.25vw,600px)] cursor-pointer transition-shadow hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
          >
            {/* Info Column */}
            <div className="flex flex-col justify-between gap-[18px] lg:gap-0 lg:h-full lg:w-[43%] lg:shrink-0">
              <div className="flex items-center justify-between">
                <span className="font-light text-[36px] md:text-[clamp(40px,3.33vw,64px)] leading-none tracking-[-0.03em] tabular-nums text-[#111]">
                  {line.id}
                </span>
                <span className="text-[10px] md:text-[clamp(10px,0.625vw,12px)] tracking-[0.06em] md:tracking-[0.08em] text-[#737373]">
                  {(isId ? ID_CATALOG_LINES[line.slug]?.catalogCategory : undefined) ?? line.catalogCategory}
                </span>
              </div>

              <div className="flex flex-col gap-3.5 md:gap-[clamp(14px,1.04vw,20px)]">
                <a href={productDetailUrl(line.slug)} className="group w-fit">
                  <h2 className="text-[26px] md:text-[clamp(28px,2.29vw,44px)] font-normal leading-[1.15] tracking-[-0.02em] text-[#111] group-hover:text-[#145035] transition-colors">
                    {line.title}
                  </h2>
                </a>
                <p className="text-[15px] md:text-[clamp(13.5px,0.94vw,18px)] leading-[1.48] md:leading-[1.55] text-[#4a4a4a] max-w-[clamp(420px,33.3vw,640px)]">
                  {(isId ? ID_CATALOG_LINES[line.slug]?.description : undefined) ?? line.description}
                </p>

                <div className="border-t border-[#dad5c9] pt-4 md:pt-[clamp(12px,0.94vw,18px)]">
                  <dl className="flex items-start justify-between lg:justify-start lg:gap-[clamp(24px,2.3vw,44px)]">
                    {line.specs.map((spec) => (
                      <div key={spec.label} className="flex flex-col gap-0.5 md:gap-1">
                        <dt className="text-[10px] md:text-[clamp(9.5px,0.57vw,11px)] tracking-[0.04em] md:tracking-[0.06em] text-[#737373]">
                          {spec.label}
                        </dt>
                        <dd className="font-medium text-[13px] md:text-[clamp(13px,0.78vw,15px)] text-[#111]">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={() => openQuoteModal(line.title)}
                  className="flex items-center gap-2.5 md:gap-[clamp(10px,0.83vw,16px)] cursor-pointer group"
                >
                  <span className="font-medium text-[15px] md:text-[clamp(14px,0.94vw,18px)] text-[#111]">
                    {isId ? 'Minta Penawaran' : 'Request a Quote'}
                  </span>
                  <span className="border-[1.25px] border-[#111] rounded-full size-[42px] md:size-[clamp(38px,2.7vw,52px)] flex items-center justify-center group-hover:bg-[#111]/5 transition-colors">
                    <img
                      src={asset('/icons/arrow-quote-dark.svg')}
                      alt=""
                      width={16}
                      height={16}
                      className="size-[14px] md:size-[clamp(13px,0.83vw,16px)] transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </button>

                <div className="flex items-center gap-4 md:gap-5">
                  <a
                    href={productDetailUrl(line.slug)}
                    className="text-[14px] md:text-[clamp(13px,0.78vw,15px)] font-medium text-[#111] underline underline-offset-4 hover:text-[#145035] transition-colors"
                  >
                    {isId ? 'Lihat Detail' : 'View Details'}
                  </a>
                  <a
                    href={buildWhatsAppProductUrl(line.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] md:text-[clamp(13px,0.78vw,15px)] text-[#4a4a4a] underline underline-offset-4 hover:text-[#111] transition-colors"
                  >
                    <span className="md:hidden">WhatsApp</span>
                    <span className="hidden md:inline">{isId ? 'Kontak WhatsApp' : 'WhatsApp Desk'}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Product Image */}
            <a
              href={productDetailUrl(line.slug)}
              aria-label={`View ${line.title} details`}
              className="group relative block h-[210px] sm:h-[300px] lg:h-full w-full lg:flex-1 rounded-[10px] overflow-hidden bg-black"
            >
              <img
                src={line.image}
                alt={line.title}
                width={line.width}
                height={line.height}
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
