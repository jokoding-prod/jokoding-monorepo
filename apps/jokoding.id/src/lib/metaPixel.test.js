import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('metaPixel', () => {
  let pixel;

  const load = async () => {
    vi.resetModules();
    return import('./metaPixel.js');
  };

  beforeEach(async () => {
    globalThis.window = { fbq: vi.fn(), location: { href: 'https://jokoding.id/joki', search: '' } };
    pixel = await load();
  });

  afterEach(() => {
    delete globalThis.window;
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('mengirim PageView sekali per path', () => {
    pixel.trackPageView('/');
    pixel.trackPageView('/');
    pixel.trackPageView('/blog');
    pixel.trackPageView('/');
    expect(window.fbq).toHaveBeenCalledTimes(3);
    expect(window.fbq).toHaveBeenCalledWith('track', 'PageView');
  });

  it('tidak mengulang PageView yang sudah dikirim script di <head>', async () => {
    window.__metaPixelPageView = '/joki';
    pixel = await load();
    pixel.trackPageView('/joki');
    pixel.trackPageView('/joki/');
    expect(window.fbq).not.toHaveBeenCalled();
    pixel.trackPageView('/blog');
    expect(window.fbq).toHaveBeenCalledTimes(1);
  });

  it('mengirim Lead dengan sumber tombol dan eventID', () => {
    const id = pixel.trackLead('order_form');
    expect(id).toEqual(expect.any(String));
    expect(window.fbq).toHaveBeenCalledWith('track', 'Lead', { content_name: 'order_form' }, { eventID: id });
  });

  it('mengirim Lead ke server dengan event_id yang sama, lewat sendBeacon', async () => {
    vi.stubEnv('VITE_META_PIXEL_ID', '123');
    const sendBeacon = vi.fn(() => true);
    vi.stubGlobal('navigator', { sendBeacon });
    vi.stubGlobal('document', { cookie: '_fbp=fb.1.1.abc; _fbc=fb.1.2.xyz' });
    pixel = await load();
    const id = pixel.trackLead('lp-hero');
    expect(window.fbq).toHaveBeenCalledTimes(1);
    expect(sendBeacon).toHaveBeenCalledTimes(1);
    const [url, blob] = sendBeacon.mock.calls[0];
    expect(url).toBe('/api/meta-event');
    const body = JSON.parse(await blob.text());
    expect(body).toMatchObject({ event_name: 'Lead', event_id: id, content_name: 'lp-hero', fbp: 'fb.1.1.abc', fbc: 'fb.1.2.xyz' });
  });

  it('tidak melakukan apa-apa saat Pixel belum dimuat', () => {
    globalThis.window = {};
    expect(() => {
      pixel.trackPageView('/');
      pixel.trackLead('faq');
    }).not.toThrow();
  });

  it('mengenali link WhatsApp', () => {
    expect(pixel.isWhatsAppLink('https://wa.me/62881080715967?text=Halo')).toBe(true);
    expect(pixel.isWhatsAppLink('https://www.instagram.com/jokodingg/')).toBe(false);
    expect(pixel.isWhatsAppLink(null)).toBe(false);
  });
});
