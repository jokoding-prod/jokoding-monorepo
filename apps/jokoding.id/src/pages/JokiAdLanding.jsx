// Landing page iklan (Click-to-WhatsApp) untuk /joki.
// Halaman fokus: tanpa Navbar/Footer. Setiap tombol WA adalah link wa.me asli: satu klik langsung membuka WhatsApp.
// Form Order Singkat tetap ada sebagai pilihan kedua lewat link kecil "Isi detail project dulu".
// Lead (Pixel + Conversions API, event_id sama) dikirim listener global di MetaPixelTracker untuk setiap klik
// link wa.me, jadi tombol di sini tidak memanggil trackLead sendiri. Form mengirim Lead-nya saat dikirim.
import { waLink } from '@jokoding/config';
import { useEffect, useId, useState } from 'react';
import { useOrderForm } from '../order/OrderFormProvider';
import {
  MessageCircle, ChevronDown, ChevronLeft, ChevronRight, CheckCheck,
} from 'lucide-react';
import {
  SiLaravel, SiAndroid, SiArduino, SiTensorflow, SiPandas, SiPhp, SiCisco, SiLatex, SiStackoverflow,
} from 'react-icons/si';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { JOKI_AD } from '../landing/jokiAd';
import testi1 from '../assets/testimoni/testi1.webp';
import testi2 from '../assets/testimoni/testi2.webp';
import testi3 from '../assets/testimoni/testi3.webp';
import testi4 from '../assets/testimoni/testi4.webp';
import testi5 from '../assets/testimoni/testi5.webp';
import testi6 from '../assets/testimoni/testi6.webp';
import testi7 from '../assets/testimoni/testi7.webp';
import pBloomify from '../assets/portfolio/bloomify.webp';
import pAyam from '../assets/portfolio/ayam.webp';
import pTrash from '../assets/portfolio/trashbin.webp';
import pHoax from '../assets/portfolio/hoax.webp';
import project1 from '../assets/portfolio/project1.webp';
import project2 from '../assets/portfolio/project2.webp';
import project3 from '../assets/portfolio/project3.webp';
import project4 from '../assets/portfolio/project4.webp';
import project5 from '../assets/portfolio/project5.webp';
import project6 from '../assets/portfolio/project6.webp';

// Satu label untuk semua tombol WA: semuanya membuka chat yang sama.
const CTA_LABEL = 'Konsultasi Gratis via WA';

const WA_HREF = waLink(JOKI_AD.waMessage);

// Aksen = emerald, sama dengan tombol di jokoding.id; teks gelap di atasnya (kontras 7:1).
// Link wa.me biasa (bukan window.open): WhatsApp langsung terbuka, dan listener global mencatat Lead.
const WaButton = ({ label = CTA_LABEL, className = '' }) => (
  <a
    href={WA_HREF}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 text-base font-bold text-gray-900 transition-colors hover:bg-emerald-400 active:scale-[0.98] motion-reduce:active:scale-100 ${className}`}
  >
    <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
    {label}
  </a>
);

// Pilihan kedua: buka Form Order Singkat untuk yang ingin menulis detail project dulu.
const FormLink = ({ className = '', dark = false }) => {
  const { open } = useOrderForm();
  return (
    <button
      type="button"
      onClick={() => open({ source: 'joki_form', fromAd: true, skipMessage: JOKI_AD.waMessage })}
      className={`cursor-pointer text-sm underline underline-offset-4 transition-colors ${dark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'} ${className}`}
    >
      Isi detail project dulu
    </button>
  );
};

// Detail khas halaman ini: centang dua ala WhatsApp ("sudah dibaca").
const Ticks = ({ className = 'text-emerald-400' }) => <CheckCheck size={16} strokeWidth={1.5} aria-hidden="true" className={`shrink-0 ${className}`} />;

const BENEFITS = [
  { title: 'Dikerjakan sama yang ahli', desc: 'Tugasmu dipegang orang yang paham bidangnya, dari web, aplikasi, IoT, sampai machine learning.' },
  { title: 'Privasi aman', desc: 'Identitas dan file tugasmu tidak kami sebar ke siapa pun.' },
  { title: 'Support sampai jalan', desc: 'Dibantu install dan revisi sampai program jalan di laptopmu.' },
  { title: 'Siap ditanya dosen', desc: 'Dapat source code, dokumentasi, dan sesi penjelasan.' },
];

const STEPS = [
  'Klik tombol WhatsApp, ceritakan tugas & deadline-mu',
  'Dapat penawaran harga dan estimasi selesai (konsultasi gratis)',
  'Bayar DP 50%, tugas langsung dikerjakan dengan update progres',
  'Terima hasil, cek, lalu lunasi. Revisi dibantu',
];

// Logo OpenCV berwarna (tiga cincin merah/hijau/biru); versi Simple Icons hanya satu warna.
const OpenCvLogo = ({ size = 26 }) => {
  const ring = (cx, cy, color, rot) => (
    <circle cx={cx} cy={cy} r="17" fill="none" stroke={color} strokeWidth="12" strokeDasharray="89 18" transform={`rotate(${rot} ${cx} ${cy})`} />
  );
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      {ring(50, 25, '#FF0000', 120)}
      {ring(26, 69, '#00C800', 345)}
      {ring(74, 69, '#0050FF', 300)}
    </svg>
  );
};

// Logo teknologi per layanan (Simple Icons), dengan warna merek masing-masing.
const SERVICE_ICONS = {
  Website: [SiLaravel, '#FF2D20'], 'Aplikasi Android': [SiAndroid, '#34A853'], 'IoT & Arduino': [SiArduino, '#00878F'],
  'Machine Learning': [SiTensorflow, '#FF6F00'], 'Computer Vision': [OpenCvLogo, null], 'Analisis Data': [SiPandas, '#150458'],
  SPK: [SiPhp, '#777BB4'], Jaringan: [SiCisco, '#1BA0D7'], Skripsi: [SiLatex, '#008080'], 'Fix Error': [SiStackoverflow, '#F58025'],
};

// Carousel berulang: geser satu kartu tiap `interval` ms. Daftar digandakan; saat sampai salinan
// kedua, posisi dilompatkan ke awal tanpa animasi. Berhenti saat disorot/difokus, dan diam total
// bila pengguna memilih kurangi gerakan. `width` = kelas lebar kartu, `card` = lebar yang sama untuk geseran.
const Carousel = ({ items, renderItem, width, card, interval = 2500, label, arrows = false, dark = false }) => {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => { setAnimate(true); setIndex((i) => i + 1); }, interval);
    return () => clearInterval(t);
  }, [paused, interval]);

  const onEnd = () => {
    if (index >= items.length) { setAnimate(false); setIndex(0); }
  };

  const next = () => { if (index < items.length) { setAnimate(true); setIndex(index + 1); } };
  const prev = () => {
    if (index > 0) { setAnimate(true); setIndex(index - 1); return; }
    // Dari awal: lompat diam-diam ke salinan kedua, lalu geser mundur satu.
    setAnimate(false);
    setIndex(items.length);
    requestAnimationFrame(() => requestAnimationFrame(() => { setAnimate(true); setIndex(items.length - 1); }));
  };
  // Panah di ruang kosong kiri/kanan (padding), tidak menutupi kartu.
  const arrowCls = 'absolute top-1/2 flex h-11 w-8 -translate-y-1/2 cursor-pointer items-center justify-center transition-colors ' + (dark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900');

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={`relative ${arrows ? 'px-8' : ''} ${card}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {arrows && (
        <>
          <button type="button" onClick={prev} aria-label="Sebelumnya" className={`${arrowCls} left-0`}>
            <ChevronLeft size={28} strokeWidth={3} aria-hidden="true" />
          </button>
          <button type="button" onClick={next} aria-label="Berikutnya" className={`${arrowCls} right-0`}>
            <ChevronRight size={28} strokeWidth={3} aria-hidden="true" />
          </button>
        </>
      )}
      <div className="overflow-hidden">
      <ul
        onTransitionEnd={onEnd}
        style={{ transform: `translateX(calc(${index} * var(--card) * -1))` }}
        className={`flex ${animate ? 'transition-transform duration-500 ease-out' : ''} motion-reduce:transition-none`}
      >
        {[...items, ...items].map((item, i) => (
          <li key={i} aria-hidden={i >= items.length || undefined} className={`shrink-0 px-2 ${width}`}>
            {renderItem(item)}
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
};

const ServiceCard = (label) => {
  const [Icon, color] = SERVICE_ICONS[label];
  return (
    <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-gray-700 bg-gray-800/60 px-4 py-6 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white">
        <Icon size={26} color={color} aria-hidden="true" />
      </span>
      <span className="text-sm font-semibold text-white sm:text-base">{label}</span>
    </div>
  );
};

// Layanan dikelompokkan per 2 (satu kolom berisi 2 kartu) supaya tampil 2 baris.
const SERVICE_PAIRS = JOKI_AD.services.reduce((acc, label, i) => (i % 2 ? acc[acc.length - 1].push(label) : acc.push([label]), acc), []);
const ServicePair = (pair) => (
  <div className="flex h-full flex-col gap-4">{pair.map((label) => <div key={label} className="flex-1">{ServiceCard(label)}</div>)}</div>
);

// Foto hasil kerja, sama dengan bagian Portofolio di beranda.
const PORTFOLIO = [
  { image: pBloomify, title: 'Website Toko Bunga Online', type: 'Toko Online' },
  { image: pAyam, title: 'Landing Page Warung Ayam', type: 'Landing Page' },
  { image: pTrash, title: 'Smart Trash Bin', type: 'IoT' },
  { image: pHoax, title: 'Hoax Checker', type: 'Bot Telegram AI' },
  { image: project1, title: 'Tomato Ripeness Classifier', type: 'Computer Vision' },
  { image: project2, title: 'Website Jual Beli Gas LPG', type: 'Website' },
  { image: project3, title: 'Website Jual Beli Kebaya', type: 'Website' },
  { image: project4, title: 'IoT Monitoring Banjir', type: 'IoT' },
  { image: project5, title: 'Career AI', type: 'AI Chatbot' },
  { image: project6, title: 'Dipscript AI', type: 'Otomasi n8n' },
];

const PortfolioSlide = ({ image, title, type }) => (
  <figure className="overflow-hidden rounded-2xl border border-gray-700 bg-gray-800">
    <img src={image} alt={title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
    <figcaption className="flex items-center justify-between gap-3 px-4 py-3">
      <span className="text-sm font-semibold text-white">{title}</span>
      <span className="shrink-0 text-xs text-gray-400">{type}</span>
    </figcaption>
  </figure>
);

// Potongan bubble chat WhatsApp asli (nama, nomor, dan foto pelanggan tidak ikut). Satu format, satu slider.
const TESTIMONI = [
  { image: testi5, alt: 'Chat pelanggan: besok aku sidang, thanks udah membantu penyelesaian tugas akhir' },
  { image: testi1, alt: 'Chat pelanggan: makasih atas bantuannya, i get 1st place' },
  { image: testi7, alt: 'Chat pelanggan: aku dah selesai, tinggal nunggu wisuda' },
  { image: testi6, alt: 'Chat pelanggan: makasih udah jelasin sedetail kemarin pas gmeet, aku bisa jawab dan meyakinkan' },
  { image: testi3, alt: 'Chat pelanggan: sipp kak mantap, bener seperti itu' },
  { image: testi2, alt: 'Chat pelanggan: terima kasih banyak atas laporan progresnya' },
  { image: testi4, alt: 'Update progres alat IoT penyiram tanaman ke pelanggan' },
];

const TestiSlide = ({ image, alt }) => (
  <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl bg-[#0b0d10]">
    <img src={image} alt={alt} loading="lazy" className="h-full w-full object-contain" />
  </div>
);

const Faq = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="rounded-2xl border border-gray-200 bg-white">
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id} className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left font-semibold text-gray-900">
        {q}
        <ChevronDown size={18} strokeWidth={1.5} aria-hidden="true" className={`shrink-0 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
      </button>
      <p id={id} hidden={!open} className="px-5 pb-5 text-gray-600">{a}</p>
    </div>
  );
};

const JokiAdLanding = () => {
  useDocumentTitle(JOKI_AD.title);

  // Bar WA bawah disembunyikan begitu bagian CTA akhir (yang punya tombol WA sendiri) terlihat.
  const [hideSticky, setHideSticky] = useState(false);
  useEffect(() => {
    const el = document.getElementById('lp-cta');
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setHideSticky(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <main className="bg-[#f7f7f2]">
      {/* HERO */}
      <section
        id="lp-hero"
        className="relative overflow-hidden bg-[#f7f7f2] px-4 pt-10 pb-14 md:pt-20 md:pb-24"
      >
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
              Tugas coding numpuk? Serahin ke{' '}
              {/* Logo asli untuk latar terang. alt dibaca sebagai bagian judul. */}
              <span className="whitespace-nowrap">
                <img
                  src="/logo-jokoding-only.png"
                  alt="Jokoding"
                  width="859"
                  height="274"
                  fetchpriority="high"
                  className="inline-block h-[1.1em] w-auto align-[-0.2em]"
                />
                {' '}aja!
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg lg:mx-0">
              Website, aplikasi, IoT, machine learning, sampai skripsi. Konsultasi gratis, harga ramah mahasiswa, dibantu sampai program jalan.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <WaButton className="w-full sm:w-auto" />
              <a
                href="#lp-cara-order"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-6 text-sm font-bold text-gray-700 min-h-12 transition-colors hover:border-gray-400 hover:text-gray-900 sm:w-auto"
              >
                Lihat cara order
              </a>
            </div>
            <div className="mt-3 text-center lg:text-left"><FormLink /></div>
          </div>

          {/* Kartu pratinjau chat WhatsApp: memberi gambaran langsung alur konsultasi sebelum klik CTA */}
          <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            {/* Header & footer navy (sama dengan section gelap), latar chat krem, bubble hijau muda & putih ala WhatsApp. */}
            <div className="overflow-hidden rounded-3xl bg-gray-900 shadow-sm">
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/icon-192.png"
                    alt=""
                    width="40"
                    height="40"
                    className="h-10 w-10 rounded-full border border-gray-700 bg-white object-cover"
                  />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white">Jokoding</p>
                    <p className="flex items-center gap-2 text-xs text-gray-300">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                      Konsultasi &amp; cek harga
                    </p>
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full bg-gray-800 px-2.5 py-1 text-xs font-medium text-gray-300">
                  Contoh chat
                </span>
              </div>

              <div className="space-y-3 bg-[#efeae2] px-5 py-5 text-left text-sm">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#d9fdd3] px-4 py-2 text-gray-900 shadow-sm">
                  Halo kak, tugas web Laravel deadline besok malam bisa dibantu?
                  <span className="mt-1 flex items-center justify-end gap-1 text-xs text-gray-500">23.14 <Ticks className="text-sky-500" /></span>
                </div>
                <div className="mr-auto max-w-[88%] rounded-2xl rounded-tl-sm bg-white px-4 py-2 text-gray-900 shadow-sm">
                  Bisa! Kirim aja detail tugas &amp; deadline-nya, nanti langsung kami kirim estimasi harga.
                  <span className="mt-1 block text-right text-xs text-gray-500">23.15</span>
                </div>
              </div>

              <p className="px-5 py-4 text-xs text-gray-300">Konsultasi gratis, tanpa wajib order</p>
            </div>
          </div>
        </div>
      </section>

      {/* LAYANAN */}
      <section id="lp-layanan" className="bg-gray-900 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-bold text-white">Bisa bantu tugas apa aja?</h2>
          <div className="-mx-2 mt-8">{/* 2 baris: HP 2 kolom (4 kartu), desktop 4 kolom (8 kartu); geser per kolom. */}
            <Carousel items={SERVICE_PAIRS} renderItem={ServicePair} width="w-1/2 md:w-1/4" card="[--card:50%] md:[--card:25%]" label="Layanan" /></div>
          <p className="mt-6 text-center text-gray-300">Tugasmu tidak ada di daftar? Tanya aja dulu, gratis.</p>
        </div>
      </section>

      {/* KENAPA */}
      <section id="lp-kenapa" className="container mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-gray-900">Kenapa Jokoding?</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {BENEFITS.map(({ title, desc }) => (
            <div key={title} className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-gray-900">{title}</h3>
              <p className="mt-1 text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PORTOFOLIO */}
      <section id="lp-portofolio" className="bg-gray-900 px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-white">Hasil kerja kami</h2>
        <div className="-mx-1 mt-8 max-w-6xl sm:mx-auto"><div className="-mx-2">
          <Carousel items={PORTFOLIO} renderItem={PortfolioSlide} width="w-full sm:w-1/2 lg:w-1/3" card="[--card:100%] sm:[--card:50%] lg:[--card:33.3333%]" interval={3000} label="Portofolio" arrows dark />
        </div></div>
      </section>

      {/* TESTIMONI */}
      <section id="lp-testimoni" className="px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-gray-900">Kata mereka</h2>
        <p className="mt-2 text-center text-gray-600">Testimoni asli dari client, dijamin hasilnya bikin puas!</p>
        <div className="-mx-1 mt-8 max-w-6xl sm:mx-auto"><div className="-mx-2">
          <Carousel items={TESTIMONI} renderItem={TestiSlide} width="w-full sm:w-1/2 lg:w-1/3" card="[--card:100%] sm:[--card:50%] lg:[--card:33.3333%]" interval={3500} label="Testimoni" arrows />
        </div></div>
      </section>

      {/* CARA ORDER */}
      <section id="lp-cara-order" className="bg-gray-900 px-4 py-16">
        <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-bold text-white">Cara order, 4 langkah</h2>
        <ol className="mt-8 space-y-4">
          {STEPS.map((s, i) => (
            <li key={s} className="flex items-start gap-4 rounded-2xl border border-gray-700 bg-gray-800/60 p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 font-semibold text-gray-900">{i + 1}</span>
              <span className="pt-1 text-gray-200">{s}</span>
            </li>
          ))}
        </ol>
        <div className="mt-8 text-center"><WaButton /></div>
        </div>
      </section>

      {/* FAQ */}
      <section id="lp-faq" className="px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold text-gray-900">Pertanyaan umum</h2>
          <div className="mt-8 space-y-3">{JOKI_AD.faqs.map((f) => <Faq key={f.q} {...f} />)}</div>
        </div>
      </section>

      {/* CTA AKHIR */}
      <section id="lp-cta" className="bg-gray-900 px-4 pt-16 pb-10 text-center">
        <h2 className="text-3xl font-bold text-white">Jangan tunggu deadline makin mepet</h2>
        <ul className="mx-auto mt-6 max-w-md space-y-2 text-left text-gray-300">
          {['Konsultasi & cek harga gratis', 'Bayar DP 50%, sisanya setelah beres', 'Source code + penjelasan'].map((x) => (
            <li key={x} className="flex items-center gap-2"><Ticks />{x}</li>
          ))}
        </ul>
        <WaButton className="mt-8" />
        <div className="mt-3"><FormLink dark /></div>
      </section>
      <footer className="bg-gray-900 px-4 pb-8 text-center">
        <p className="text-xs text-gray-400">© {new Date().getFullYear()} Jokoding · Semarang</p>
      </footer>

      {/* Tombol WA menempel di bawah layar (HP & desktop) */}
      <div
        id="lp-sticky"
        aria-hidden={hideSticky || undefined}
        inert={hideSticky ? '' : undefined}
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-gray-800 bg-gray-900/95 px-4 py-3 backdrop-blur transition-[translate] duration-300 motion-reduce:transition-none ${hideSticky ? 'translate-y-full' : ''}`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold leading-snug text-white md:text-base">Butuh bantuan <br className="md:hidden" />tugas coding?</p>
            <p className="hidden text-sm text-gray-400 md:block">Konsultasi &amp; cek harga gratis via WhatsApp</p>
          </div>
          <WaButton
            label={<><span className="md:hidden">Chat WA</span><span className="hidden md:inline">{CTA_LABEL}</span></>}
            className="shrink-0 px-5"
          />
        </div>
      </div>
    </main>
  );
};

export default JokiAdLanding;
