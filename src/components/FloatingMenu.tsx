import { useEffect, useRef, useState } from 'react';
import { ROUTES, SITE, asset, type PageId } from '@/data/site';
import { useLang } from '@/data/i18n';

interface FloatingMenuProps {
  activePage?: PageId;
  darkHero?: boolean;
}

function MailIcon({ className = 'size-4 shrink-0' }: { className?: string }) {
  return (
    <svg viewBox="0 0 22 22" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5.04167 4.58333H16.9583C18.224 4.58333 19.25 5.60935 19.25 6.875V15.125C19.25 16.3907 18.224 17.4167 16.9583 17.4167H5.04167C3.77601 17.4167 2.75 16.3907 2.75 15.125V6.875C2.75 5.60935 3.77601 4.58333 5.04167 4.58333Z"
        stroke="currentColor"
        strokeWidth={1.55}
      />
      <path
        d="M3.66667 6.41667L11 11.9167L18.3333 6.41667"
        stroke="currentColor"
        strokeWidth={1.55}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon({ className = 'size-4 shrink-0' }: { className?: string }) {
  return (
    <svg viewBox="-2 -2 28 28" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export default function FloatingMenu({ activePage = 'home', darkHero = false }: FloatingMenuProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileContactOpen, setMobileContactOpen] = useState(false);
  const [lang, setLang] = useLang();
  const isId = lang === 'id';
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafPending = false;
    const syncScroll = () => {
      rafPending = false;
      setScrolled(window.scrollY > 40);
    };
    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(syncScroll);
    };
    syncScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !langOpen && !contactOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setLangOpen(false);
        setContactOpen(false);
        setMobileContactOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
        setLangOpen(false);
        setContactOpen(false);
        setMobileContactOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen, langOpen, contactOpen]);

  const isLightOnDark = darkHero && !scrolled;

  const navigateHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    setLangOpen(false);
    setContactOpen(false);
    setMobileContactOpen(false);
    if (activePage === 'home') {
      event.preventDefault();
      document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        setLangOpen(false);
        setContactOpen(false);
      } else {
        setMobileContactOpen(false);
      }
      return next;
    });
  };

  const toggleLang = () => {
    setLangOpen((prev) => {
      const next = !prev;
      if (next) {
        setMenuOpen(false);
        setContactOpen(false);
      }
      return next;
    });
  };

  const toggleContact = () => {
    setContactOpen((prev) => {
      const next = !prev;
      if (next) {
        setLangOpen(false);
        setMenuOpen(false);
      }
      return next;
    });
  };

  const selectLang = (next: 'en' | 'id') => {
    setLang(next);
    setLangOpen(false);
  };

  const navLinkClass = (isActive: boolean) =>
    `text-[clamp(14px,0.89vw,17px)] tracking-[-0.01em] transition-colors cursor-pointer whitespace-nowrap ${isActive
      ? isLightOnDark
        ? 'text-white font-medium'
        : 'text-[#145035] font-medium'
      : isLightOnDark
        ? 'text-white/78 hover:text-white font-normal'
        : 'text-[#111]/82 hover:text-[#111] font-normal'
    }`;

  const popoverClass = isLightOnDark
    ? 'bg-[#111]/95 border border-white/18 shadow-[0_14px_32px_rgba(0,0,0,0.38)]'
    : 'bg-white/96 border border-black/10 shadow-[0_14px_32px_rgba(0,0,0,0.12)]';

  const contactItemClass = `w-full rounded-[6px] px-3 py-2 flex items-center justify-between gap-3 text-[13.5px] font-normal transition-colors ${isLightOnDark
    ? 'text-white/88 hover:text-white hover:bg-white/10'
    : 'text-[#2b2b2b] hover:text-[#145035] hover:bg-[#f6f4ef]'
    }`;

  return (
    <div
      ref={containerRef}
      className={`fixed top-0 inset-x-0 z-[45] pointer-events-none transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled
        ? 'px-4 pt-3 md:px-6 md:pt-5'
        : 'px-4 pt-3.5 md:px-[var(--gutter)] md:pt-[clamp(18px,1.77vw,34px)]'
        }`}
    >
      <div
        className={`pointer-events-auto mx-auto w-full flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] transition-[max-width,height,padding,background-color,border-color,box-shadow,border-radius] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled
          ? 'max-w-[860px] h-[56px] md:h-[64px] rounded-full bg-white/74 backdrop-blur-[24px] border border-white/65 shadow-[0_14px_36px_rgba(0,0,0,0.14)] px-4 md:pl-6 md:pr-4'
          : 'max-w-[1764px] h-[56px] md:h-[clamp(56px,4.06vw,78px)] rounded-full bg-transparent border border-transparent shadow-none px-1 md:px-0'
          }`}
      >
        {/* Left: Transparent Logo */}
        <a
          href={ROUTES.home}
          onClick={navigateHome}
          aria-label={`${SITE.shortName} Home`}
          className="inline-flex items-center justify-self-start shrink-0"
        >
          <img
            src={asset('/favicon-192x192.png')}
            alt={SITE.shortName}
            width={192}
            height={192}
            className={`object-contain transition-all duration-300 hover:scale-[1.04] ${scrolled
              ? 'h-[34px] w-[34px] md:h-[38px] md:w-[38px]'
              : 'h-[36px] w-[36px] md:h-[clamp(42px,3.2vw,60px)] md:w-[clamp(42px,3.2vw,60px)]'
              }`}
          />
        </a>

        {/* Center (Desktop): 4 Links with Contact Dropdown */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center justify-center transition-[gap] duration-300 ${scrolled ? 'md:gap-8' : 'md:gap-[clamp(28px,2.4vw,46px)]'
            }`}
        >
          <a href={ROUTES.home} onClick={navigateHome} className={navLinkClass(activePage === 'home')}>
            {isId ? 'Beranda' : 'Home'}
          </a>
          <a href={ROUTES.products} className={navLinkClass(activePage === 'products')}>
            {isId ? 'Produk' : 'Products'}
          </a>
          <a href={ROUTES.about} className={navLinkClass(activePage === 'about')}>
            {isId ? 'Tentang Kami' : 'About Us'}
          </a>

          <div className="relative">
            <button
              type="button"
              onClick={toggleContact}
              aria-expanded={contactOpen}
              aria-haspopup="menu"
              className={`${navLinkClass(contactOpen)} inline-flex items-center gap-1.5`}
            >
              <span>{isId ? 'Kontak' : 'Contact'}</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`size-3 shrink-0 transition-transform duration-200 ${contactOpen ? 'rotate-180' : ''}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {contactOpen && (
              <div
                role="menu"
                aria-label="Contact options"
                className={`absolute left-1/2 -translate-x-1/2 top-[calc(100%+14px)] min-w-[184px] rounded-[10px] p-1.5 backdrop-blur-[14px] z-50 ${popoverClass}`}
              >
                <a
                  role="menuitem"
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setContactOpen(false)}
                  className={contactItemClass}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <WhatsAppIcon className="size-4 shrink-0" />
                    <span>WhatsApp</span>
                  </span>
                  <span className="text-[11px] opacity-55">{'\u2197'}</span>
                </a>
                <a
                  role="menuitem"
                  href={SITE.mailtoUrl}
                  onClick={() => setContactOpen(false)}
                  className={contactItemClass}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MailIcon className="size-4 shrink-0" />
                    <span>Email</span>
                  </span>
                  <span className="text-[11px] opacity-55">{'\u2197'}</span>
                </a>
              </div>
            )}
          </div>
        </nav>

        {/* Right (Desktop): Language Switcher */}
        <div className="hidden md:flex justify-self-end relative">
          <button
            type="button"
            onClick={toggleLang}
            aria-expanded={langOpen}
            aria-haspopup="listbox"
            aria-label="Select language"
            className={`rounded-full inline-flex items-center gap-2 cursor-pointer transition-colors tracking-[0.03em] font-medium ${isLightOnDark
              ? 'bg-black/28 hover:bg-black/40 border border-white/30 hover:border-white/50 text-white backdrop-blur-[8px] px-4 py-2 text-[clamp(13px,0.78vw,15px)]'
              : 'bg-black/[0.05] hover:bg-black/[0.09] border border-black/[0.14] text-[#111] px-3.5 py-2 text-[clamp(12.5px,0.73vw,14px)]'
              }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.7}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-[15px] shrink-0"
            >
              <circle cx="12" cy="12" r="9.5" />
              <path d="M2.5 12h19M12 2.5a14 14 0 0 1 0 19M12 2.5a14 14 0 0 0 0 19" />
            </svg>
            <span>{lang.toUpperCase()}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className={`size-3 shrink-0 transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {langOpen && (
            <div
              role="listbox"
              aria-label="Available languages"
              className={`absolute right-0 top-[calc(100%+10px)] min-w-[168px] rounded-[10px] p-1.5 backdrop-blur-[14px] z-50 ${popoverClass}`}
            >
              <button
                type="button"
                role="option"
                aria-selected={!isId}
                onClick={() => selectLang('en')}
                className={`w-full rounded-[6px] px-3 py-2 flex items-center justify-between gap-3 text-[13.5px] cursor-pointer transition-colors ${!isId
                  ? isLightOnDark
                    ? 'bg-white/14 text-white font-medium'
                    : 'bg-[#f6f4ef] text-[#145035] font-medium'
                  : isLightOnDark
                    ? 'text-white/78 hover:text-white hover:bg-white/8'
                    : 'text-[#4a4a4a] hover:text-[#111] hover:bg-[#f6f4ef]/60'
                  }`}
              >
                <span>English</span>
                <span className="text-[11px] opacity-65 tracking-[0.04em]">EN</span>
              </button>
              <button
                type="button"
                role="option"
                aria-selected={isId}
                onClick={() => selectLang('id')}
                className={`w-full rounded-[6px] px-3 py-2 flex items-center justify-between gap-3 text-[13.5px] cursor-pointer transition-colors ${isId
                  ? isLightOnDark
                    ? 'bg-white/14 text-white font-medium'
                    : 'bg-[#f6f4ef] text-[#145035] font-medium'
                  : isLightOnDark
                    ? 'text-white/78 hover:text-white hover:bg-white/8'
                    : 'text-[#4a4a4a] hover:text-[#111] hover:bg-[#f6f4ef]/60'
                  }`}
              >
                <span>Indonesia</span>
                <span className="text-[11px] opacity-65 tracking-[0.04em]">ID</span>
              </button>
            </div>
          )}
        </div>

        {/* Right (Mobile): Hamburger / Close Button */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`flex md:hidden size-10 rounded-full items-center justify-center cursor-pointer transition-colors shrink-0 ${isLightOnDark
            ? 'text-white bg-black/25 border border-white/25 backdrop-blur-sm'
            : 'text-[#111] hover:bg-black/5'
            }`}
        >
          {menuOpen ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              aria-hidden="true"
              className="size-5"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              aria-hidden="true"
              className="size-5"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Navigation Panel */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto md:hidden mt-2.5 w-full rounded-[16px] bg-[#111]/95 backdrop-blur-xl border border-white/15 text-white px-5 pt-2 pb-5 shadow-[0_24px_48px_rgba(0,0,0,0.35)]"
        >
          <div className="flex flex-col w-full">
            <a
              href={ROUTES.home}
              onClick={navigateHome}
              className="border-b border-white/16 flex gap-3 items-center py-[16px] w-full text-left hover:opacity-90"
            >
              {activePage === 'home' && (
                <span className="bg-white size-[6px] shrink-0" aria-hidden="true" />
              )}
              <span
                className={`text-[16px] ${activePage === 'home' ? 'font-medium text-white' : 'font-normal text-white/88'
                  }`}
              >
                {isId ? 'Beranda' : 'Home'}
              </span>
            </a>

            <a
              href={ROUTES.products}
              onClick={() => setMenuOpen(false)}
              className={`border-b border-white/16 flex gap-3 items-center py-[16px] w-full text-left text-[16px] transition-colors ${activePage === 'products'
                ? 'font-medium text-white'
                : 'text-white/88 hover:text-white'
                }`}
            >
              {activePage === 'products' && (
                <span className="bg-white size-[6px] shrink-0" aria-hidden="true" />
              )}
              <span>{isId ? 'Produk' : 'Products'}</span>
            </a>

            <a
              href={ROUTES.about}
              onClick={() => setMenuOpen(false)}
              className={`border-b border-white/16 flex gap-3 items-center py-[16px] w-full text-left text-[16px] transition-colors ${activePage === 'about'
                ? 'font-medium text-white'
                : 'text-white/88 hover:text-white'
                }`}
            >
              {activePage === 'about' && (
                <span className="bg-white size-[6px] shrink-0" aria-hidden="true" />
              )}
              <span>{isId ? 'Tentang Kami' : 'About Us'}</span>
            </a>

            <div className="border-b border-white/16">
              <button
                type="button"
                onClick={() => setMobileContactOpen((prev) => !prev)}
                aria-expanded={mobileContactOpen}
                className="flex items-center justify-between py-[16px] w-full text-left text-[16px] text-white/88 hover:text-white cursor-pointer"
              >
                <span>{isId ? 'Kontak' : 'Contact'}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className={`size-4 shrink-0 transition-transform duration-200 ${mobileContactOpen ? 'rotate-180' : ''}`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {mobileContactOpen && (
                <div className="flex flex-col gap-1 pb-3.5 pl-1">
                  <a
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setMenuOpen(false);
                      setMobileContactOpen(false);
                    }}
                    className="flex items-center justify-between rounded-[8px] px-3 py-2.5 text-[14.5px] text-white/90 hover:bg-white/10 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <WhatsAppIcon className="size-4 shrink-0" />
                      <span>WhatsApp</span>
                    </span>
                    <span className="text-[11px] opacity-60">{'\u2197'}</span>
                  </a>
                  <a
                    href={SITE.mailtoUrl}
                    onClick={() => {
                      setMenuOpen(false);
                      setMobileContactOpen(false);
                    }}
                    className="flex items-center justify-between rounded-[8px] px-3 py-2.5 text-[14.5px] text-white/90 hover:bg-white/10 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <MailIcon className="size-4 shrink-0" />
                      <span>Email</span>
                    </span>
                    <span className="text-[11px] opacity-60">{'\u2197'}</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-end justify-between gap-4 pt-4">
            <div className="flex flex-col gap-1.5">
              <a
                href={SITE.mailtoUrl}
                className="py-1 text-[13px] text-white/78 hover:text-white transition-colors w-fit"
              >
                {SITE.email} {'\u2197'}
              </a>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 text-[13px] text-white/78 hover:text-white transition-colors w-fit"
              >
                {SITE.phoneDisplay} {'\u2197'}
              </a>
            </div>

            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center gap-0.5 rounded-[6px] border border-white/20 bg-white/10 p-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={!isId}
                className={`px-2 py-1 rounded-[4px] text-[11px] tracking-[0.04em] cursor-pointer transition-colors ${!isId ? 'bg-white text-[#111] font-medium' : 'text-white/75'
                  }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('id')}
                aria-pressed={isId}
                className={`px-2 py-1 rounded-[4px] text-[11px] tracking-[0.04em] cursor-pointer transition-colors ${isId ? 'bg-white text-[#111] font-medium' : 'text-white/75'
                  }`}
              >
                ID
              </button>
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}
