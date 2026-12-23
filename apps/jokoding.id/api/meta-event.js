// Vercel Function: meneruskan event dari browser ke Meta Conversions API.
// Browser mengirim event yang sama ke Pixel dengan event_id yang sama, jadi Meta menghitungnya sekali.
//
// Environment variable di Vercel:
//   META_CAPI_TOKEN       wajib, access token Conversions API (Events Manager > Settings > Generate access token)
//   VITE_META_PIXEL_ID    sudah ada; dipakai juga sebagai ID dataset (atau META_PIXEL_ID bila diisi)
//   META_TEST_EVENT_CODE  opsional, kode dari tab Test events untuk uji coba
// Tanpa token, endpoint diam (204) supaya situs tetap jalan.

const GRAPH_URL = 'https://graph.facebook.com/v21.0';
const ALLOWED_EVENTS = new Set(['Lead']);

const str = (v, max) => (typeof v === 'string' && v.length > 0 && v.length <= max ? v : undefined);

const parseBody = (body) => {
  if (body && typeof body === 'object' && !Buffer.isBuffer(body)) return body;
  try {
    return JSON.parse(Buffer.isBuffer(body) ? body.toString('utf8') : body);
  } catch {
    return null;
  }
};

// Buang field kosong: Meta menolak nilai null.
const compact = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined && v !== ''));

export const buildEvent = (body, headers, now = Date.now()) => {
  const eventName = str(body?.event_name, 50);
  const eventId = str(body?.event_id, 100);
  if (!eventName || !ALLOWED_EVENTS.has(eventName) || !eventId) return null;

  // Hanya terima event dari situs sendiri.
  const host = headers.host;
  let sourceUrl = str(body.event_source_url, 1000);
  try {
    if (sourceUrl && host && new URL(sourceUrl).host !== host) return null;
  } catch {
    sourceUrl = undefined;
  }

  const ip = (headers['x-forwarded-for'] || '').split(',')[0].trim() || headers['x-real-ip'];
  return {
    event_name: eventName,
    event_time: Math.floor(now / 1000),
    event_id: eventId,
    action_source: 'website',
    event_source_url: sourceUrl,
    user_data: compact({
      client_ip_address: str(ip, 100),
      client_user_agent: str(headers['user-agent'], 1000),
      fbp: str(body.fbp, 200),
      fbc: str(body.fbc, 500),
    }),
    custom_data: compact({ content_name: str(body.content_name, 100) }),
  };
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }

  const pixelId = process.env.META_PIXEL_ID || process.env.VITE_META_PIXEL_ID;
  const token = process.env.META_CAPI_TOKEN;
  if (!pixelId || !token) return res.status(204).end();

  const event = buildEvent(parseBody(req.body), req.headers);
  if (!event) return res.status(400).json({ error: 'invalid event' });

  const payload = { data: [compact(event)] };
  if (process.env.META_TEST_EVENT_CODE) payload.test_event_code = process.env.META_TEST_EVENT_CODE;

  try {
    const r = await fetch(`${GRAPH_URL}/${pixelId}/events?access_token=${encodeURIComponent(token)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!r.ok) {
      console.error('Meta CAPI error', r.status, await r.text());
      return res.status(502).json({ error: 'meta rejected event' });
    }
    return res.status(200).json({ ok: true, event_id: event.event_id });
  } catch (err) {
    console.error('Meta CAPI request failed', err);
    return res.status(502).json({ error: 'meta unreachable' });
  }
}
