import { useEffect, useState } from 'react';

export type Lang = 'en' | 'id';

export const LANG_STORAGE_KEY = 'kan-lang';
export const LANG_EVENT = 'kan:lang-change';

export const ID_COPY: Record<string, string> = {
  // Header & Nav
  'nav.home': 'Beranda',
  'nav.products': 'Produk',
  'nav.about': 'Tentang Kami',
  'nav.contact': 'Kontak',
  'nav.quote': 'Minta Penawaran',
  'nav.catalog': 'Katalog',

  // Hero
  'hero.line1': 'Kami menata ekspor kayu presisi,',
  'hero.line2': 'diolah siap kirim ke pasar global',
  'hero.subline':
    'Menghubungkan sumber daya kayu Indonesia ke dunia — memasok serutan kayu, serbuk gergaji (sawdust), pelet biomassa, dan palet kayu kelas ekspor untuk pembeli industri global.',
  'hero.cta': 'Semua Produk Kami',

  // Monograph
  'monograph.storyLink': 'Baca kisah pabrik kami',
  'monograph.meta': '04 LINI KAYU EKSPOR | INDONESIA',
  'monograph.heading':
    'Satu fasilitas pengolahan kayu terkontrol di Indonesia, dirancang untuk pasokan global yang konsisten.',
  'monograph.p1':
    'CV. Karya Agri Nusantara adalah perusahaan produk kayu Indonesia yang berfokus pada Wood Shavings, Sawdust, Wood Pellets, dan Wood Pallets. Kami menghubungkan sumber daya kayu Indonesia ke pasar domestik maupun internasional lewat pengadaan tepercaya dan kemitraan profesional.',
  'monograph.p2':
    'Kami berfokus menyediakan produk berbasis kayu untuk kebutuhan industri dan komersial. Dengan komitmen pada kerja sama jangka panjang, kami menjaga pasokan yang andal, komunikasi konsisten, dan solusi sesuai spesifikasi setiap pelanggan.',

  // Direct Contact
  'contact.heading': 'Kami siap merencanakan pengiriman Anda berikutnya.',
  'contact.mLine1': 'Kami siap merencanakan',
  'contact.mLine2': 'pengiriman Anda berikutnya.',
  'contact.body':
    'Terbuka untuk mendiskusikan spesifikasi produk, kuantitas, dan kebutuhan pasokan untuk pasar domestik maupun internasional. Membawa sumber daya kayu Indonesia ke dunia.',
  'contact.cta': 'Minta Penawaran',

  // Footer
  'footer.description':
    'Menghubungkan sumber daya kayu Indonesia dengan pasar domestik dan internasional melalui pengadaan tepercaya, kemitraan profesional, dan solusi pasokan yang berorientasi pada pelanggan.',
  'footer.sitemap': 'Peta Situs',
  'footer.product': 'Produk',
  'footer.products': 'Produk',
  'footer.location': 'Lokasi',
  'footer.copyright': '© 2026 Karya Agri Nusantara. Hak Cipta Dilindungi.',

  // Catalog & Custom Spec
  'catalog.eyebrow': 'KATALOG KAYU EKSPOR · INDONESIA',
  'catalog.title': 'Lini kayu diolah untuk pengiriman global.',
  'catalog.lead':
    'Produk berbasis kayu Indonesia untuk kebutuhan industri dan komersial, menghubungkan sumber daya kehutanan ke pembeli global.',
  'customSpec.eyebrow': 'PRODUKSI KHUSUS & LINI BARU',
  'customSpec.title': 'Butuh dimensi khusus atau spesifikasi kontainer tertentu?',
  'customSpec.body':
    'Terbuka mendiskusikan spesifikasi produk, grade Fine atau Medium, jumlah pesanan, dan kebutuhan pasokan sesuai operasional industri Anda.',
  'customSpec.cta': 'Minta Spesifikasi Khusus',

  // About Us
  'about.label': 'Tentang Kami',
  'about.heading': 'Menghubungkan Sumber Daya Kayu Indonesia ke Dunia',
  'about.p1':
    'Perusahaan perdagangan dan pasokan berbasis di Indonesia yang berfokus pada produk kayu. Kami berkomitmen menghubungkan sumber daya kayu Indonesia ke pasar domestik maupun internasional lewat pengadaan andal, kemitraan profesional, dan solusi pasokan yang berorientasi pada pelanggan.',
  'about.p2': 'CV Karya Agri Nusantara',
  'about.f0.heading': 'Produk Kami',
  'about.f0.p1':
    'Kami berfokus pada perdagangan dan penyediaan produk kayu, meliputi wood shavings, sawdust, wood pellets, dan wood pallets.',
  'about.f0.p2':
    'Bekerja erat bersama pemasok dan produsen lokal, kami menghubungkan bisnis Anda dengan material berkualitas serta pasokan yang dapat diandalkan.',
  'about.f1.heading': 'Komitmen Kami',
  'about.f1.p1':
    'Setiap pembeli memiliki kebutuhan spesifikasi, volume pesanan, dan jadwal pengiriman yang berbeda. Alih-alih terpaku pada satu standar kaku, kami berkoordinasi langsung dengan tim Anda untuk menyelaraskan grading, harga, dan waktu kirim.',
  'about.f1.p2':
    'Di balik setiap pengiriman terdapat kerja sama erat dengan produsen tepercaya di Indonesia, berlandaskan komunikasi terbuka, mutu stabil, dan pasokan jangka panjang yang terencana.',
  'about.vision.eyebrow': 'VISI KAMI',
  'about.vision.headline':
    'Menjadi mitra pasokan dan perdagangan produk kayu Indonesia yang tepercaya untuk pasar domestik dan global.',
  'about.vision.subline':
    'Menghubungkan sumber daya kayu lokal dengan perdagangan industri yang andal sekaligus mendorong pertumbuhan jangka panjang industri kayu Indonesia.',
  'about.vision.tag0': 'Sumber Daya Indonesia',
  'about.vision.tag1': 'Domestik & Ekspor',
  'about.vision.tag2': 'Pertumbuhan Industri',
  'about.mission.heading': 'Misi Kami',
  'about.mission.0.title': 'Menghubungkan Pasar',
  'about.mission.0.desc':
    'Menghubungkan pemasok dan produsen kayu Indonesia secara langsung dengan pembeli domestik dan internasional.',
  'about.mission.1.title': 'Solusi Pasokan Andal',
  'about.mission.1.desc':
    'Menyediakan pengadaan tepercaya yang disesuaikan dengan spesifikasi produk dan kebutuhan volume tiap pelanggan.',
  'about.mission.2.title': 'Kemitraan Jangka Panjang',
  'about.mission.2.desc':
    'Membangun hubungan profesional yang transparan berlandaskan kepercayaan bersama dan konsistensi.',
  'about.mission.3.title': 'Peluang Pasar Baru',
  'about.mission.3.desc':
    'Memperluas jangkauan pasar domestik dan ekspor untuk produk industri berbasis kayu Indonesia.',
  'about.mission.4.title': 'Pemanfaatan Bertanggung Jawab',
  'about.mission.4.desc':
    'Mengolah hasil samping pemrosesan kayu menjadi pasokan bernilai tinggi lewat pengadaan yang efisien.',
  'about.gallery.heading': 'Galeri Kami',
  'about.globalReach.heading': 'Jangkauan Global',

  // Product Detail
  'pd.applications': 'Aplikasi',
  'pd.supplyFeatures': 'Pasokan & Fitur',
  'pd.specs': 'Spesifikasi Teknis',
  'pd.contact': 'Hubungi Kami',

  'pd.wood-shavings.app.0': 'Alas Hewan & Peternakan',
  'pd.wood-shavings.app.1': 'Aplikasi Industri',
  'pd.wood-shavings.app.2': 'Kebutuhan & Bahan Bakar Biomassa',
  'pd.wood-shavings.feat.0': '100% Material Kayu Mahoni',
  'pd.wood-shavings.feat.1': 'Grade Ayakan Fine & Medium',
  'pd.wood-shavings.feat.2': 'Bal Terkompresi · Ekspor FCL',
  'pd.wood-shavings.spec.0.label': 'Bahan Baku',
  'pd.wood-shavings.spec.0.val': '100% Kayu Mahoni Indonesia',
  'pd.wood-shavings.spec.1.label': 'Pilihan Grade',
  'pd.wood-shavings.spec.1.val': 'Fine & Medium (Rendah Debu)',
  'pd.wood-shavings.spec.2.label': 'Kadar Air',
  'pd.wood-shavings.spec.2.val': '< 15% Kiln-Dried',
  'pd.wood-shavings.spec.3.label': 'Kemasan',
  'pd.wood-shavings.spec.3.val': 'Bal Terkompresi / Curah FCL',
  'pd.wood-shavings.spec.4.label': 'Sertifikasi',
  'pd.wood-shavings.spec.4.val': 'Terverifikasi Legal SVLK',

  'pd.sawdust.app.0': 'Bahan Bakar Biomassa & Briket',
  'pd.sawdust.app.1': 'Manufaktur Berbasis Kayu',
  'pd.sawdust.app.2': 'Bahan Baku Papan Komposit & Pelet',
  'pd.sawdust.feat.0': 'Hasil Samping Ayakan Halus',
  'pd.sawdust.feat.1': 'Kadar Air Kering Konsisten',
  'pd.sawdust.feat.2': 'Jumbo Bag atau Kontainer Curah',
  'pd.sawdust.spec.0.label': 'Bahan Baku',
  'pd.sawdust.spec.0.val': '100% Kayu Keras Indonesia',
  'pd.sawdust.spec.1.label': 'Ukuran Partikel',
  'pd.sawdust.spec.1.val': '1–5 mm Ayakan Halus',
  'pd.sawdust.spec.2.label': 'Kadar Air',
  'pd.sawdust.spec.2.val': '< 15% Kiln-Dried',
  'pd.sawdust.spec.3.label': 'Kemasan',
  'pd.sawdust.spec.3.val': 'Jumbo Bag / Curah FCL',
  'pd.sawdust.spec.4.label': 'Sertifikasi',
  'pd.sawdust.spec.4.val': 'Terverifikasi Legal SVLK',

  'pd.wood-pellets.app.0': 'Boiler Uap Industri',
  'pd.wood-pellets.app.1': 'Sistem Pemanas Komersial',
  'pd.wood-pellets.app.2': 'Pembangkit & Energi Biomassa',
  'pd.wood-pellets.feat.0': 'Kalori Tinggi · Kadar Abu Rendah',
  'pd.wood-pellets.feat.1': 'Kayu Olahan Terkompresi',
  'pd.wood-pellets.feat.2': 'Jumbo Bag atau Curah FCL',
  'pd.wood-pellets.spec.0.label': 'Bahan Baku',
  'pd.wood-pellets.spec.0.val': '100% Kayu Keras Indonesia',
  'pd.wood-pellets.spec.1.label': 'Diameter',
  'pd.wood-pellets.spec.1.val': '6 mm / 8 mm',
  'pd.wood-pellets.spec.2.label': 'Kadar Abu',
  'pd.wood-pellets.spec.2.val': '< 1.5%',
  'pd.wood-pellets.spec.3.label': 'Kadar Air',
  'pd.wood-pellets.spec.3.val': '< 10%',
  'pd.wood-pellets.spec.4.label': 'Kemasan',
  'pd.wood-pellets.spec.4.val': 'Jumbo Bag / Curah FCL',
  'pd.wood-pellets.spec.5.label': 'Sertifikasi',
  'pd.wood-pellets.spec.5.val': 'Terverifikasi Legal SVLK',

  'pd.wood-pallets.app.0': 'Pergudangan & Penyimpanan Kargo',
  'pd.wood-pallets.app.1': 'Penanganan & Pengiriman Barang',
  'pd.wood-pallets.app.2': 'Logistik & Distribusi Industri',
  'pd.wood-pallets.feat.0': 'Perlakuan Panas Ekspor ISPM-15',
  'pd.wood-pallets.feat.1': 'Ukuran Standar Euro/ISO & Kustom',
  'pd.wood-pallets.feat.2': 'Kayu Keras Struktural Kiln-Dried',
  'pd.wood-pallets.spec.0.label': 'Bahan Baku',
  'pd.wood-pallets.spec.0.val': '100% Kayu Keras Indonesia',
  'pd.wood-pallets.spec.1.label': 'Perlakuan',
  'pd.wood-pallets.spec.1.val': 'Perlakuan Panas ISPM-15 (HT)',
  'pd.wood-pallets.spec.2.label': 'Kadar Air',
  'pd.wood-pallets.spec.2.val': '< 20% Kiln-Dried',
  'pd.wood-pallets.spec.3.label': 'Dimensi',
  'pd.wood-pallets.spec.3.val': 'Standar Ekspor atau Dimensi Kustom',
  'pd.wood-pallets.spec.4.label': 'Sertifikasi',
  'pd.wood-pallets.spec.4.val': 'Terverifikasi Legal SVLK',
  'pd.overview.wood-pallets':
    'Palet kayu adalah platform kayu yang dirancang untuk mendukung penyimpanan, penanganan, dan pengangkutan barang dalam operasional kargo domestik maupun internasional. Tersedia dalam ukuran ekspor standar maupun dimensi kustom, serta berperan penting dalam logistik, pergudangan, dan distribusi industri.',
  'pd.overview.wood-pellets':
    'Pelet kayu adalah produk biomassa terkompresi yang terbuat dari material kayu olahan. Produk ini umum digunakan sebagai sumber bahan bakar alternatif untuk sistem pemanas, boiler industri, dan aplikasi energi industri.',
  'pd.overview.wood-shavings':
    'Serutan kayu adalah serpihan kayu yang dihasilkan dari aktivitas pemrosesan kayu melalui jaringan pemasok kami di Indonesia. Tersedia dalam berbagai grade—termasuk Fine dan Medium—serta dapat dimanfaatkan untuk kebutuhan industri, biomassa, dan alas hewan ternak.',
  'pd.overview.sawdust':
    'Sawdust (serbuk gergaji) adalah hasil samping kayu halus yang diproduksi melalui proses pemotongan, penggergajian, dan aktivitas pengolahan kayu lainnya melalui jaringan pemasok kami di Indonesia. Berfungsi sebagai bahan baku berbagai aplikasi, termasuk bahan bakar biomassa dan manufaktur berbasis kayu.',
};

export const ID_GLOBAL_REACH_DETAILS: Record<
  string,
  { country: string; targetsLabel: string; targets?: string[] }
> = {
  IDN: {
    country: 'Indonesia',
    targetsLabel: 'Asal & Rute Ekspor',
    targets: ['Malang, Jawa Timur (Basis)', 'Singapura', 'Tiongkok', 'Jepang'],
  },
  SGP: {
    country: 'Singapura',
    targetsLabel: 'Wilayah Tujuan',
  },
  CHN: {
    country: 'Tiongkok',
    targetsLabel: 'Wilayah Tujuan',
  },
  JPN: {
    country: 'Jepang',
    targetsLabel: 'Wilayah Tujuan',
  },
};

export function getStoredLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  try {
    return localStorage.getItem(LANG_STORAGE_KEY) === 'id' ? 'id' : 'en';
  } catch {
    return 'en';
  }
}

export function applyDomTranslations(lang: Lang): void {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!key) return;

    const isWords = el.dataset.reveal === 'words';
    if (el.dataset.i18nEn === undefined) {
      el.dataset.i18nEn = isWords ? el.innerHTML : (el.textContent ?? '');
    }

    if (lang === 'en') {
      if (isWords) {
        el.innerHTML = el.dataset.i18nEn;
      } else {
        el.textContent = el.dataset.i18nEn;
      }
      return;
    }

    const translated = ID_COPY[key];
    if (!translated) return;

    if (isWords) {
      const offset = Number(el.dataset.wordOffset || 0);
      el.innerHTML = translated
        .split(' ')
        .map((w, i) => `<span class="reveal-word" style="--word-index: ${offset + i}">${w}</span>`)
        .join(' ');
    } else {
      el.textContent = translated;
    }
  });

  document.querySelectorAll<HTMLElement>('[data-lang-current]').forEach((el) => {
    el.textContent = lang.toUpperCase();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((btn) => {
    const btnLang = btn.dataset.langBtn as Lang | undefined;
    const isLight = btn.dataset.langLight === 'true';
    const active = btnLang === lang;
    btn.setAttribute('aria-selected', active ? 'true' : 'false');

    btn.classList.remove(
      'bg-white/14',
      'bg-[#f6f4ef]',
      'text-white',
      'text-white/78',
      'text-[#145035]',
      'text-[#4a4a4a]',
      'font-medium',
      'hover:text-white',
      'hover:text-[#111]',
      'hover:bg-white/8',
      'hover:bg-[#f6f4ef]/60'
    );

    if (active) {
      btn.classList.add(
        isLight ? 'bg-white/14' : 'bg-[#f6f4ef]',
        isLight ? 'text-white' : 'text-[#145035]',
        'font-medium'
      );
    } else {
      btn.classList.add(
        isLight ? 'text-white/78' : 'text-[#4a4a4a]',
        isLight ? 'hover:text-white' : 'hover:text-[#111]',
        isLight ? 'hover:bg-white/8' : 'hover:bg-[#f6f4ef]/60'
      );
    }
  });
}

export function setAppLang(lang: Lang): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage failures in restricted contexts
  }
  applyDomTranslations(lang);
  window.dispatchEvent(new CustomEvent<Lang>(LANG_EVENT, { detail: lang }));
}

export function useLang(): [Lang, (next: Lang) => void] {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    setLangState(getStoredLang());
    const onChange = (event: Event) => {
      const next = (event as CustomEvent<Lang>).detail;
      if (next === 'en' || next === 'id') {
        setLangState(next);
      }
    };
    window.addEventListener(LANG_EVENT, onChange);
    return () => window.removeEventListener(LANG_EVENT, onChange);
  }, []);

  const updateLang = (next: Lang) => {
    setAppLang(next);
    setLangState(next);
  };

  return [lang, updateLang];
}
