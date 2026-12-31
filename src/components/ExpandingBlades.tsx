import type { CSSProperties } from 'react';
import { useState } from 'react';
import { ROUTES, TIMBER_LINES, asset, openQuoteModal } from '@/data/site';
import { useLang } from '@/data/i18n';

const ID_BLADES: Record<
  string,
  { category: string; description: string; desktopSpecs: string; mobileSpecs: string; ctaLabel: string }
> = {
  'wood-shavings': {
    category: '100% KAYU MAHONI',
    description:
      'Serutan kayu adalah serpihan kayu yang dihasilkan dari aktivitas pemrosesan kayu. Tersedia dalam berbagai grade untuk kebutuhan industri, biomassa, dan alas hewan ternak.',
    desktopSpecs: '100% MAHONI  /  GRADE FINE & MEDIUM  /  SPEK KUSTOM',
    mobileSpecs: '100% MAHONI  /  GRADE FINE & MEDIUM  /  SPEK KUSTOM',
    ctaLabel: 'Lihat Wood Shavings',
  },
  sawdust: {
    category: 'HASIL SAMPING KAYU',
    description:
      'Serbuk gergaji halus hasil pemotongan, penggergajian, dan aktivitas pengolahan kayu lainnya. Digunakan sebagai bahan baku bahan bakar biomassa dan manufaktur berbasis kayu.',
    desktopSpecs: 'AYAKAN HALUS  |  KADAR AIR KERING  |  KONTAINER CURAH',
    mobileSpecs: 'BIOMASSA  /  MANUFAKTUR  /  KONTAINER CURAH',
    ctaLabel: 'Lihat Sawdust',
  },
  'wood-pellets': {
    category: 'BAHAN BAKAR BIOMASSA',
    description:
      'Produk biomassa terkompresi dari material kayu olahan. Umumnya digunakan sebagai sumber bahan bakar alternatif untuk sistem pemanas dan aplikasi energi industri.',
    desktopSpecs: 'KALORI TINGGI  |  ABU RENDAH  |  KONTAINER CURAH',
    mobileSpecs: 'BIOMASSA  /  BOILER INDUSTRI  /  KONTAINER CURAH',
    ctaLabel: 'Lihat Wood Pellets',
  },
  'wood-pallets': {
    category: 'EKSPOR & INDUSTRI',
    description:
      'Platform kayu yang dirancang untuk mendukung penyimpanan, penanganan, dan pengangkutan barang. Berperan penting dalam logistik, pergudangan, dan distribusi industri.',
    desktopSpecs: 'KELAS EKSPOR  |  KILN-DRIED  |  BEBAN KUSTOM',
    mobileSpecs: 'PERGUDANGAN  /  LOGISTIK  /  SPEK KUSTOM',
    ctaLabel: 'Lihat Wood Pallets',
  },
};

const ACTIVE_FLEX = 2.615;
const TOTAL_FLEX = ACTIVE_FLEX + Math.max(TIMBER_LINES.length - 1, 0);
const ACTIVE_BLADE_W = `calc(${((ACTIVE_FLEX / TOTAL_FLEX) * 100).toFixed(3)}cqi - 1px)`;
const IDLE_BLADE_W = `calc(${((1 / TOTAL_FLEX) * 100).toFixed(3)}cqi - 1px)`;

export default function ExpandingBlades() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lang] = useLang();
  const isId = lang === 'id';
  const activeLine = TIMBER_LINES[activeIndex];

  return (
    <section
      id="timber-lines"
      aria-labelledby="timber-lines-heading"
      className="bg-[#ebebeb] border-t border-[#dad5c9]"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 px-5 md:px-[var(--gutter)] pt-14 md:pt-[clamp(64px,6.25vw,120px)] pb-6 md:pb-[clamp(28px,2.7vw,52px)]">
        <h2
          id="timber-lines-heading"
          className="text-[28px] md:text-[var(--heading-section)] font-normal md:font-light leading-[1.16] md:leading-[1.06] tracking-[-0.02em] md:tracking-[-0.025em] text-[#111]"
        >
          {isId ? (
            <>
              Empat lini kayu,
              <br />
              satu pabrik terpadu.
            </>
          ) : (
            <>
              Four timber lines,
              <br />
              one living mill.
            </>
          )}
        </h2>

        {/* Mobile catalog link */}
        <a
          href={ROUTES.products}
          className="lg:hidden py-1 text-[14px] font-medium text-[#111] underline underline-offset-4 text-left w-fit"
        >
          {isId ? 'Lihat katalog' : 'View catalog'} {'\u2192'}
        </a>

        {/* Desktop controls */}
        <div className="hidden lg:flex items-center gap-[clamp(18px,1.67vw,32px)] shrink-0">
          <span className="font-mono text-[clamp(10px,0.625vw,12px)] tracking-[0.08em] tabular-nums text-[#595959]">
            {activeLine.id} | 0{TIMBER_LINES.length}
          </span>
          <a
            href={ROUTES.products}
            className="flex items-center gap-2.5 group"
          >
            <span className="font-medium text-[clamp(13px,0.83vw,16px)] text-[#111] underline underline-offset-4 group-hover:opacity-75 transition-opacity">
              {isId ? 'Lihat katalog' : 'View catalog'}
            </span>
            <img
              src={asset('/icons/arrow-right-dark.svg')}
              alt=""
              width={16}
              height={16}
              className="size-[clamp(13px,0.83vw,16px)] transition-transform group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>

      {/* Desktop horizontal expanding blades */}
      {/* ponytail: keep showcase transitions active even when Windows MinAnimate=0 reports prefers-reduced-motion: reduce */}
      <div
        className="@container hidden lg:flex bg-black h-[clamp(500px,44.8vw,860px)] w-full overflow-hidden"
        style={
          {
            '--active-blade-w': ACTIVE_BLADE_W,
            '--idle-blade-w': IDLE_BLADE_W,
          } as CSSProperties
        }
      >
        {TIMBER_LINES.map((line, index) => {
          const isActive = index === activeIndex;
          const localized = isId ? ID_BLADES[line.slug] : undefined;
          const category = localized?.category ?? line.category;
          const description = localized?.description ?? line.description;
          const desktopSpecs = localized?.desktopSpecs ?? line.desktopSpecs;
          const ctaLabel = localized?.ctaLabel ?? line.ctaLabel;
          return (
            <div
              key={line.id}
              className={`relative h-full overflow-hidden bg-black transition-[flex] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isActive ? 'flex-[2.615]' : 'flex-1'
              } ${index > 0 ? 'border-l border-[#f6f4ef]/26' : ''}`}
            >
              <img
                src={line.image}
                alt={line.title}
                width={line.width}
                height={line.height}
                loading="lazy"
                className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive ? 'opacity-78' : 'opacity-50 hover:opacity-62'
                }`}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/62 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <div
                aria-hidden={!isActive}
                className={`absolute inset-y-0 left-0 w-[var(--active-blade-w)] z-10 flex h-full flex-col justify-between pl-[clamp(36px,4.17vw,80px)] pr-[clamp(28px,2.9vw,56px)] pt-[clamp(28px,2.5vw,48px)] pb-[clamp(32px,2.9vw,56px)] transition-[opacity,translate] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? 'opacity-100 translate-y-0 duration-[400ms] delay-150 pointer-events-auto'
                    : 'opacity-0 translate-y-2 duration-150 delay-0 pointer-events-none'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[clamp(10px,0.625vw,12px)] tracking-[0.1em]">
                  <span className="font-medium text-[#f6f4ef]">
                    {line.id} / {isId ? 'LINI AKTIF' : 'ACTIVE LINE'}
                  </span>
                  <span className="text-[#e5e5e5]">{category}</span>
                </div>

                <div className="flex flex-col gap-[clamp(14px,1.25vw,24px)] w-full">
                  <h3 className="font-light leading-[1.02] tracking-[-0.03em] text-[#f6f4ef] text-[clamp(40px,4.17vw,80px)]">
                    {line.title}
                  </h3>
                  <p className="text-[clamp(13.5px,0.89vw,17px)] leading-[1.6] text-[#e5e5e5] max-w-[clamp(440px,35.4vw,680px)]">
                    {description}
                  </p>
                  <div className="border-t border-[#f6f4ef]/24 flex flex-wrap items-center justify-between gap-4 pt-[clamp(16px,1.35vw,26px)]">
                    <span className="font-mono text-[clamp(10px,0.625vw,12px)] tracking-[0.08em] text-[#ccc]">
                      {desktopSpecs}
                    </span>
                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => openQuoteModal(line.title)}
                      className="flex items-center gap-2.5 cursor-pointer group [-webkit-tap-highlight-color:transparent]"
                    >
                      <span className="font-medium text-[clamp(13px,0.83vw,16px)] text-[#f6f4ef] underline underline-offset-4">
                        {ctaLabel}
                      </span>
                      <img
                        src={asset('/icons/arrow-diagonal-light.svg')}
                        alt=""
                        width={18}
                        height={18}
                        className="size-[clamp(14px,0.94vw,18px)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Expand ${line.title}`}
                aria-hidden={isActive}
                tabIndex={isActive ? -1 : 0}
                className={`absolute inset-y-0 left-0 w-[var(--idle-blade-w)] z-10 flex h-full flex-col justify-between px-[clamp(18px,1.75vw,36px)] pt-[clamp(28px,2.5vw,48px)] pb-[clamp(32px,2.9vw,56px)] text-left cursor-pointer [-webkit-tap-highlight-color:transparent] transition-opacity ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? 'opacity-0 duration-150 delay-0 pointer-events-none'
                    : 'opacity-100 duration-300 delay-150 pointer-events-auto'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-light leading-none tracking-[-0.03em] tabular-nums text-[#f6f4ef]/92 text-[clamp(34px,3.02vw,58px)]">
                    {line.id}
                  </span>
                  <img
                    src={asset('/icons/arrow-diagonal-muted.svg')}
                    alt=""
                    width={20}
                    height={20}
                    className="size-[clamp(15px,1.04vw,20px)]"
                  />
                </div>

                <div className="flex flex-col gap-[clamp(8px,0.625vw,12px)] w-full">
                  <span className="font-mono text-[clamp(9.5px,0.57vw,11px)] tracking-[0.1em] text-[#ccc]">
                    {category}
                  </span>
                  <span className="font-light leading-[1.12] tracking-[-0.02em] text-[#f6f4ef] text-[clamp(20px,1.65vw,34px)]">
                    {line.title}
                  </span>
                  <span className="border-t border-[#f6f4ef]/20 pt-[clamp(10px,0.83vw,16px)] font-mono text-[clamp(9.5px,0.57vw,11px)] tracking-[0.1em] text-[#ccc]">
                    {isId ? 'BUKA LINI' : 'EXPAND LINE'}
                  </span>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Mobile vertical accordion blades */}
      <div className="flex flex-col lg:hidden w-full">
        {TIMBER_LINES.map((line, index) => {
          const isActive = index === activeIndex;
          const localized = isId ? ID_BLADES[line.slug] : undefined;
          const category = localized?.category ?? line.category;
          const description = localized?.description ?? line.description;
          const mobileSpecs = localized?.mobileSpecs ?? line.mobileSpecs;
          const ctaLabel = localized?.ctaLabel ?? line.ctaLabel;
          return (
            <div
              key={line.id}
              className={`relative bg-black w-full overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isActive ? 'h-[380px]' : 'h-[114px]'
              } ${index > 0 ? 'border-t border-white/16' : ''}`}
            >
              <img
                src={line.image}
                alt={line.title}
                width={line.width}
                height={line.height}
                loading="lazy"
                className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive ? 'opacity-72' : 'opacity-46'
                }`}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[260px] bg-gradient-to-b from-transparent via-black/55 via-[45%] to-black/90 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <div
                aria-hidden={!isActive}
                className={`absolute inset-x-0 top-0 z-10 flex h-[380px] flex-col justify-between px-5 pt-[22px] pb-6 text-left transition-[opacity,translate] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? 'opacity-100 translate-y-0 duration-[400ms] delay-150 pointer-events-auto'
                    : 'opacity-0 translate-y-2 duration-150 delay-0 pointer-events-none'
                }`}
              >
                <div className="flex items-center justify-between font-medium text-[10px] tracking-[1px] text-white/85">
                  <span>{line.id} / {isId ? 'LINI AKTIF' : 'ACTIVE LINE'}</span>
                  <span>{category}</span>
                </div>

                <div className="flex flex-col gap-2.5">
                  <h3 className="font-medium text-[28px] leading-tight tracking-[-0.56px] text-white">
                    {line.title}
                  </h3>
                  <p className="text-[14px] leading-[1.45] text-white/90">
                    {description}
                  </p>
                  <div className="border-t border-white/24 flex flex-col gap-1 pt-2.5">
                    <span className="text-[9px] font-medium tracking-[0.54px] text-white/80">
                      {mobileSpecs}
                    </span>
                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => openQuoteModal(line.title)}
                      className="text-[12px] font-medium text-white underline underline-offset-4 text-left w-fit cursor-pointer [-webkit-tap-highlight-color:transparent]"
                    >
                      {ctaLabel} {'\u2197'}
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Expand ${line.title}`}
                aria-hidden={isActive}
                tabIndex={isActive ? -1 : 0}
                className={`absolute inset-x-0 top-0 z-10 flex h-[114px] w-full items-center justify-between px-5 text-left cursor-pointer [-webkit-tap-highlight-color:transparent] transition-opacity ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? 'opacity-0 duration-150 delay-0 pointer-events-none'
                    : 'opacity-100 duration-300 delay-150 pointer-events-auto'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="font-light text-[14px] text-white/72">
                    {line.id}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium text-[9px] tracking-[0.72px] text-white/70">
                      {category}
                    </span>
                    <span className="text-[20px] tracking-[-0.2px] text-white">
                      {line.title}
                    </span>
                  </div>
                </div>
                <span className="text-[16px] text-white/85" aria-hidden="true">
                  {'\u2197'}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
