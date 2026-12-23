import { afterEach, describe, expect, it, vi } from 'vitest';
import handler, { buildEvent } from './meta-event.js';

const mockRes = () => {
  const res = { statusCode: 200, headers: {}, body: undefined };
  res.status = (c) => { res.statusCode = c; return res; };
  res.json = (b) => { res.body = b; return res; };
  res.end = () => res;
  res.setHeader = (k, v) => { res.headers[k] = v; };
  return res;
};

const headers = { host: 'jokoding.id', 'x-forwarded-for': '1.2.3.4, 10.0.0.1', 'user-agent': 'UA' };
const body = { event_name: 'Lead', event_id: 'abc-123', event_source_url: 'https://jokoding.id/joki', content_name: 'lp-hero', fbp: 'fb.1.1.x' };

describe('api/meta-event', () => {
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

  it('menyusun event CAPI dengan event_id dari browser', () => {
    expect(buildEvent(body, headers, 1_700_000_000_000)).toEqual({
      event_name: 'Lead', event_time: 1_700_000_000, event_id: 'abc-123', action_source: 'website',
      event_source_url: 'https://jokoding.id/joki',
      user_data: { client_ip_address: '1.2.3.4', client_user_agent: 'UA', fbp: 'fb.1.1.x' },
      custom_data: { content_name: 'lp-hero' },
    });
  });

  it('menolak event lain, tanpa event_id, atau dari situs lain', () => {
    expect(buildEvent({ ...body, event_name: 'Purchase' }, headers)).toBeNull();
    expect(buildEvent({ ...body, event_id: '' }, headers)).toBeNull();
    expect(buildEvent({ ...body, event_source_url: 'https://evil.com/' }, headers)).toBeNull();
  });

  it('meneruskan ke Graph API', async () => {
    vi.stubEnv('META_CAPI_TOKEN', 'tok');
    vi.stubEnv('VITE_META_PIXEL_ID', '999');
    const fetch = vi.fn(async () => ({ ok: true }));
    vi.stubGlobal('fetch', fetch);
    const res = mockRes();
    await handler({ method: 'POST', headers, body: JSON.stringify(body) }, res);
    expect(res.statusCode).toBe(200);
    const [url, init] = fetch.mock.calls[0];
    expect(url).toBe('https://graph.facebook.com/v21.0/999/events?access_token=tok');
    expect(JSON.parse(init.body).data[0].event_id).toBe('abc-123');
  });

  it('diam (204) tanpa token', async () => {
    vi.stubEnv('META_CAPI_TOKEN', '');
    const res = mockRes();
    await handler({ method: 'POST', headers, body }, res);
    expect(res.statusCode).toBe(204);
  });
});
