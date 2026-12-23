// Meta Pixel + Conversions API: mengirim PageView dan Lead ke Meta Ads.
// Pixel dimuat lebih awal oleh script kecil di <head> index.html (init + PageView pertama),
// jadi tidak menunggu bundle React. Fungsi di sini meneruskan dari situ.
// Tanpa VITE_META_PIXEL_ID (misalnya saat dev lokal), Pixel tidak dimuat dan semua fungsi tidak melakukan apa-apa.
const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID;

// Endpoint serverless (api/meta-event.js) yang meneruskan event ke Conversions API.
export const CAPI_ENDPOINT = '/api/meta-event';

const fbq = (...args) => {
  if (typeof window !== 'undefined' && window.fbq) window.fbq(...args);
};

// Cadangan bila script di <head> tidak ada (misalnya HTML lama di cache): memuat Pixel dari bundle.
export const initMetaPixel = (pixelId = PIXEL_ID) => {
  if (!pixelId || typeof window === 'undefined' || window.fbq) return;
  // Snippet resmi dari Meta: membuat antrean fbq lalu memuat fbevents.js secara async.
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', pixelId);
};

// "/joki/" dan "/joki" dihitung sama.
const normalizePath = (path) => (path.length > 1 ? path.replace(/\/+$/, '') : path);

// Website ini SPA: pindah halaman tidak memuat ulang script, jadi PageView dikirim per perubahan path.
// Path yang sama tidak dikirim dua kali (StrictMode menjalankan effect dua kali saat dev).
// PageView pertama sudah dikirim script di <head>; path-nya disimpan di window.__metaPixelPageView.
let lastPath = typeof window !== 'undefined' ? window.__metaPixelPageView ?? null : null;
export const trackPageView = (path) => {
  if (typeof window === 'undefined' || !window.fbq) return;
  const p = normalizePath(path);
  if (p === lastPath) return;
  lastPath = p;
  fbq('track', 'PageView');
};

const newEventId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;

const readCookie = (name) =>
  typeof document === 'undefined'
    ? undefined
    : document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))?.[1];

// _fbc biasanya dibuat Pixel dari ?fbclid=; kalau Pixel diblokir, bentuk sendiri dari URL.
const readFbc = () => {
  const cookie = readCookie('_fbc');
  if (cookie) return cookie;
  const fbclid = new URLSearchParams(window.location.search).get('fbclid');
  return fbclid ? `fb.1.${Date.now()}.${fbclid}` : undefined;
};

// Dikirim di latar belakang: sendBeacon tidak menahan pindah halaman / terbukanya WhatsApp.
const sendToServer = (payload) => {
  try {
    const body = JSON.stringify(payload);
    if (navigator.sendBeacon?.(CAPI_ENDPOINT, new Blob([body], { type: 'application/json' }))) return;
    fetch(CAPI_ENDPOINT, { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'application/json' } })
      .catch(() => {});
  } catch {
    // Tracking tidak boleh mengganggu klik.
  }
};

// Lead = calon klien membuka chat WhatsApp. `source` menunjukkan tombol asalnya, terlihat di Events Manager.
// Satu klik = satu Lead: dikirim dari browser (Pixel) dan dari server (Conversions API)
// dengan event_id yang sama, sehingga Meta menghitungnya sekali (deduplikasi).
export const trackLead = (source) => {
  if (typeof window === 'undefined') return undefined;
  if (!PIXEL_ID && !window.fbq) return undefined;
  const eventId = newEventId();
  fbq('track', 'Lead', { content_name: source }, { eventID: eventId });
  if (PIXEL_ID) {
    sendToServer({
      event_name: 'Lead',
      event_id: eventId,
      event_source_url: window.location.href,
      content_name: source,
      fbp: readCookie('_fbp'),
      fbc: readFbc(),
    });
  }
  return eventId;
};

export const isWhatsAppLink = (href) => typeof href === 'string' && href.startsWith('https://wa.me/');
