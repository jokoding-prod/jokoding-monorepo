// Data landing page iklan /joki (Click-to-WhatsApp). Tidak masuk sitemap dan noindex:
// halaman ini untuk trafik iklan, bukan untuk pencarian Google.
import { SITE_URL } from '../blog/seo';

export const JOKI_AD = {
  path: '/joki',
  title: 'Joki Tugas Coding & IT Mahasiswa - Konsultasi Gratis | Jokoding',
  description: 'Joki tugas coding, website, aplikasi, IoT, machine learning, dan skripsi. Konsultasi gratis via WhatsApp, harga ramah mahasiswa.',
  waMessage: 'Halo Jokoding, saya lihat iklan dan mau konsultasi joki tugas. Tugasnya tentang: ',
  // Label pendek untuk kartu layanan; ikon dipasang di halaman (JokiAdLanding).
  services: [
    'Website', 'Aplikasi Android', 'IoT & Arduino', 'Machine Learning', 'Computer Vision',
    'Analisis Data', 'SPK', 'Jaringan', 'Skripsi', 'Fix Error',
  ],
  testimonials: [
    { text: 'Awalnya ragu karena deadline tinggal beberapa jam lagi, ternyata tim Jokoding gercep banget. Baru order langsung digarap, 1 jam kelar.', name: 'Rian S*****a', role: 'Mahasiswa Teknik Informatika' },
    { text: 'Request fitur IoT custom pake ESP32 + Web Dashboard. Joki lain pada gak sanggup, di sini malah dikasih solusi yang lebih efisien.', name: 'Dimas A****s', role: 'Mahasiswa Elektro' },
    { text: 'Jasa joki paling amanah yang pernah gw temuin. Privasi aman, harga masuk akal buat kantong mahasiswa.', name: 'Putri A****a', role: 'Mahasiswa Ilmu Komputer' },
  ],
  faqs: [
    { q: 'Berapa harganya?', a: 'Tergantung tingkat kesulitan dan deadline. Ceritakan tugasmu lewat WhatsApp, kami kirim penawaran harga gratis tanpa kewajiban order.' },
    { q: 'Berapa lama pengerjaannya?', a: 'Tugas kecil bisa selesai di hari yang sama. Project besar seperti skripsi disesuaikan dengan timeline yang disepakati di awal.' },
    { q: 'Sistem pembayarannya bagaimana?', a: 'DP 50% di awal, sisanya dilunasi setelah hasil kamu cek.' },
    { q: 'Apakah dapat penjelasan kodenya?', a: 'Ya. Kamu dapat source code, dokumentasi, dan sesi penjelasan supaya siap ditanya dosen.' },
    { q: 'Apakah data saya aman?', a: 'Aman. Identitas, file, dan percakapanmu tidak kami bagikan ke siapa pun.' },
  ],
};

export const jokiAdMeta = () => ({
  title: JOKI_AD.title,
  description: JOKI_AD.description,
  canonical: `${SITE_URL}${JOKI_AD.path}`,
  image: `${SITE_URL}/og-image.jpg`,
  type: 'website',
  robots: 'noindex, follow',
});
