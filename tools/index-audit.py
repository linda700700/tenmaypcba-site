#!/usr/bin/env python3
"""Crawl-readiness audit over dist/: one row per page, no sampling."""
import re, os, json, collections, html

ROOT = 'dist'
BASE = 'https://tenmaypcba.com'

def files():
    out = []
    for dirpath, _, names in os.walk(ROOT):
        for n in names:
            if n.endswith('.html'):
                p = os.path.join(dirpath, n)
                rel = '/' + os.path.relpath(p, ROOT).replace(os.sep, '/')
                out.append((p, rel))
    return sorted(out, key=lambda t: t[1])

def text_of(h):
    h = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', h, flags=re.S)
    h = re.sub(r'<[^>]+>', ' ', h)
    return re.sub(r'\s+', ' ', html.unescape(h)).strip()

def one(pat, h, flags=re.S):
    m = re.search(pat, h, flags)
    return m.group(1).strip() if m else ''

pages = {}
for path, rel in files():
    h = open(path, encoding='utf-8', errors='replace').read()
    links = re.findall(r'href="(/[^"#?]*)"', h)
    norm = []
    for l in links:
        if l.endswith('/'):
            l += 'index.html'
        elif not os.path.splitext(l)[1]:
            l += '.html'
        norm.append(l)
    pages[rel] = dict(
        path=path, size=len(h.encode('utf-8')),
        title=one(r'<title>(.*?)</title>', h),
        # The prerendered tag is wrapped across lines, so a single-line pattern
        # reports every page as having no description. Match either attribute
        # order with DOTALL and collapse whitespace before measuring length.
        desc=re.sub(r'\s+', ' ', one(r'<meta[^>]*?name="description"[^>]*?content="(.*?)"', h)
                    or one(r'<meta[^>]*?content="(.*?)"[^>]*?name="description"', h)),
        canonical=one(r'<link[^>]*?rel="canonical"[^>]*?href="(.*?)"', h),
        robots=one(r'<meta name="robots" content="(.*?)"', h),
        h1=text_of(one(r'<h1[^>]*>(.*?)</h1>', h))[:90],
        words=len(text_of(h).split()),
        out=sorted(set(norm)),
        ld=len(re.findall(r'application/ld\+json', h)),
    )

# in-degree
indeg = collections.Counter()
for rel, d in pages.items():
    for l in d['out']:
        if l in pages and l != rel:
            indeg[l] += 1

# click depth BFS from home
depth = {'/index.html': 0}
q = collections.deque(['/index.html'])
while q:
    cur = q.popleft()
    for l in pages.get(cur, {}).get('out', []):
        if l in pages and l not in depth:
            depth[l] = depth[cur] + 1
            q.append(l)

sm = open('dist/sitemap.xml', encoding='utf-8').read()
sm_urls = re.findall(r'<loc>(.*?)</loc>', sm)
sm_set = {u.replace(BASE, '').replace('https://www.tenmaypcba.com', '') for u in sm_urls}

rows = []
for rel in sorted(pages):
    d = pages[rel]
    rows.append(dict(
        page=rel, words=d['words'], kb=round(d['size'] / 1024, 1),
        depth=depth.get(rel), indeg=indeg.get(rel, 0),
        in_sitemap=rel in sm_set, robots=d['robots'] or '-',
        title=d['title'], desc=d['desc'], canonical=d['canonical'],
        h1=d['h1'], ld=d['ld'],
    ))

json.dump(rows, open('tools/index-audit.json', 'w'), ensure_ascii=False, indent=1)

print(f'pages {len(rows)} | sitemap urls {len(sm_urls)} | not in sitemap {sum(1 for r in rows if not r["in_sitemap"])} | sitemap not built {len(sm_set - set(r["page"] for r in rows))}')
tdup = [k for k, v in collections.Counter(r['title'] for r in rows if r['title']).items() if v > 1]
ddup = [k for k, v in collections.Counter(r['desc'] for r in rows if r['desc']).items() if v > 1]
print(f'duplicate titles {len(tdup)} | duplicate descriptions {len(ddup)}')
print(f'no title {sum(1 for r in rows if not r["title"])} | no desc {sum(1 for r in rows if not r["desc"])} | no h1 {sum(1 for r in rows if not r["h1"])} | no canonical {sum(1 for r in rows if not r["canonical"])} | noindex {sum(1 for r in rows if "noindex" in r["robots"])}')
print(f'orphans (indeg 0) {sum(1 for r in rows if r["indeg"] == 0)} | unreachable from home {sum(1 for r in rows if r["depth"] is None)}')
print(f'depth dist {dict(collections.Counter(r["depth"] for r in rows))}')
print(f'words <200 {sum(1 for r in rows if r["words"] < 200)} | kb > 200 {sum(1 for r in rows if r["kb"] > 200)}')
for t in tdup[:6]:
    print('  DUP TITLE:', t[:80], [r['page'] for r in rows if r['title'] == t][:4])
for t in ddup[:4]:
    print('  DUP DESC :', t[:70], [r['page'] for r in rows if r['desc'] == t][:4])
