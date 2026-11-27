"""Check the deployed portfolio's HTTP, indexing signals and domain redirects."""
import argparse
import http.client
import json
from contextlib import closing
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse, urljoin
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

SITE = 'https://tomasgarbarino.com'
ALIASES = ('tomas-garbarino.vercel.app', 'www.tomasgarbarino.com')
PAIRS = {
    '/': '/es', '/en/agora': '/es/agora', '/en/trainly': '/es/trainly',
    '/en/orquestador': '/es/orquestador', '/product-engineering': '/es/product-engineering',
    '/writing': '/es/writing', '/writing/jev': '/es/writing/jev',
    **{'/research' + suffix: '/es/research' + suffix for suffix in
       ('', '/ai-evaluation', '/rag-observability', '/multi-agent-architectures', '/astra-orchestration')},
}
LEGACY = {'/en': '/', '/trainly': '/en/trainly', '/trainyl': '/en/trainly', '/agora': '/en/agora'}
XML_ALTERNATE = '{http://www.w3.org/1999/xhtml}link'
UNKNOWN = '/route-that-does-not-exist'
SEARCH_AGENTS = ('Googlebot', 'bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot',
                 'Perplexity-User', 'Claude-SearchBot', 'Claude-User')
TRAINING_AGENTS = ('GPTBot', 'ClaudeBot')


def normalize_home(url):
    return SITE + '/' if url == SITE else url


class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.lang = None
        self.title = ''
        self.h1 = 0
        self.languages = {}
        self.canonicals = []
        self.meta = {}
        self.assets = set()
        self.links = set()
        self.nodes = []
        self.capture = None
        self.script = []

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == 'html':
            self.lang = attrs.get('lang')
        if tag == 'title':
            self.capture = 'title'
        if tag == 'link':
            if attrs.get('rel') == 'canonical':
                self.canonicals.append(attrs.get('href'))
            if attrs.get('hreflang'):
                self.languages[attrs['hreflang']] = attrs.get('href')
            if attrs.get('rel') in ('icon', 'apple-touch-icon'):
                self.assets.add(attrs.get('href'))
        if tag == 'meta':
            self.meta[attrs.get('name', attrs.get('property', ''))] = attrs.get('content', '')
        if tag == 'a' and 'href' in attrs:
            self.links.add(attrs['href'])
        if tag == 'h1':
            self.h1 += 1
        if tag == 'script' and attrs.get('type') == 'application/ld+json':
            self.capture = 'json'
            self.script = []

    def handle_data(self, data):
        if self.capture == 'title':
            self.title += data
        elif self.capture == 'json':
            self.script.append(data)

    def handle_endtag(self, tag):
        if tag == 'title':
            self.capture = None
        if tag == 'script' and self.capture == 'json':
            document = json.loads(''.join(self.script))
            if document.get('@context') != 'https://schema.org':
                raise ValueError('Unexpected JSON-LD vocabulary')
            self.nodes.extend(document.get('@graph', [document]))
            self.capture = None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--base-url', default='http://localhost:3000')
    parser.add_argument('--report', default='output/portfolio-domain-seo/routes.json')
    parser.add_argument('--crawler-audit', action='store_true', help='Send additional HTTP probes with search user-agent labels.')
    args = parser.parse_args()
    base = urlparse(args.base_url)
    local = base.scheme == 'http' and base.hostname in ('localhost', '127.0.0.1')
    if not (local or args.base_url.rstrip('/') == SITE):
        parser.error('Use local HTTP or the canonical production HTTPS origin.')
    checks = []

    def check(name, passed, **evidence):
        checks.append({'check': name, 'passed': bool(passed), **evidence})

    def get(path, alias=None, agent='PortfolioSearchVerification/2.0'):
        hostname = base.hostname if local or not alias else alias
        headers = {'User-Agent': agent}
        if local and alias:
            headers['Host'] = alias
        client = http.client.HTTPSConnection if base.scheme == 'https' else http.client.HTTPConnection
        with closing(client(hostname, base.port, timeout=20)) as connection:
            connection.request('GET', path, headers=headers)
            response = connection.getresponse()
            return response.status, dict((key.lower(), value) for key, value in response.getheaders()), response.read()

    routes = {}
    for en, es in PAIRS.items():
        alternates = {'en': SITE + en, 'es': SITE + es, 'x-default': SITE + en}
        routes[en] = ('en', alternates)
        routes[es] = ('es', alternates)

    internal = set()
    titles, descriptions = set(), set()
    person_id = SITE + '/#person'
    for route, (language, alternates) in routes.items():
        status, headers, html = get(route)
        head = Head()
        head.feed(html.decode('utf-8'))
        canonical = SITE + route
        description = head.meta.get('description')
        indexable = 'noindex' not in (head.meta.get('robots', '') + headers.get('x-robots-tag', '')).lower()
        check(route + ' initial HTML and canonical', status == 200 and head.lang == language and head.h1 == 1
              and bool(head.title) and bool(description) and list(map(normalize_home, head.canonicals)) == [canonical] and indexable,
              status=status, canonical=head.canonicals, language=head.lang, heading_count=head.h1)
        titles.add(head.title)
        descriptions.add(description)
        check(route + ' reciprocal hreflang', {key: normalize_home(value) for key, value in head.languages.items()} == alternates)
        check(route + ' social metadata', normalize_home(head.meta.get('og:url')) == canonical
              and head.meta.get('twitter:card') == 'summary_large_image'
              and all(head.meta.get(tag, '').startswith(SITE + '/') for tag in ('og:image', 'twitter:image')))
        nodes = {node.get('@type'): node for node in head.nodes}
        if route in ('/', '/es', '/product-engineering', '/es/product-engineering'):
            person = nodes.get('Person', {})
            profile = nodes.get('ProfilePage', {})
            check(route + ' professional identity',
                  person.get('@id') == person_id and person.get('alternateName') == 'Tomas Garbarino'
                  and profile.get('mainEntity', {}).get('@id') == person_id
                  and profile.get('inLanguage') == language
                  and nodes.get('WebSite', {}).get('@id') == SITE + '/#website')
        elif route.endswith('/writing/jev'):
            article = nodes.get('Article', {})
            crumbs = nodes.get('BreadcrumbList', {}).get('itemListElement', [])
            check(route + ' research author and breadcrumbs', article.get('author', {}).get('@id') == person_id
                  and article.get('url') == canonical and len(crumbs) == 2 and crumbs[-1].get('item') == canonical)
        elif '/research' in route:
            kind = 'CollectionPage' if route.endswith('/research') else 'WebPage'
            record = next((node for node in head.nodes
                           if node.get('@type') == kind and node.get('url') == canonical), {})
            check(route + ' research record', record.get('inLanguage') == language
                  and record.get('isPartOf', {}).get('@id') == SITE + '/#website')
        elif not route.endswith('/writing'):
            check(route + ' case author', nodes.get('CreativeWork', {}).get('author', {}).get('@id') == person_id)
        for value in head.links | head.assets | {head.meta.get('og:image'), head.meta.get('twitter:image')}:
            if not value or value.startswith('#'):
                continue
            ref = urlparse(urljoin(canonical, value))
            if ref.netloc == base.hostname or ref.netloc == urlparse(SITE).hostname:
                internal.add(ref.path + ('?' + ref.query if ref.query else ''))

    check('unique titles and descriptions', len(titles) == len(routes) == len(descriptions))
    for path in sorted(internal.difference(routes)):
        status, _, _ = get(path)
        expected = 404 if path in ('/404', '/es/404') else 200  # Deliberate 404 game entry points.
        check(path + ' internal reference', status == expected, status=status, expected=expected)
    status, _, raw = get('/robots.txt')
    robots = RobotFileParser()
    robots.parse(raw.decode().splitlines())
    check('robots.txt', status == 200 and robots.site_maps() == [SITE + '/sitemap.xml'])
    for agent in (*SEARCH_AGENTS, *TRAINING_AGENTS):
        expected = agent in SEARCH_AGENTS
        check(agent + ' robots policy', all(robots.can_fetch(agent, SITE + path) == expected for path in routes))
    if args.crawler_audit:
        pages = ('/', '/product-engineering', '/writing/jev', '/robots.txt', '/sitemap.xml')
        for agent in SEARCH_AGENTS:
            for path in pages:
                code, headers, payload = get(path, agent=agent)
                head = Head()
                if path in routes:
                    head.feed(payload.decode('utf-8'))
                preview = ''.join((headers.get('x-robots-tag', '') + head.meta.get('robots', '')).lower().split())
                check(agent + ' ' + path + ' HTTP probe',
                      code == 200 and headers.get('x-vercel-mitigated') is None
                      and not any(directive in preview for directive in ('noindex', 'nosnippet', 'max-snippet:0'))
                      and (path not in routes or
                           (head.h1 == 1 and list(map(normalize_home, head.canonicals)) == [SITE + path])),
                      status=code, cache=headers.get('x-vercel-cache'), robots_header=headers.get('x-robots-tag'),
                      content_type=headers.get('content-type'))
    status, _, raw = get('/sitemap.xml')
    sitemap = ElementTree.fromstring(raw)
    urls = sitemap.findall('{*}url')
    published = {node.findtext('{*}loc'): {link.get('hreflang'): link.get('href')
                 for link in node.findall(XML_ALTERNATE)} for node in urls}
    check('sitemap.xml', status == 200 and len(urls) == len(routes) and
          published == {SITE + path: alternates for path, (_, alternates) in routes.items()})
    status, _, raw = get('/writing/jev/figures/1')
    figure = Head()
    figure.feed(raw.decode())
    check('research figure viewer remains available and excluded from index', status == 200
          and 'noindex' in figure.meta.get('robots', '').lower())
    status, _, _ = get(UNKNOWN)
    check('unknown route returns 404', status == 404, status=status)

    query = '?utm_source=domain-migration&example=a%20b&example=2'
    for alias in ALIASES:
        cases = {route: route for route in (*routes, '/robots.txt', '/sitemap.xml', UNKNOWN)}
        cases.update(LEGACY)
        cases.update({'/en/agora/': '/en/agora', '/trainyl/': '/en/trainly',
                      '/documents/tomas-garbarino-cv-en.pdf': '/documents/tomas-garbarino-cv-en.pdf'})
        for original, target in cases.items():
            status, headers, _ = get(original + query, alias)
            location = headers.get('location')
            check(alias + original + ' 308', status == 308 and location == SITE + target + query,
                  status=status, location=location)
    for original, target in LEGACY.items():
        status, headers, _ = get(original + query)
        check(original + ' legacy path', status == 308 and headers.get('location') == target + query,
              status=status, location=headers.get('location'))

    failures = [item for item in checks if not item['passed']]
    report = {'base_url': args.base_url, 'checks': checks, 'passed': len(checks) - len(failures), 'failed': len(failures)}
    dest = Path(args.report)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({'passed': report['passed'], 'failed': failures}, ensure_ascii=False, indent=2))
    return bool(failures)


if __name__ == '__main__':
    raise SystemExit(main())
