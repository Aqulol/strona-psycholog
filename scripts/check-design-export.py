"""Compare indexable content and navigation of two static exports."""
import gzip
import json
import re
import sys
from collections import Counter, deque
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
import xml.etree.ElementTree as ET

base, new = map(Path, sys.argv[1:3])
origin = 'https://psychologplebaniak.pl'
output = Path(sys.argv[3]) if len(sys.argv) > 3 else None


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.links, self.meta, self.text = [], {}, {}
        self.capture = None
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'link' and a.get('rel') == 'canonical':
            self.meta['canonical'] = a['href']
        if tag == 'meta' and (key := a.get('name') or a.get('property')):
            if key in ('description', 'robots') or key.startswith(('og:', 'twitter:')):
                self.meta[key] = a.get('content')
        if tag == 'a' and a.get('href'):
            self.links.append(a['href'])
        if tag in ('title', 'h1', 'h2', 'h3') or tag == 'script' and a.get('type') == 'application/ld+json':
            self.capture, self.buffer = tag, ''

    def handle_data(self, value):
        if self.capture:
            self.buffer += value

    def handle_endtag(self, tag):
        if tag == self.capture:
            value = json.loads(self.buffer) if tag == 'script' else ' '.join(self.buffer.split())
            self.text.setdefault(tag, []).append(value)
            self.capture = None


def inspect(root):
    xml = ET.parse(root/'sitemap.xml').getroot()
    dates = {urlsplit(row.findtext('{*}loc')).path: row.findtext('{*}lastmod') for row in xml}
    pages = {p: Page((root/p.strip('/')/'index.html').read_text()) for p in dates}
    edges = {}
    incoming = Counter()
    for path, page in pages.items():
        targets = [urlsplit(urljoin(origin+path, h)) for h in page.links]
        edges[path] = {u.path for u in targets if f'{u.scheme}://{u.netloc}' == origin and u.path in pages}
        incoming.update(edges[path] - {path})
    depth, queue = {'/': 0}, deque(['/'])
    while queue:
        path = queue.popleft()
        for target in sorted(edges[path] - depth.keys()):
            depth[target] = depth[path] + 1
            queue.append(target)
    return {'pages': {p:{'metadata':v.meta,'headings':v.text,'lastmod':dates[p],
                         'depth':depth.get(p),'outbound':len(edges[p]),'inbound':incoming[p]} for p,v in pages.items()},
            'orphaned': sorted(set(pages)-incoming.keys()-{'/'}), 'unreachable':sorted(pages.keys()-depth.keys()),
            'maxDepth':max(depth.values()), 'internalEdges':sum(map(len, edges.values()))}


before, after = map(inspect, (base, new))
if output:
    for label, data in [('przed', before), ('po', after)]:
        (output/f'seo-{label}.json').write_text(json.dumps(data, ensure_ascii=False, indent=2)+'\n')
assert before['pages'].keys() == after['pages'].keys()
assert not after['orphaned'] and not after['unreachable'] and after['maxDepth'] <= 2
for p, a in before['pages'].items():
    b = after['pages'][p]
    for key in ('canonical', 'robots'):
        assert a['metadata'].get(key) == b['metadata'].get(key), (p,key)
    assert a['headings']['title'] == b['headings']['title'], p
    if p != '/':
        assert a['metadata'] == b['metadata'] and a['headings']['h1'] == b['headings']['h1'], p
    assert a['headings']['script'][0] == b['headings']['script'][0], (p,'global schema')
    if p not in ('/', '/faq/'):
        assert a['headings'].get('script') == b['headings'].get('script'), (p,'schema')
    if p not in ('/', '/faq/', '/oferta/'):
        assert a['lastmod'] == b['lastmod'], (p,'lastmod')
assert (base/'robots.txt').read_bytes() == (new/'robots.txt').read_bytes()
print('SEO:', len(after['pages']), 'identical URLs and canonicals; depth', before['maxDepth'], '→', after['maxDepth'],
      '; unique directed internal links:', before['internalEdges'], '→', after['internalEdges'])
for root in (base, new):
    html = (root/'index.html').read_bytes()
    css = set(re.findall(rb'<link[^>]+href="(/_next/[^\"]+\.css)"',html))
    print(root, 'HTML gzip', len(gzip.compress(html,mtime=0)), 'CSS gzip',
          sum(len(gzip.compress((root/u.decode().lstrip('/')).read_bytes(),mtime=0)) for u in css))
