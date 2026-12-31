import { useState } from 'react';
import { PROCESS_STAGES, asset } from '@/data/site';
import { useLang } from '@/data/i18n';

const ID_STAGES: Record<string, { title: string; description: string }> = {
  '1': {
    title: 'Sumber Daya Berbasis Indonesia',
    description:
      'Akses produk berbasis kayu langsung dari Indonesia, menghubungkan sumber daya hutan lokal ke pasar domestik maupun internasional.',
  },
  '2': {
    title: 'Ragam Produk',
    description:
      'Menyediakan wood shavings, sawdust, wood pellets, dan wood pallets sesuai kebutuhan manufaktur industri, energi biomassa, alas ternak, dan pergudangan.',
  },
  '3': {
    title: 'Kerja Sama Bisnis Fleksibel',
    description:
      'Terbuka mendiskusikan spesifikasi produk, grade Fine atau Medium, jumlah pesanan, serta kebutuhan pasokan sesuai operasional Anda.',
  },
  '4': {
    title: 'Kemitraan Jangka Panjang',
    description:
      'Berfokus membangun hubungan bisnis jangka panjang yang andal, transparan, dan saling menguntungkan lewat komunikasi konsisten.',
  },
};

export default function ProcessSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lang] = useLang();
  const isId = lang === 'id';
  const total = PROCESS_STAGES.length;
  const activeStage = PROCESS_STAGES[activeIndex];
  const activeLocalized = isId ? ID_STAGES[activeStage.step] : undefined;

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-[#ebebeb] pt-14 md:pt-[clamp(72px,7.7vw,148px)] pb-10 md:pb-[clamp(72px,8.1vw,156px)] overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 md:px-[var(--gutter)] mb-6 md:mb-[clamp(28px,2.9vw,56px)] flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <h2
          id="process-heading"
          className="text-[28px] md:text-[var(--heading-section)] font-normal md:font-light leading-[1.15] md:leading-[1.08] tracking-[-0.02em] md:tracking-[-0.025em] text-[#111]"
        >
          <span className="md:hidden">
            {isId ? 'Mengapa Karya Agri' : 'Why Karya Agri'}
            <br />
            Nusantara.
          </span>
          <span className="hidden md:inline">
            {isId ? 'Dari hutan hingga kontainer.' : 'From forest to container.'}
          </span>
        </h2>

        <div className="flex items-center justify-between md:justify-end gap-[clamp(14px,1.25vw,24px)]">
          <span className="font-medium md:font-mono md:font-normal tabular-nums text-[12px] md:text-[clamp(11px,0.73vw,14px)] tracking-[0.96px] md:tracking-normal text-[#5c5c5c] md:text-[#4a4a4a]">
            <span className="md:hidden">0{activeIndex + 1} / 0{total}</span>
            <span className="hidden md:inline">0{activeIndex + 1} | 0{total}</span>
          </span>

          <div className="flex items-center gap-2.5 md:gap-[clamp(8px,0.625vw,12px)]">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous stage"
              className="border-[1.25px] md:border border-[#111] rounded-full size-11 md:size-[clamp(40px,2.92vw,56px)] flex items-center justify-center cursor-pointer hover:bg-black/5 transition-colors"
            >
              <img
                src={asset('/icons/arrow-left-dark.svg')}
                alt=""
                width={20}
                height={20}
                className="size-4 md:size-[clamp(15px,1.04vw,20px)]"
              />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next stage"
              className="bg-[#111] rounded-full size-11 md:size-[clamp(40px,2.92vw,56px)] flex items-center justify-center cursor-pointer hover:bg-[#222] transition-colors"
            >
              <img
                src={asset('/icons/arrow-right-light.svg')}
                alt=""
                width={20}
                height={20}
                className="size-4 md:size-[clamp(15px,1.04vw,20px)]"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop horizontal slider */}
      <div
        className="hidden md:block pl-[var(--gutter)] overflow-hidden"
        style={{
          '--slide-w': 'clamp(640px, 70.8vw, 1360px)',
          '--slide-gap': 'clamp(16px, 1.35vw, 26px)',
        } as React.CSSProperties}
      >
        <div
          className="flex gap-[var(--slide-gap)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: `translate3d(calc(${-activeIndex} * (var(--slide-w) + var(--slide-gap))), 0, 0)`,
          }}
        >
          {PROCESS_STAGES.map((stage) => {
            const localized = isId ? ID_STAGES[stage.step] : undefined;
            const title = localized?.title ?? stage.title;
            const description = localized?.description ?? stage.description;
            return (
              <article
                key={stage.step}
                className="bg-[#f6f4ef] rounded-[16px] p-[clamp(12px,0.83vw,16px)] flex items-stretch shrink-0 w-[var(--slide-w)] h-[clamp(380px,33.85vw,650px)]"
              >
                <div className="flex flex-col justify-between pl-[clamp(10px,0.83vw,16px)] pr-[clamp(24px,2.5vw,48px)] pb-[clamp(12px,1.04vw,20px)] w-[42%] shrink-0 text-[#111]">
                  <span className="text-[clamp(76px,7.7vw,148px)] leading-none font-normal tabular-nums">
                    {stage.step}
                  </span>
                  <div className="flex flex-col gap-[clamp(12px,1.15vw,22px)]">
                    <h3 className="text-[clamp(20px,1.77vw,34px)] leading-[1.28] font-normal">
                      {title}
                    </h3>
                    <p className="text-[clamp(14.5px,1.25vw,24px)] leading-[1.38] font-normal text-[#2b2b2b]">
                      {description}
                    </p>
                  </div>
                </div>
                <div className="relative flex-1 rounded-[12px] overflow-hidden">
                  <img
                    src={stage.image}
                    alt={title}
                    width={stage.width}
                    height={stage.height}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Mobile stacked card */}
      <div className="md:hidden px-5">
        <article className="bg-white overflow-hidden w-full">
          <div className="relative h-[220px] w-full">
            <img
              src={activeStage.image}
              alt={activeStage.title}
              width={activeStage.width}
              height={activeStage.height}
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-3.5 px-6 py-7">
            <span className="font-light text-[56px] leading-none tracking-[-1.68px] text-[#111]">
              {activeStage.step}
            </span>
            <h3 className="font-medium text-[22px] leading-snug tracking-[-0.22px] text-[#111]">
              {activeLocalized?.title ?? activeStage.title}
            </h3>
            <p className="text-[15px] leading-[1.5] text-[#4a4a4a]">
              {activeLocalized?.description ?? activeStage.description}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
