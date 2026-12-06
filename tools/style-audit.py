#!/usr/bin/env python3
"""Check every built page against the quantified rules in tenmay-content-standard.

Rules measured here (the rest of that standard is judgement, not a counter):
  - negative boundary statements <= 2 per 1000 words
  - "X, not Y" <= 1 per page
  - em dash insertion (— ... —) <= 1 per 300 words
  - honest / straight answers <= 1 per page
  - negative statement in the first 100 words <= 1
  - closing tics ("That is why", "That is the whole point") <= 1 per 500 words
Main content only: nav, header, footer and scripts are stripped first, because
the chrome repeats on every page and would swamp the counts.
"""
import re, os, html, json

ROOT = 'dist'

# The rule counts boundary statements about Tenmay, not every technical
# impossibility on the page. "A part quoted as cut tape may arrive as loose
# pieces that cannot be fed automatically" is a fact about the part, and the
# first version of this counter scored it as a self-negation, which inflated
# the failure list. So: fixed self-negating phrases always count; a bare
# "cannot" counts only in a segment with a first-person or site subject.
NEG = re.compile(r"\b(?:we do not|we don't|is not held|are not held|not in-house|"
                 r"outside our scope|we don't claim|no IATF|no ISO 13485|no AS9100|"
                 r"no NADCAP|no ITAR|not certified|not registered)\b", re.I)
CANNOT = re.compile(r"\bcannot\b", re.I)
SITE_SUBJECT = re.compile(r"\b(?:we|our|us|this floor|this site|this facility|here)\b", re.I)
XNOTY = re.compile(r",\s+not\s+\w")
HONEST = re.compile(r"\b(honest|honestly|straight answers?|straightforward)\b", re.I)
TIC = re.compile(r"\b(that is why|that is the whole point|which is why)\b", re.I)
# A single em dash is often a separator or a table placeholder, which the rule
# does not care about. The rule targets the parenthetical insertion — ... —, so
# only a matched pair counts. Counting bare dashes inflated the failure list by
# more than an order of magnitude the first time this was run.
#
# Pairs still have to be measured inside one cell or one paragraph. A cost table
# writes "Yes" and then a separate cell beginning "— priced per panel", and a
# naive pair regex reads those as one insertion. CELL_MARK is inserted at block
# boundaries before tags are stripped so the pair can never span two of them.
CELL_MARK = "\u2016"
DASH = re.compile(r"—[^—" + CELL_MARK + r"]{1,90}—")
DASH_ALL = re.compile(r"—")

def boundaries(t):
    """Count segments that make a boundary claim about Tenmay."""
    n = 0
    for seg in t.split(CELL_MARK):
        n += len(NEG.findall(seg))
        if SITE_SUBJECT.search(seg):
            n += len(CANNOT.findall(seg))
    return n


def main_text(path):
    h = open(path, encoding='utf-8', errors='replace').read()
    h = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', h, flags=re.S)
    h = re.sub(r'<nav.*?</nav>|<header.*?</header>|<footer.*?</footer>', ' ', h, flags=re.S)
    h = re.sub(r'</(?:td|th|li|p|h1|h2|h3|h4|dd|dt|caption|figcaption|blockquote)>',
               ' ' + CELL_MARK + ' ', h)
    h = re.sub(r'<[^>]+>', ' ', h)
    return re.sub(r'\s+', ' ', html.unescape(h)).strip()

rows = []
for dp, _, fs in os.walk(ROOT):
    for f in sorted(fs):
        if not f.endswith('.html') or f == '404.html':
            continue
        p = os.path.join(dp, f)
        t = main_text(p)
        w = len(t.split())
        if w < 40:
            continue
        rows.append(dict(
            page='/' + os.path.relpath(p, ROOT).replace(os.sep, '/'),
            words=w,
            neg=boundaries(t),
            xnoty=len(XNOTY.findall(t)),
            dash=len(DASH.findall(t)),
            dash_all=len(DASH_ALL.findall(t)),
            honest=len(HONEST.findall(t)),
            tic=len(TIC.findall(t)),
            head_neg=boundaries(' '.join(t.split()[:100])),
        ))

for r in rows:
    r['neg_per_k'] = round(r['neg'] / r['words'] * 1000, 1)
    r['dash_per_300'] = round(r['dash'] / r['words'] * 300, 1)
    r['tic_per_500'] = round(r['tic'] / r['words'] * 500, 2)

json.dump(rows, open('tools/style-audit.json', 'w'), ensure_ascii=False, indent=1)

fails = {
    'neg > 2/1000w': [r for r in rows if r['neg_per_k'] > 2],
    '", not" > 1': [r for r in rows if r['xnoty'] > 1],
    'em dash > 1/300w': [r for r in rows if r['dash_per_300'] > 1],
    'honest > 1': [r for r in rows if r['honest'] > 1],
    'first 100w neg > 1': [r for r in rows if r['head_neg'] > 1],
    'closing tic >1/500w': [r for r in rows if r['tic_per_500'] > 1],
}
print(f'pages checked {len(rows)}')
for k, v in fails.items():
    print(f'{k:20} {len(v):3} pages')
print('\nworst negatives per 1000 words:')
for r in sorted(rows, key=lambda r: -r['neg_per_k'])[:10]:
    print(f"  {r['neg_per_k']:5.1f}  neg {r['neg']:3} words {r['words']:5}  {r['page']}")
print('\nworst ", not" density:')
for r in sorted(rows, key=lambda r: -r['xnoty'])[:8]:
    print(f"  {r['xnoty']:3}  words {r['words']:5}  {r['page']}")
print('\nworst em dash per 300 words:')
for r in sorted(rows, key=lambda r: -r['dash_per_300'])[:8]:
    print(f"  {r['dash_per_300']:5.1f}  pair {r['dash']:3} all {r['dash_all']:3}  {r['page']}")

print('\nworst closing tic per 500 words:')
for r in sorted(rows, key=lambda r: -r['tic_per_500'])[:5]:
    print(f"  {r['tic_per_500']:5.2f}  tic {r['tic']:2}  {r['page']}")

