// Menulis HTML statis untuk beranda, landing, /blog, setiap post, 404.html, plus sitemap.xml.
// Dijalankan setelah `vite build` (client) dan `vite build --ssr` (dist-server).
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { injectPage } from './lib/injectPage.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const { render, getPosts, LANDINGS, JOKI_AD, jokiAdMeta, landingMeta, blogIndexMeta, postMeta, notFoundMeta, renderHead, buildSitemap } = await import(
  pathToFileURL(join(root, 'dist-server/entry-server.js')).href
);

const template = await readFile(join(dist, 'index.html'), 'utf8');

// Blok head milik beranda di template, dipakai ulang apa adanya.
const HOME_HEAD = (html) => html.match(/<!-- head:start -->[\s\S]*?<!-- head:end -->/)[0];

const writePage = async (url, meta) => {
  const file = join(dist, url, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, injectPage(template, { head: renderHead(meta), html: render(url) }));
  console.log(`prerender: ${file.replace(`${root}/`, '')}`);
};

const posts = getPosts();

// Cover lokal yang salah ketik tidak boleh lolos: kartu, facade, dan preview WhatsApp jadi tanpa gambar.
for (const post of posts) {
  if (post.cover?.startsWith('/') && !existsSync(join(dist, post.cover))) {
    throw new Error(`content/blog/${post.slug}.md: cover ${post.cover} tidak ada di public/`);
  }
}

for (const landing of LANDINGS) {
  await writePage(landing.path, landingMeta(landing));
}
await writePage(JOKI_AD.path, jokiAdMeta());
await writePage('/blog', blogIndexMeta());
for (const post of posts) {
  await writePage(`/blog/${post.slug}`, postMeta(post));
}

// 404.html: Vercel menyajikannya dengan status 404 untuk alamat yang tidak ada.
const notFoundFile = join(dist, '404.html');
await writeFile(notFoundFile, injectPage(template, { head: renderHead(notFoundMeta()), html: render('/404-tidak-ada') }));
console.log('prerender: dist/404.html');

// Beranda terakhir, karena menimpa dist/index.html yang dipakai sebagai template di atas.
// Meta beranda sudah ada di index.html, jadi hanya #root yang diisi.
await writeFile(join(dist, 'index.html'), injectPage(template, { head: HOME_HEAD(template), html: render('/') }));
console.log('prerender: dist/index.html');

const today = new Date().toISOString().slice(0, 10);
await writeFile(join(dist, 'sitemap.xml'), buildSitemap(posts, today, LANDINGS.map((l) => l.path)));
console.log('prerender: dist/sitemap.xml');
