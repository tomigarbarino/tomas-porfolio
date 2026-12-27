import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const root = fileURLToPath(new URL('../', import.meta.url));
const read = file => readFileSync(path.join(root, file), 'utf8');

test('the homepage links to the reading catalogue without rendering the directory twice', () => {
  const preview = read('src/components/WritingResearch.tsx');
  assert.match(preview, /href="\/writing"/);
  assert.doesNotMatch(preview, /WritingDirectory/);
  assert.match(read('src/views/writing.tsx'), /<WritingDirectory\s*\/>/);
});

// Run the actual metadata functions, resolving the project's TypeScript aliases.
const cache = new Map();
function load(file) {
  if (cache.has(file)) return cache.get(file);
  if (file.endsWith('.json')) return JSON.parse(read(file));
  const loadedModule = { exports: {} };
  cache.set(file, loadedModule.exports);
  const js = ts.transpileModule(read(file), { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } }).outputText;
  const resolve = specifier => {
    const target = specifier.startsWith('@/') ? `src/${specifier.slice(2)}` : path.posix.join(path.posix.dirname(file), specifier);
    return load(target.endsWith('.json') ? target : `${target}.ts`);
  };
  new Function('require', 'module', 'exports', js)(resolve, loadedModule, loadedModule.exports);
  return loadedModule.exports;
}
const seo = load('src/lib/seo.ts');
const writing = load('src/lib/writing-seo.ts');
const { professionalCapabilities, professionalEvidence, professionalIdentity } = load('src/i18n/professional-identity.ts');
const pairs = [
  ['/', '/es'], ['/en/agora', '/es/agora'], ['/en/trainly', '/es/trainly'],
  ['/en/orquestador', '/es/orquestador'], ['/writing', '/es/writing'],
  ['/writing/jev', '/es/writing/jev'], ['/research', '/es/research'],
  ...['ai-evaluation', 'rag-observability', 'multi-agent-architectures', 'astra-orchestration'].map(slug => [`/research/${slug}`, `/es/research/${slug}`]),
  ['/product-engineering', '/es/product-engineering'],
];
const absolute = pathname => `${seo.SITE_URL}${pathname}`;
const entries = load('src/app/sitemap.ts').default().map(entry => ({
  url: entry.url,
  languages: entry.alternates.languages,
}));

test('sitemap has only canonical page pairs, with reciprocal absolute language links', () => {
  assert.equal(entries.length, pairs.length * 2);
  assert.equal(new Set(entries.map(entry => entry.url)).size, entries.length);
  for (const [en, es] of pairs) for (const pathname of [en, es]) {
    const entry = entries.find(item => item.url === absolute(pathname));
    assert.ok(entry, pathname);
    assert.deepEqual(entry.languages, { en: absolute(en), es: absolute(es), 'x-default': absolute(en) });
  }
  assert.equal(seo.SITE_URL, 'https://tomasgarbarino.com');
});

test('page metadata agrees with canonical sitemap entries and equivalent languages', () => {
  const metadata = [seo.caseStudyMetadata('agora'), seo.caseStudyMetadata('trainly'), seo.caseStudyMetadata('orquestador'), writing.writingMetadata(false), writing.writingMetadata(true)];
  for (const [en, es] of pairs.slice(-1)) for (const [pathname, language] of [[en, 'en'], [es, 'es']]) {
    const item = seo.contentPageMetadata({ path: pathname, title: 'Profile', description: 'Profile', language });
    assert.equal(item.openGraph.locale, language === 'es' ? 'es_AR' : 'en_US');
    metadata.push(item);
  }
  for (const item of metadata) {
    const canonical = item.alternates.canonical;
    const entry = entries.find(item => item.url === canonical);
    assert.ok(entry, canonical);
    assert.equal(item.openGraph.url, canonical);
    assert.deepEqual(Object.fromEntries(Object.entries(item.alternates.languages).map(([lang, pathname]) => [lang, absolute(pathname)])), entry.languages);
  }
});

test('every artifact has bilingual evidence fields, a sitemap entry and a versioned source', () => {
  const { slugs, records, release, studyPath } = load('src/research/catalog.ts');
  assert.equal(release, 'https://github.com/tomigarbarino/ai-engineering-research-lab/tree/v1.0.0');
  assert.equal(slugs.length, 4);
  for (const slug of slugs) {
    for (const language of ['en', 'es']) {
      const record = records[slug][language];
      for (const field of ['title', 'data', 'method', 'result', 'limit']) assert.ok(record[field]?.length, slug + '/' + field);
      assert.notEqual(record.title, records[slug][language === 'en' ? 'es' : 'en'].title);
      assert.ok(entries.some(item => item.url === absolute(studyPath(language, slug))));
    }
  }
});

test('professional entity and case narrative authorship stay distinct', () => {
  const graph = seo.profileStructuredData['@graph'];
  const person = graph.find(item => item['@type'] === 'Person');
  const profile = graph.find(item => item['@type'] === 'ProfilePage');
  assert.equal(profile['@id'], `${profile.url}#profile`);
  assert.equal(profile.mainEntity['@id'], person['@id']);
  assert.equal(person['@id'], professionalIdentity.id);
  assert.deepEqual(person.knowsAbout, professionalCapabilities.map(capability => capability.en));
  for (const capability of professionalCapabilities) {
    assert.ok(capability.evidence.length > 0);
    assert.ok(capability.evidence.every(key => entries.some(entry => entry.url === absolute(professionalEvidence[key].path))));
  }
  assert.deepEqual(graph.find(item => item['@type'] === 'WebSite').inLanguage, ['en', 'es']);
  for (const key of ['agora', 'trainly', 'orquestador']) {
    const narrative = seo.caseStudyStructuredData(key)['@graph'].find(item => item['@type'] === 'CreativeWork');
    assert.equal(narrative.author['@id'], person['@id']);
    assert.ok(entries.some(entry => entry.url === narrative.url));
    assert.equal(narrative.mainEntityOfPage, narrative.url);
    assert.deepEqual(narrative.keywords, professionalCapabilities.filter(capability => capability.evidence.includes(key)).map(capability => capability.en));
    assert.ok(!('aggregateRating' in narrative));
  }
  assert.match(seo.caseStudyMetadata('orquestador').title, /AI Day.*Flock/);
  assert.doesNotMatch(seo.caseStudyMetadata('orquestador').description, /original project/i);
});

test('research uses the shared website identity and keeps publication date on the original study', () => {
  const graph = writing.writingStructuredData(true)['@graph'];
  const article = graph.find(item => item['@type'] === 'Article');
  const breadcrumbs = graph.find(item => item['@type'] === 'BreadcrumbList');
  assert.equal(article.isPartOf['@id'], seo.WEBSITE_ID);
  assert.equal(article.mainEntityOfPage, article.url);
  assert.equal(article.author['@id'], seo.PERSON_ID);
  assert.equal(article.citation.datePublished, '2026-10-04');
  assert.equal(article.citation.inLanguage, 'es');
  assert.equal(article.encoding.contentUrl, article.citation.url);
  assert.equal(article.citation.sameAs, professionalEvidence.jev.publication);
  assert.equal(article.datePublished, undefined);
  assert.deepEqual(breadcrumbs.itemListElement.map(item => item.item), [absolute('/writing'), article.url]);
});

test('Spanish generated metadata keeps its own canonical and profile ID', t => {
  if (!existsSync(path.join(root, 'src/localized/es/lib/seo.ts'))) return t.skip('Run the existing i18n build before integration verification.');
  const spanish = load('src/localized/es/lib/seo.ts');
  const profile = spanish.profileStructuredData['@graph'].find(item => item['@type'] === 'ProfilePage');
  assert.equal(profile.url, absolute('/es'));
  assert.equal(profile['@id'], `${absolute('/es')}#profile`);
  assert.equal(profile.inLanguage, 'es');
  assert.equal(spanish.PERSON_ID, seo.PERSON_ID);
  for (const key of ['agora', 'trainly', 'orquestador']) {
    assert.equal(spanish.caseStudyMetadata(key).alternates.canonical, absolute(`/es/${key}`));
  }
});

test('robots preserves public search while opting out of independently controlled training crawlers', () => {
  const robots = load('src/app/robots.ts').default();
  assert.deepEqual(robots, {
    rules: [{ userAgent: '*', allow: '/' }, { userAgent: ['GPTBot', 'ClaudeBot'], disallow: '/' }],
    sitemap: 'https://tomasgarbarino.com/sitemap.xml',
  });
});

test('Applied AI profiles link to local, indexable studies in each language', () => {
  const { productEngineeringProfile } = load('src/content/product-engineering-profile.ts');
  for (const lang of ['en', 'es']) {
    const copy = productEngineeringProfile[lang];
    assert.match(copy.title, /Product Engineer.*Argentina/);
    assert.match(copy.title, lang === 'en' ? /Applied AI/ : /IA aplicada/);
    const prefix = lang === 'es' ? '/es' : '';
    const paths = copy.research.items.map(item => item.href);
    assert.deepEqual(paths, ['/writing/jev', '/research/rag-observability', '/research/ai-evaluation', '/research/multi-agent-architectures'].map(p => prefix + p));
    for (const href of paths) assert.ok(entries.some(entry => entry.url === absolute(href)), href);
  }
});

test('JEV search copy keeps the academic headline and original URL', () => {
  const metadata = writing.writingMetadata(true);
  assert.match(metadata.title, /AI interview evaluation with human review/);
  assert.match(metadata.description, /retrospective.*496.*32.*136/);
  assert.equal(metadata.alternates.canonical, absolute('/writing/jev'));
  const article = writing.writingStructuredData(true)['@graph'].find(node => node['@type'] === 'Article');
  assert.match(article.headline, /^How JEV decides in Agora/);
  assert.equal(metadata.openGraph.title, metadata.title);
  assert.equal(metadata.twitter.description, metadata.description);
});
