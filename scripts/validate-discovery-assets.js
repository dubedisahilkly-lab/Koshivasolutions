import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { servicesData, serviceVisuals } from '../src/services.js';
import { servicePageContent } from '../src/service-content.js';

const dist = join(process.cwd(), 'dist');
const llmsPath = join(dist, 'llms.txt');
const ardPath = join(dist, '.well-known', 'ard.json');
const sitemapPath = join(dist, 'sitemap.xml');
const robotsPath = join(dist, 'robots.txt');

function fail(message) {
  console.error('Discovery asset validation failed: ' + message);
  process.exit(1);
}

if (!existsSync(llmsPath)) fail('dist/llms.txt is missing.');
if (!existsSync(ardPath)) fail('dist/.well-known/ard.json is missing.');
if (!existsSync(sitemapPath)) fail('dist/sitemap.xml is missing. Check the sitemap generation step.');
if (!existsSync(robotsPath)) fail('dist/robots.txt is missing. Check the robots.txt generation step.');

const llms = readFileSync(llmsPath, 'utf8');
if (!/^#\s+.+/m.test(llms)) fail('llms.txt must contain an H1 heading.');
if (!/^\s*-\s+\[[^\]]+\]\(https?:\/\/[^)]+\)/m.test(llms)) {
  fail('llms.txt must contain at least one Markdown hyperlink.');
}

let manifest;
try {
  manifest = JSON.parse(readFileSync(ardPath, 'utf8'));
} catch (error) {
  fail('ARD manifest is not valid JSON: ' + error.message);
}

if (!manifest || !Array.isArray(manifest.entries)) {
  fail('ARD manifest must contain an entries array.');
}

for (const [index, entry] of manifest.entries.entries()) {
  if (!entry || typeof entry !== 'object') fail('ARD entry ' + index + ' must be an object.');
  for (const field of ['identifier', 'displayName', 'type']) {
    if (typeof entry[field] !== 'string' || !entry[field].trim()) {
      fail('ARD entry ' + index + ' is missing required string field "' + field + '".');
    }
  }
  if (!/^urn:air:[a-z0-9.-]+:[a-z0-9-]+:[a-z0-9-]+$/.test(entry.identifier)) {
    fail('ARD entry ' + index + ' has an identifier that does not follow the expected URN pattern.');
  }
  const hasUrl = typeof entry.url === 'string' && entry.url.trim();
  const hasData = entry.data !== undefined && entry.data !== null;
  if (Boolean(hasUrl) === Boolean(hasData)) {
    fail('ARD entry ' + index + ' must contain exactly one of "url" or "data".');
  }
  if (hasUrl) {
    try { new URL(entry.url); } catch { fail('ARD entry ' + index + ' has an invalid URL.'); }
  }
  if (entry.representativeQueries !== undefined &&
      (!Array.isArray(entry.representativeQueries) ||
       entry.representativeQueries.some(query => typeof query !== 'string' || !query.trim()))) {
    fail('ARD entry ' + index + ' has an invalid representativeQueries value.');
  }
}

const sitemap = readFileSync(sitemapPath, 'utf8');
if (!/^\s*<\?xml version=["']1\.0["'] encoding=["']UTF-8["']\?>/i.test(sitemap)) {
  fail('sitemap.xml must begin with a valid UTF-8 XML declaration.');
}
if (!/<urlset\s+xmlns=["']http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9["']\s*>/.test(sitemap) ||
    !/<\/urlset>\s*$/.test(sitemap)) {
  fail('sitemap.xml must contain a correctly namespaced urlset root element.');
}

const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1].trim());
if (sitemapUrls.length === 0) fail('sitemap.xml does not contain any loc URLs.');

const seenSitemapUrls = new Set();
for (const value of sitemapUrls) {
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    fail('sitemap.xml contains an invalid URL: ' + value);
  }
  if (parsed.protocol !== 'https:' || parsed.hostname !== 'koshivasolutions.com') {
    fail('sitemap.xml contains a URL outside the canonical HTTPS domain: ' + value);
  }
  if (parsed.search || parsed.hash) fail('sitemap.xml URLs must not contain query strings or fragments: ' + value);
  if (seenSitemapUrls.has(value)) fail('sitemap.xml contains a duplicate URL: ' + value);
  seenSitemapUrls.add(value);
}
if (!seenSitemapUrls.has('https://koshivasolutions.com/')) {
  fail('sitemap.xml must include the canonical homepage URL.');
}
const requiredUrls = [
  'https://koshivasolutions.com/',
  'https://koshivasolutions.com/portfolio/',
  'https://koshivasolutions.com/blog/',
  'https://koshivasolutions.com/services/',
  ...servicesData.map(service => 'https://koshivasolutions.com/services/' + service.slug + '/')
];
for (const url of requiredUrls) if (!seenSitemapUrls.has(url)) fail('sitemap.xml is missing current site URL: ' + url);

const crawlablePages = [
  { path: join(dist, 'index.html'), label: 'homepage', expected: 'Technology built around' },
  { path: join(dist, 'portfolio', 'index.html'), label: 'portfolio', expected: 'CS Cinematics' },
  { path: join(dist, 'blog', 'index.html'), label: 'Blogs', expected: 'automation?' }
];
for (const page of crawlablePages) {
  if (!existsSync(page.path)) fail('Static ' + page.label + ' page is missing.');
  const html = readFileSync(page.path, 'utf8');
  if (!/<h1\b/i.test(html)) fail('Static ' + page.label + ' page is missing its main heading.');
  if (!html.includes(page.expected)) fail('Static ' + page.label + ' page is missing its expected summary content.');
}
const robots = readFileSync(robotsPath, 'utf8');
if (!/^User-agent:\s*\*/mi.test(robots) || !/^Allow:\s*\//mi.test(robots)) {
  fail('robots.txt must include a wildcard user-agent and allow rule.');
}
if (!/^Sitemap:\s*https:\/\/koshivasolutions\.com\/sitemap\.xml\s*$/mi.test(robots)) {
  fail('robots.txt must declare https://koshivasolutions.com/sitemap.xml.');
}
if (!/^User-agent:\s*OAI-SearchBot\s*$/mi.test(robots) || !/^Allow:\s*\/\s*$/mi.test(robots)) {
  fail('robots.txt must explicitly allow OAI-SearchBot to crawl public pages.');
}

const serviceImages = new Set();
for (const service of servicesData) {
  const url = 'https://koshivasolutions.com/services/' + service.slug + '/';
  if (!llms.includes('(' + url + ')')) fail('llms.txt is missing service: ' + service.slug);
  if (!manifest.entries.some(entry => entry.url === url)) fail('ARD manifest is missing service: ' + service.slug);
  const details = servicePageContent[service.slug];
  if (!details) fail('Service page content is missing: ' + service.slug);
  const serviceHtmlPath = join(dist, 'services', service.slug, 'index.html');
  if (!existsSync(serviceHtmlPath)) fail('Static service page is missing: ' + service.slug);
  const serviceHtml = readFileSync(serviceHtmlPath, 'utf8');
  for (const copy of [details.flowLabel, details.examples[0][0], details.differentiator]) {
    if (!serviceHtml.includes(copy)) fail('Static service page is missing tailored copy: ' + service.slug);
  }
  const image = serviceVisuals[service.slug]?.image;
  if (!image) fail('Service visual is missing: ' + service.slug);
  if (serviceImages.has(image)) fail('Service visual image is reused: ' + service.slug);
  serviceImages.add(image);
}const serviceImageUrls = new Set();
for (const service of servicesData) {
  const details = servicePageContent[service.slug];
  if (!details) fail('Service page content is missing: ' + service.slug);
  const pagePath = join(dist, 'services', service.slug, 'index.html');
  if (!existsSync(pagePath)) fail('Static service page is missing: ' + service.slug);
  const html = readFileSync(pagePath, 'utf8');
  for (const phrase of [details.flowLabel, details.examples[0][0], details.differentiator]) {
    if (!html.includes(phrase)) fail('Static page is missing tailored copy: ' + service.slug);
  }
  const image = serviceVisuals[service.slug]?.image;
  if (!image) fail('Service page is missing its visual: ' + service.slug);
  if (serviceImageUrls.has(image)) fail('Service image is reused: ' + service.slug);
  serviceImageUrls.add(image);
}if (!llms.includes('[Blogs](https://koshivasolutions.com/blog/)')) fail('llms.txt must use the current Blogs route.');

console.log('Discovery assets validated: llms.txt, ARD JSON, XML sitemap (' + sitemapUrls.length + ' URLs), and robots.txt.');
