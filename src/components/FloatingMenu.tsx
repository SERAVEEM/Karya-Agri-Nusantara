import { useEffect, useRef, useState } from 'react';
import { ROUTES, SITE, asset, openQuoteModal, type PageId } from '@/data/site';
import { useLang } from '@/data/i18n';

interface FloatingMenuProps {
  activePage?: PageId;
}

export default function FloatingMenu({ activePage = 'home' }: FloatingMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useLang();
  const isId = lang === 'id';
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  const navigateHome = () => {
    setIsOpen(false);
    if (activePage === 'home') {
      document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.location.href = ROUTES.home;
  };

  return (
    <div
      ref={containerRef}
      className="fixed top-4 md:top-[var(--header-top)] left-1/2 -translate-x-1/2 z-[45] w-[calc(100%-40px)] max-w-[350px] md:max-w-none md:w-[clamp(290px,22.9vw,440px)]"
    >
      {isOpen ? (
        <nav
          aria-label="Primary navigation"
          className="bg-[#111] text-white rounded-[6px] px-5 md:px-[clamp(18px,1.35vw,26px)] pb-6 md:pb-[clamp(20px,1.46vw,28px)] shadow-[0_24px_48px_rgba(0,0,0,0.32)] w-full"
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-expanded="true"
            aria-label="Close navigation menu"
            className="flex h-[54px] md:h-[var(--header-h)] items-center justify-between w-full cursor-pointer"
          >
            <span className="text-[15px] md:text-[clamp(13.5px,0.89vw,17px)] font-normal text-white">Menu</span>
            <img
              src={asset('/icons/menu-close-mobile.svg')}
              alt=""
              width={36}
              height={10}
              className="md:hidden h-[10px] w-[36px]"
            />
            <img
              src={asset('/icons/menu-close-light.svg')}
              alt=""
              width={56}
              height={12}
              className="hidden md:block w-[clamp(38px,2.92vw,56px)] h-auto"
            />
          </button>

          <div className="flex flex-col pt-2 md:pt-2.5 w-full">
            <button
              type="button"
              onClick={navigateHome}
              className="border-b border-white/16 flex gap-3 md:gap-3.5 items-center py-[18px] md:py-[clamp(16px,1.25vw,24px)] w-full text-left cursor-pointer hover:opacity-90"
            >
              {activePage === 'home' && (
                <span className="bg-white size-[6px] md:size-[7px] shrink-0" aria-hidden="true" />
              )}
              <span
                className={`text-[16px] md:text-[clamp(15px,0.94vw,18px)] ${
                  activePage === 'home'
                    ? 'font-medium text-white'
                    : 'font-normal text-white/88 hover:text-white'
                }`}
              >
                {isId ? 'Beranda' : 'Home'}
              </span>
            </button>

            <a
              href={ROUTES.products}
              onClick={() => setIsOpen(false)}
              className={`border-b border-white/16 flex gap-3 md:gap-3.5 items-center py-[18px] md:py-[clamp(16px,1.25vw,24px)] w-full text-left text-[16px] md:text-[clamp(15px,0.94vw,18px)] transition-colors ${
                activePage === 'products'
                  ? 'font-medium text-white'
                  : 'text-white/88 hover:text-white'
              }`}
            >
              {activePage === 'products' && (
                <span className="bg-white size-[6px] md:size-[7px] shrink-0" aria-hidden="true" />
              )}
              <span>{isId ? 'Produk' : 'Products'}</span>
            </a>

            <a
              href={ROUTES.about}
              onClick={() => setIsOpen(false)}
              className={`border-b border-white/16 flex gap-3 md:gap-3.5 items-center py-[18px] md:py-[clamp(16px,1.25vw,24px)] w-full text-left text-[16px] md:text-[clamp(15px,0.94vw,18px)] transition-colors ${
                activePage === 'about'
                  ? 'font-medium text-white'
                  : 'text-white/88 hover:text-white'
              }`}
            >
              {activePage === 'about' && (
                <span className="bg-white size-[6px] md:size-[7px] shrink-0" aria-hidden="true" />
              )}
              <span>{isId ? 'Tentang Kami' : 'About Us'}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                openQuoteModal();
              }}
              className="flex md:hidden border-b border-white/16 items-center py-[18px] w-full text-left text-[16px] text-white/88 hover:text-white cursor-pointer"
            >
              {isId ? 'Minta Penawaran' : 'Request a Quote'}
            </button>
          </div>

          <div className="flex items-end justify-between gap-4 pt-5 md:pt-[clamp(18px,1.25vw,24px)]">
            <div className="flex flex-col gap-2 md:gap-2.5">
              <a
                href={SITE.mailtoUrl}
                className="py-1 text-[13px] md:text-[clamp(12px,0.73vw,14px)] text-white/78 hover:text-white transition-colors w-fit"
              >
                {SITE.email} {'\u2197'}
              </a>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 text-[13px] md:text-[clamp(12px,0.73vw,14px)] text-white/78 hover:text-white transition-colors w-fit"
              >
                {SITE.phoneDisplay} {'\u2197'}
              </a>
            </div>

            <div
              role="group"
              aria-label="Language"
              className="md:hidden inline-flex items-center gap-0.5 rounded-[6px] border border-white/20 bg-white/10 p-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={!isId}
                className={`px-2 py-1 rounded-[4px] text-[11px] tracking-[0.04em] cursor-pointer transition-colors ${
                  !isId ? 'bg-white text-[#111] font-medium' : 'text-white/75'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('id')}
                aria-pressed={isId}
                className={`px-2 py-1 rounded-[4px] text-[11px] tracking-[0.04em] cursor-pointer transition-colors ${
                  isId ? 'bg-white text-[#111] font-medium' : 'text-white/75'
                }`}
              >
                ID
              </button>
            </div>
          </div>
        </nav>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-expanded="false"
          aria-label="Open navigation menu"
          className="bg-white border border-[#e5e0d8] rounded-[6px] flex h-[54px] md:h-[var(--header-h)] items-center justify-between px-[18px] md:px-[clamp(18px,1.35vw,26px)] w-full cursor-pointer shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:border-[#cfc8bc] transition-colors"
        >
          <img
            src={asset('/images/kan-emblem.webp')}
            alt={SITE.shortName}
            width={320}
            height={226}
            className="md:hidden h-[34px] w-[44px] object-contain"
          />
          <span className="hidden md:inline text-[clamp(13.5px,0.89vw,17px)] font-normal text-[#111]">Menu</span>

          <span className="flex items-center gap-3 md:gap-0">
            <span className="md:hidden text-[15px] font-normal text-[#111]">Menu</span>
            <img
              src={asset('/icons/menu-bars-mobile.svg')}
              alt=""
              width={36}
              height={9}
              className="md:hidden h-[9px] w-[36px]"
            />
            <img
              src={asset('/icons/menu-bars-dark.svg')}
              alt=""
              width={56}
              height={10}
              className="hidden md:block w-[clamp(38px,2.92vw,56px)] h-auto"
            />
          </span>
        </button>
      )}
    </div>
  );
}
