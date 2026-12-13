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
  assert.ok(/<details\b[^>]*data-mobile-menu/.test(html), 'Missing mobile menu: ' + loc);
  for (const surface of ['desktop', 'mobile']) {
    const nav = html.match(new RegExp('<nav\\b[^>]*data-nav-surface="' + surface + '"[^>]*>([\\s\\S]*?)<\\/nav>'))?.[1];
    assert.ok(nav, 'Missing ' + surface + ' navigation: ' + loc);
    const expected = {
      services: ['/#tjanster', ...urls.map(url => new URL(url).pathname).filter(path => path.startsWith('/tjanster/'))],
      references: ['/#referenser', ...urls.map(url => new URL(url).pathname).filter(path => path.startsWith('/referenser/'))],
      tools: ['/tools', '/tools/#ai', '/tools/#webbappar', '/tools/#program', '/tools/#kommersiellt'],
    };
    for (const [name, links] of Object.entries(expected)) {
      const group = nav.match(new RegExp('<details\\b[^>]*data-nav-dropdown="' + name + '"[^>]*>([\\s\\S]*?)<\\/details>'))?.[1];
      assert.ok(group && /<summary\b/.test(group), 'Missing dropdown ' + name + ': ' + surface + ' ' + loc);
      for (const href of links) assert.ok(group.includes('href="' + href + '"'), 'Missing dropdown link ' + href + ': ' + surface + ' ' + loc);
    }
    assert.ok(nav.includes('href="/#om"'), 'Missing about link: ' + surface + ' ' + loc);
    if (surface === 'mobile') assert.ok(nav.includes('href="/#kontakt"'), 'Missing mobile contact link: ' + loc);
  }
  assert.ok(html.includes('href="/#kontakt"'), 'Missing contact link: ' + loc);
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
  const nodes = data['@graph'] ?? [data];
  const main = nodes.find(node => node.url === loc);
  assert.ok(main, 'JSON-LD URL mismatch: ' + loc);
  assert.equal(main['@type'], u.pathname.startsWith('/tjanster/') ? 'Service' : u.pathname.startsWith('/referenser/') ? 'WebPage' : 'Organization');
  const org = nodes.find(node => node['@type'] === 'Organization');
  assert.ok(org && org['@id'] === origin + '/#organization', 'Missing Organization JSON-LD: ' + loc);
  assert.ok(org.sameAs?.length && org.sameAs.every(link => link.startsWith('https://')), 'Organization sameAs: ' + loc);
  assert.ok(html.includes(org.identifier.value) && html.includes(org.vatID), 'Organization numbers differ from the page: ' + loc);
  if (u.pathname !== '/') {
    const crumbs = nodes.find(node => node['@type'] === 'BreadcrumbList')?.itemListElement;
    assert.equal(crumbs?.length, 3, 'Missing BreadcrumbList: ' + loc);
    assert.equal(crumbs[2].item, loc, 'Breadcrumb does not end at the page: ' + loc);
    for (const crumb of crumbs.slice(0, 2)) {
      const href = new URL(crumb.item).pathname + new URL(crumb.item).hash;
      assert.ok(html.includes('href="' + href + '">' + crumb.name + '</a>'), 'Breadcrumb not shown on the page: ' + href + ' ' + loc);
    }
    assert.equal((main.provider ?? main.publisher)['@id'], org['@id'], 'Detail page not linked to the Organization: ' + loc);
  }
  if (u.pathname.startsWith('/tjanster/')) {
    assert.equal((html.match(/<h2>Så går ett uppdrag till\.<\/h2>/g) || []).length, 1, 'Missing engagement section: ' + loc);
    const headings = [...html.matchAll(/<h2>(.*?)<\/h2>/g)].map(match => match[1]);
    assert.equal(new Set(headings).size, headings.length, 'Duplicate H2 on a service page: ' + loc);
    assert.ok(!/<h[3-6]\b/.test(html), 'Service sections use H2 only: ' + loc);
    const sections = [...html.matchAll(/<section class="detail-section">\s*<h2>[^<]*<\/h2>([\s\S]*?)<\/section>/g)];
    assert.ok(sections.length >= 5, 'Missing service sections: ' + loc);
    for (const section of sections) assert.ok(/<(p|ul)\b/.test(section[1]), 'Empty service section: ' + loc);
    const tools = html.match(/<h2>Egna verktyg<\/h2>([\s\S]*?)<\/section>/)?.[1] ?? '';
    for (const match of tools.matchAll(/href="([^"]+)"/g)) assert.ok(match[1].startsWith('https://'), 'Tool link is not https: ' + match[1] + ' ' + loc);
  }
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
const toolsHtml = read(fileFor('/tools/'));
checkNav(toolsHtml, '/tools/');
for (const id of ['ai', 'webbappar', 'program', 'kommersiellt']) assert.ok(toolsHtml.includes('id="' + id + '"'), 'Missing tools anchor: ' + id);
console.log('SEO checks passed: ' + urls.length + ' indexable pages');
