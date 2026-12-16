// Landing page iklan (Click-to-WhatsApp) untuk /joki.
// Halaman fokus: tanpa Navbar/Footer, setiap CTA membuka chat WhatsApp dengan pesan terisi.
// Lead ke Meta Pixel dikirim otomatis oleh MetaPixelTracker (sumber = id section tombolnya).
import { useId, useState } from 'react';
import { waLink } from '@jokoding/config';
import { MessageCircle, Star, ChevronDown, CheckCircle, ArrowRight } from 'lucide-react';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { JOKI_AD } from '../landing/jokiAd';

// Glow hanya untuk CTA utama di hero (glow), tombol lain polos supaya hero tetap jadi fokus.
const WaButton = ({ text, label = 'Chat WhatsApp Sekarang', className = '', glow = false }) => (
  <a
    href={waLink(text)}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-7 py-4 text-base font-bold text-gray-900 ${glow ? 'shadow-[0_0_24px_rgba(16,185,129,0.45)]' : ''} transition-all hover:-translate-y-0.5 hover:bg-emerald-400 ${className}`}
  >
    <MessageCircle size={20} />
    {label}
  </a>
);

const BENEFITS = [
  { title: 'Deadline mepet? Gas', desc: 'Tugas kecil bisa selesai di hari yang sama. Timeline jelas sejak awal.' },
  { title: 'Privasi aman', desc: 'Identitas dan file tugasmu tidak kami sebar ke siapa pun.' },
  { title: 'Support sampai jalan', desc: 'Dibantu install dan revisi sampai program jalan di laptopmu.' },
  { title: 'Siap ditanya dosen', desc: 'Dapat source code, dokumentasi, dan sesi penjelasan.' },
];

const STEPS = [
  'Klik tombol WhatsApp, ceritakan tugas & deadline-mu.',
  'Dapat penawaran harga dan estimasi selesai (konsultasi gratis).',
  'Bayar DP 50%, tugas langsung dikerjakan dengan update progres.',
  'Terima hasil, cek, lalu lunasi. Revisi dibantu.',
];

const Faq = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="rounded-2xl border border-gray-200 bg-white">
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id} className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left font-semibold text-gray-900">
        {q}
        <ChevronDown size={18} aria-hidden="true" className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <p id={id} hidden={!open} className="px-5 pb-5 text-gray-600">{a}</p>
    </div>
  );
};

const JokiAdLanding = () => {
  useDocumentTitle(JOKI_AD.title);
  const msg = JOKI_AD.waMessage;

  return (
    <main className="bg-[#f7f7f2]">
      {/* HERO */}
      <section
        id="lp-hero"
        className="relative overflow-hidden bg-gray-900 px-4 pt-10 pb-14 md:pt-20 md:pb-24"
      >
        {/* Latar grid halus + pendar emerald di belakang hero supaya terasa seperti studio coding, bukan blok polos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.10),transparent_50%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl">
              Tugas coding numpuk? Serahin ke{' '}
              {/* Logo versi latar gelap: "joko" putih, "ding" tetap hijau logo. alt dibaca sebagai bagian judul. */}
              <span className="whitespace-nowrap">
                <img
                  src="/logo-jokoding-dark.png"
                  alt="Jokoding"
                  width="859"
                  height="274"
                  fetchpriority="high"
                  className="inline-block h-[1.1em] w-auto align-[-0.2em]"
                />
                {' '}aja!
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg lg:mx-0">
              Website, aplikasi, IoT, machine learning, sampai skripsi. Konsultasi gratis, harga ramah mahasiswa, dibantu sampai program jalan.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <WaButton text={msg} label="Konsultasi Gratis via WA" className="w-full sm:w-auto" glow />
              <a
                href="#lp-cara-order"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-gray-700 bg-gray-800/70 px-6 py-4 text-sm font-semibold text-gray-200 transition-colors hover:border-gray-500 hover:text-white sm:w-auto"
              >
                Lihat cara order
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-gray-300 lg:justify-start">
              {['DP 50% di awal', 'Source code + penjelasan', 'Privasi aman'].map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <CheckCircle size={15} className="shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Kartu pratinjau chat WhatsApp: memberi gambaran langsung alur konsultasi sebelum klik CTA */}
          <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="rounded-3xl border border-gray-700/80 bg-gray-800/80 p-5 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-gray-700/80 pb-3.5">
                <div className="flex items-center gap-3">
                  <img
                    src="/icon-192.png"
                    alt=""
                    width="40"
                    height="40"
                    className="h-10 w-10 rounded-full border border-gray-700 bg-gray-900 object-cover"
                  />
                  <div className="text-left">
                    <p className="text-sm font-bold text-white">Jokoding</p>
                    <p className="flex items-center gap-1.5 text-xs text-emerald-400">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                      Konsultasi tugas &amp; cek harga
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-gray-900/90 px-2.5 py-1 text-xs font-medium text-gray-300">
                  Gratis
                </span>
              </div>

              <div className="mt-4 space-y-3 text-left text-sm">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-emerald-600/25 px-4 py-2.5 text-gray-100 ring-1 ring-emerald-500/30">
                  Halo kak, tugas web Laravel deadline besok malam bisa dibantu?
                </div>
                <div className="mr-auto max-w-[88%] rounded-2xl rounded-tl-sm bg-gray-900/90 px-4 py-2.5 text-gray-200 ring-1 ring-gray-700/80">
                  Bisa! Kirim aja detail tugas &amp; deadline-nya, nanti langsung kami kirim estimasi harga.
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-gray-700/80 pt-3.5 text-xs text-gray-300">
                <span>Balas cepat · Tanpa wajib order</span>
                <a
                  href={waLink(msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-400 hover:text-emerald-300"
                >
                  Chat sekarang →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LAYANAN */}
      <section id="lp-layanan" className="container mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-gray-900">Bisa bantu tugas apa aja?</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {JOKI_AD.services.map((s) => (
            <span key={s} className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700">{s}</span>
          ))}
        </div>
        <p className="mt-6 text-center text-gray-600">Tugasmu tidak ada di daftar? Tanya aja dulu, gratis.</p>
      </section>

      {/* KENAPA */}
      <section id="lp-kenapa" className="container mx-auto max-w-5xl px-4 pb-16">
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

      {/* TESTIMONI */}
      <section id="lp-testimoni" className="bg-gray-900 px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-white">Kata mereka</h2>
        <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-3">
          {JOKI_AD.testimonials.map((t) => (
            <figure key={t.name} className="rounded-2xl border border-gray-800 bg-gray-800/50 p-6">
              <div className="flex gap-1 text-yellow-400">{[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
              <blockquote className="mt-3 text-gray-300">“{t.text}”</blockquote>
              <figcaption className="mt-4 text-sm"><span className="font-semibold text-white">{t.name}</span> <span className="text-gray-400">· {t.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CARA ORDER */}
      <section id="lp-cara-order" className="container mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-gray-900">Cara order, 4 langkah</h2>
        <ol className="mt-8 space-y-4">
          {STEPS.map((s, i) => (
            <li key={s} className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 font-bold text-white">{i + 1}</span>
              <span className="pt-1 text-gray-700">{s}</span>
            </li>
          ))}
        </ol>
        <div className="mt-8 text-center"><WaButton text={msg} label="Mulai Konsultasi" /></div>
      </section>

      {/* FAQ */}
      <section id="lp-faq" className="container mx-auto max-w-3xl px-4 pb-16">
        <h2 className="text-center text-3xl font-bold text-gray-900">Pertanyaan umum</h2>
        <div className="mt-8 space-y-3">{JOKI_AD.faqs.map((f) => <Faq key={f.q} {...f} />)}</div>
      </section>

      {/* CTA AKHIR */}
      <section id="lp-cta" className="bg-gray-900 px-4 pt-16 pb-32 text-center">
        <h2 className="text-3xl font-bold text-white">Jangan tunggu deadline makin mepet</h2>
        <ul className="mx-auto mt-6 max-w-md space-y-2 text-left text-gray-300">
          {['Konsultasi & cek harga gratis', 'Bayar DP 50%, sisanya setelah beres', 'Source code + penjelasan'].map((x) => (
            <li key={x} className="flex gap-2"><CheckCircle className="shrink-0 text-emerald-500" size={20} />{x}</li>
          ))}
        </ul>
        <WaButton text={msg} className="mt-8" />
        <p className="mt-10 text-xs text-gray-400">© {new Date().getFullYear()} Jokoding · Semarang</p>
      </section>

      {/* Tombol WA menempel di bawah layar (HP & desktop) */}
      <div id="lp-sticky" className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-800 bg-gray-900/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <div className="hidden text-left md:block">
            <p className="text-sm font-semibold text-white">Butuh bantuan tugas coding?</p>
            <p className="text-xs text-gray-400">Konsultasi &amp; cek harga gratis via WhatsApp</p>
          </div>
          <WaButton text={msg} label="Chat WA Sekarang" className="w-full py-3 md:w-auto md:px-6" />
        </div>
      </div>
    </main>
  );
};

export default JokiAdLanding;
