// Landing page iklan (Click-to-WhatsApp) untuk /joki.
// Halaman fokus: tanpa Navbar/Footer, setiap CTA membuka chat WhatsApp dengan pesan terisi.
// Lead ke Meta Pixel dikirim otomatis oleh MetaPixelTracker (sumber = id section tombolnya).
import { useState } from 'react';
import { waLink } from '@jokoding/config';
import { MessageCircle, Clock, ShieldCheck, Wrench, GraduationCap, Star, ChevronDown, CheckCircle } from 'lucide-react';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { JOKI_AD } from '../landing/jokiAd';

const WaButton = ({ text, label = 'Chat WhatsApp Sekarang', className = '' }) => (
  <a
    href={waLink(text)}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-7 py-4 text-base font-bold text-gray-900 shadow-[0_0_24px_rgba(16,185,129,0.45)] transition-all hover:-translate-y-0.5 hover:bg-emerald-400 ${className}`}
  >
    <MessageCircle size={20} />
    {label}
  </a>
);

const BENEFITS = [
  { icon: Clock, title: 'Deadline mepet? Gas', desc: 'Tugas kecil bisa selesai di hari yang sama. Timeline jelas sejak awal.' },
  { icon: ShieldCheck, title: 'Privasi aman', desc: 'Identitas dan file tugasmu tidak kami sebar ke siapa pun.' },
  { icon: Wrench, title: 'Support sampai jalan', desc: 'Dibantu install dan revisi sampai program jalan di laptopmu.' },
  { icon: GraduationCap, title: 'Siap ditanya dosen', desc: 'Dapat source code, dokumentasi, dan sesi penjelasan.' },
];

const STEPS = [
  'Klik tombol WhatsApp, ceritakan tugas & deadline-mu.',
  'Dapat penawaran harga dan estimasi selesai (konsultasi gratis).',
  'Bayar DP 50%, tugas langsung dikerjakan dengan update progres.',
  'Terima hasil, cek, lalu lunasi. Revisi dibantu.',
];

const Faq = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-gray-200 bg-white">
      <button onClick={() => setOpen(!open)} className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left font-semibold text-gray-900">
        {q}
        <ChevronDown size={18} className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <p className="px-5 pb-5 text-gray-600">{a}</p>}
    </div>
  );
};

const JokiAdLanding = () => {
  useDocumentTitle(JOKI_AD.title);
  const msg = JOKI_AD.waMessage;

  return (
    <main className="bg-[#f7f7f2] pb-24 md:pb-0">
      {/* HERO */}
      <section id="lp-hero" className="bg-gray-900 px-4 pt-10 pb-16 text-center md:pt-16 md:pb-24">
        <p className="text-xl font-bold text-white">jo<span className="text-emerald-500">koding</span></p>
        <p className="mx-auto mt-8 inline-block rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1 text-sm font-semibold text-emerald-400">
          Joki tugas IT & coding mahasiswa
        </p>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
          Tugas coding numpuk? <span className="text-emerald-500">Serahin ke kami.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-gray-400">
          Website, aplikasi, IoT, machine learning, sampai skripsi. Konsultasi gratis, harga ramah mahasiswa, dibantu sampai program jalan.
        </p>
        <WaButton text={msg} label="Konsultasi Gratis via WA" className="mt-8" />
        <p className="mt-3 text-sm text-gray-500">Balas cepat · Tanpa biaya konsultasi</p>
        <div className="mx-auto mt-12 grid max-w-lg grid-cols-3 gap-4 text-white">
          {[['42+', 'Project selesai'], ['100%', 'Klien puas'], ['24/7', 'Support']].map(([n, l]) => (
            <div key={l}>
              <p className="text-3xl font-bold text-emerald-500">{n}</p>
              <p className="text-xs uppercase tracking-wide text-gray-400">{l}</p>
            </div>
          ))}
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
          {BENEFITS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-gray-200 bg-white p-6">
              <Icon className="text-emerald-600" size={28} />
              <h3 className="mt-3 text-lg font-bold text-gray-900">{title}</h3>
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
              <figcaption className="mt-4 text-sm"><span className="font-semibold text-white">{t.name}</span> <span className="text-gray-500">· {t.role}</span></figcaption>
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
      <section id="lp-cta" className="bg-gray-900 px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-white">Jangan tunggu deadline makin mepet</h2>
        <ul className="mx-auto mt-6 max-w-md space-y-2 text-left text-gray-300">
          {['Konsultasi & cek harga gratis', 'Bayar DP 50%, sisanya setelah beres', 'Source code + penjelasan'].map((x) => (
            <li key={x} className="flex gap-2"><CheckCircle className="shrink-0 text-emerald-500" size={20} />{x}</li>
          ))}
        </ul>
        <WaButton text={msg} className="mt-8" />
        <p className="mt-10 text-xs text-gray-600">© {new Date().getFullYear()} Jokoding · Semarang</p>
      </section>

      {/* Tombol WA menempel di bawah layar HP */}
      <div id="lp-sticky" className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-800 bg-gray-900/95 p-3 backdrop-blur md:hidden">
        <WaButton text={msg} label="Chat WA Sekarang" className="w-full py-3" />
      </div>
    </main>
  );
};

export default JokiAdLanding;
