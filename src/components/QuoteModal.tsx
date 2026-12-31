import { useEffect, useState } from 'react';
import { QUOTE_EVENT, SITE, TIMBER_LINES, asset, type TimberProductName } from '@/data/site';
import { useLang } from '@/data/i18n';

export default function QuoteModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [lang] = useLang();
  const isId = lang === 'id';
  const [company, setCompany] = useState('');
  const [destination, setDestination] = useState('');
  const [product, setProduct] = useState<TimberProductName>(TIMBER_LINES[0].title);
  const [volume, setVolume] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const custom = event as CustomEvent<{ product?: TimberProductName }>;
      if (custom.detail?.product) {
        setProduct(custom.detail.product);
      }
      setStatusMessage('');
      setIsOpen(true);
    };

    window.addEventListener(QUOTE_EVENT, handleOpen);
    return () => window.removeEventListener(QUOTE_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const summaryLines = [
    `Product Line: ${product}`,
    `Company / Buyer: ${company.trim() || 'Not specified'}`,
    `Destination Port & Country: ${destination.trim() || 'Not specified'}`,
    `Estimated Volume & Specs: ${volume.trim() || 'Not specified'}`,
  ].join('\n');

  const handleSendEmail = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Quote Request — ${product}`);
    const body = encodeURIComponent(
      `Hello CV. Karya Agri Nusantara,\n\nI would like to request pricing for:\n${summaryLines}\n\nThank you.`
    );
    setStatusMessage('Opening your email client...');
    window.location.href = `${SITE.mailtoUrl}?subject=${subject}&body=${body}`;
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello CV. Karya Agri Nusantara, I would like to request container pricing:\n${summaryLines}`
    );
    window.open(
      `${SITE.whatsappUrl}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false);
      }}
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-5 overflow-y-auto"
    >
      <div className="bg-[#ebebeb] md:bg-[#f6f4ef] border border-[#dad5c9] rounded-[6px] md:rounded-[4px] shadow-[0_32px_64px_rgba(18,28,24,0.28)] w-full max-w-[350px] md:max-w-[clamp(500px,35.4vw,680px)] p-6 md:p-[clamp(28px,2.5vw,48px)] flex flex-col gap-[18px] md:gap-[clamp(20px,1.67vw,32px)]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5 md:gap-2.5">
            <span className="md:hidden font-medium text-[10px] tracking-[0.8px] text-[#5c5c5c]">
              {isId ? 'MEJA PABRIK LANGSUNG · INDONESIA' : 'DIRECT MILL DESK · INDONESIA'}
            </span>
            <span className="hidden md:inline font-mono font-medium text-[11px] tracking-[1.1px] text-[#9e6b43]">
              {isId ? 'MEJA PABRIK LANGSUNG · PENAWARAN' : 'DIRECT MILL DESK · QUOTE INQUIRY'}
            </span>
            <h2
              id="quote-modal-title"
              className="font-medium md:font-light text-[24px] md:text-[clamp(26px,1.88vw,36px)] leading-tight tracking-[-0.48px] md:tracking-[-0.72px] text-[#111]"
            >
              {isId ? 'Minta penawaran harga kontainer.' : 'Request container pricing.'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close quote modal"
            className="bg-white md:bg-transparent border border-[#dad5c9] rounded-full size-9 md:size-[clamp(36px,2.3vw,44px)] flex items-center justify-center shrink-0 cursor-pointer hover:border-[#111] transition-colors"
          >
            <img
              src={asset('/icons/modal-close-dark.svg')}
              alt=""
              width={18}
              height={18}
              className="size-[14px] md:size-[18px]"
            />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSendEmail} className="flex flex-col gap-[18px] md:gap-[22px]">
          <label htmlFor="quote-company" className="flex flex-col gap-1.5 md:gap-2 md:border-b md:border-[#dad5c9] md:pb-3.5">
            <span className="font-medium md:font-mono md:font-normal text-[10px] tracking-[0.8px] md:tracking-[1px] text-[#5c5c5c] md:text-[#737373]">
              {isId ? 'NAMA PERUSAHAAN / PEMBELI' : 'COMPANY / BUYER NAME'}
            </span>
            <input
              id="quote-company"
              name="company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={isId ? 'PT / Pembeli Logistik' : 'PT / Global Logistics Buyer'}
              className="bg-white md:bg-transparent border border-[#dad5c9] md:border-0 px-3.5 py-3 md:p-0 text-[14px] md:text-[16px] text-[#111] placeholder:text-[#737373] focus:outline-none"
            />
          </label>

          <label htmlFor="quote-destination" className="flex flex-col gap-1.5 md:gap-2 md:border-b md:border-[#dad5c9] md:pb-3.5">
            <span className="font-medium md:font-mono md:font-normal text-[10px] tracking-[0.8px] md:tracking-[1px] text-[#5c5c5c] md:text-[#737373]">
              {isId ? 'PELABUHAN & NEGARA TUJUAN' : 'DESTINATION PORT & COUNTRY'}
            </span>
            <input
              id="quote-destination"
              name="destination"
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Rotterdam, NL · CIF / FOB"
              className="bg-white md:bg-transparent border border-[#dad5c9] md:border-0 px-3.5 py-3 md:p-0 text-[14px] md:text-[16px] text-[#111] placeholder:text-[#737373] focus:outline-none"
            />
          </label>

          <div className="flex flex-col gap-2 md:gap-3">
            <span className="font-medium md:font-mono md:font-normal text-[10px] tracking-[0.8px] md:tracking-[1px] text-[#5c5c5c] md:text-[#737373]">
              {isId ? 'LINI PRODUK KAYU' : 'TIMBER PRODUCT LINE'}
            </span>
            <div className="flex flex-wrap gap-2">
              {TIMBER_LINES.map((line) => {
                const selected = product === line.title;
                return (
                  <button
                    key={line.id}
                    type="button"
                    onClick={() => setProduct(line.title)}
                    className={`rounded-full px-3 py-2 md:px-4 md:py-2.5 text-[12px] md:text-[14px] leading-[18px] cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[#111] text-white font-medium border border-[#111]'
                        : 'bg-white md:bg-[#f6f4ef] border border-[#dad5c9] text-[#111] md:text-[#4a4a4a] hover:border-[#111]'
                    }`}
                  >
                    {line.title}
                  </button>
                );
              })}
            </div>
          </div>

          <label htmlFor="quote-volume" className="flex flex-col gap-1.5 md:gap-2 md:border-b md:border-[#dad5c9] md:pb-3.5">
            <span className="font-medium md:font-mono md:font-normal text-[10px] tracking-[0.8px] md:tracking-[1px] text-[#5c5c5c] md:text-[#737373]">
              {isId ? 'ESTIMASI VOLUME & SPESIFIKASI' : 'ESTIMATED VOLUME & SPECS'}
            </span>
            <input
              id="quote-volume"
              name="volume"
              type="text"
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
              placeholder={isId ? '2 x 40ft HC FCL · Dimensi Kustom' : '2 x 40ft HC FCL · Custom Dimensions'}
              className="bg-white md:bg-transparent border border-[#dad5c9] md:border-0 px-3.5 py-3 md:p-0 text-[14px] md:text-[16px] text-[#111] placeholder:text-[#737373] focus:outline-none"
            />
          </label>

          {statusMessage && (
            <p className="text-[13px] text-[#145035] font-medium" role="status">
              {statusMessage}
            </p>
          )}

          {/* Actions */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 md:gap-4 pt-1 md:pt-3">
            <button
              type="submit"
              className="bg-[#111] text-[#f6f4ef] md:rounded-full h-12 md:h-auto md:px-7 md:py-4 flex items-center justify-center gap-3 text-[14px] md:text-[15px] font-medium cursor-pointer hover:bg-[#222] transition-colors"
            >
              <span>{isId ? 'Kirim Permintaan Penawaran' : 'Send Quote Request'}</span>
              <img
                src={asset('/icons/arrow-quote-light.svg')}
                alt=""
                width={16}
                height={16}
                className="hidden md:block size-4"
              />
            </button>

            <button
              type="button"
              onClick={handleWhatsApp}
              className="bg-white border border-[#111] h-11 md:h-auto md:bg-transparent md:border-0 text-[#111] text-[13px] md:text-[14px] font-medium md:underline md:underline-offset-4 flex items-center justify-center cursor-pointer hover:opacity-75 transition-opacity"
            >
              <span className="md:hidden">WhatsApp · {SITE.phoneDisplay}</span>
              <span className="hidden md:inline">{isId ? 'WhatsApp Meja Pabrik' : 'WhatsApp Mill Desk'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
