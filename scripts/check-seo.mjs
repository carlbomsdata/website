import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const origin = 'https://carlbomsdata.se';
const read = path => readFileSync(path, 'utf8');
const sitemap = read('dist/sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.equal(urls.length, 14, 'Expected homepage, eight services and five references');
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs');
assert.ok(read('dist/robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));
const fileFor = pathname => join('dist', pathname.replace(/^\//, ''), 'index.html');
const home = read(fileFor('/'));
function checkNav(html, loc) {
  const menu = html.match(/<details\b[^>]*data-mobile-menu[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(menu, 'Missing mobile menu: ' + loc);
  assert.ok(/<summary\b/.test(menu), 'Missing mobile menu toggle: ' + loc);
  for (const href of ['/#tjanster', '/#referenser', '/#om', '/tools', '/#kontakt']) {
    assert.ok(menu.includes('href="' + href + '"'), 'Missing navigation link ' + href + ': ' + loc);
  }
}
const titles = new Set();
const descriptions = new Set();
for (const loc of urls) {
  const u = new URL(loc);
  assert.equal(u.origin, origin);
  assert.ok(u.pathname.endsWith('/'), loc);
  const file = fileFor(u.pathname);
  assert.ok(existsSync(file), 'Missing sitemap page: ' + loc);
  const html = read(file);
  checkNav(html, loc);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Expected one H1: ' + loc);
  assert.ok(html.includes('rel="canonical" href="' + loc + '"'), 'Canonical mismatch: ' + loc);
  assert.ok(!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html), 'Noindex in sitemap: ' + loc);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && description, 'Missing metadata: ' + loc);
  assert.ok(!titles.has(title), 'Duplicate title: ' + loc);
  assert.ok(!descriptions.has(description), 'Duplicate description: ' + loc);
  titles.add(title); descriptions.add(description);
  const raw = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(raw, 'Missing JSON-LD: ' + loc);
  const data = JSON.parse(raw);
  assert.equal(data.url, loc, 'JSON-LD URL mismatch: ' + loc);
  assert.equal(data['@type'], u.pathname.startsWith('/tjanster/') ? 'Service' : u.pathname.startsWith('/referenser/') ? 'WebPage' : 'Organization');
  if (u.pathname !== '/') {
    assert.ok(home.includes('href="' + u.pathname + '"'), 'Not linked from home: ' + loc);
    assert.ok(html.includes('href="/#kontakt"'), 'Missing contact link: ' + loc);
  }
  for (const match of html.matchAll(/href="(\/(?:tjanster|referenser)\/[^"#?]+)"/g)) {
    assert.ok(urls.includes(origin + match[1]), 'Broken internal detail link: ' + match[1]);
  }
}
assert.ok(!urls.some(url => /\/tools\/?$|\/404\/?$/.test(url)), 'Noindex route in sitemap');
assert.ok(/noindex/.test(read(fileFor('/tools/'))), 'Tools index policy changed');
checkNav(read(fileFor('/tools/')), '/tools/');
console.log('SEO checks passed: ' + urls.length + ' indexable pages');
