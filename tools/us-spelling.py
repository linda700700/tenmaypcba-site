#!/usr/bin/env python3
"""Convert British spellings to US spellings across site source.

Protects URLs, paths and filenames (slugs must not move), then rewrites prose.
Skips 'grey' (used as a code key in IndustryUseCases.jsx / useCases.js).
"""
import re, sys, pathlib, json

ROOT = pathlib.Path(__file__).resolve().parent.parent
EXTS = {".js", ".jsx", ".md", ".json", ".html"}

# Order matters: longer forms first.
MAP = [
    (r"\bdefence", "defense"),
    (r"\bDefence", "Defense"),
    (r"\bcustomis", "customiz"),
    (r"\bCustomis", "Customiz"),
    (r"\bprogramme(s?)\b", r"program\1"),
    (r"\bProgramme(s?)\b", r"Program\1"),
    (r"\benquir(?!y-shape)(ies|y)", r"inquir\1"),
    (r"\bEnquir(ies|y)", r"Inquir\1"),
    (r"\blicence(s?)\b", r"license\1"),
    (r"\bLicence(s?)\b", r"License\1"),
    (r"\bfavour", "favor"), (r"\bFavour", "Favor"),
    (r"\blabour", "labor"), (r"\bLabour", "Labor"),
    (r"\baluminium", "aluminum"), (r"\bAluminium", "Aluminum"),
    (r"\bcentre", "center"), (r"\bCentre", "Center"),
    (r"\borganis", "organiz"), (r"\bOrganis", "Organiz"),
    (r"\boptimis", "optimiz"), (r"\bOptimis", "Optimiz"),
    (r"\butilis", "utiliz"), (r"\bUtilis", "Utiliz"),
    (r"\bauthoris", "authoriz"), (r"\bAuthoris", "Authoriz"),
    (r"\bcatalogue(s?)\b", r"catalog\1"), (r"\bCatalogue(s?)\b", r"Catalog\1"),
    (r"\banalyse", "analyze"), (r"\bAnalyse", "Analyze"),
    (r"\bbehaviour", "behavior"), (r"\bBehaviour", "Behavior"),
    (r"\bcolour", "color"), (r"\bColour", "Color"),
    (r"\bneighbour", "neighbor"), (r"\bNeighbour", "Neighbor"),
    (r"\bmoulded\b", "molded"), (r"\bMoulded\b", "Molded"),
    (r"\bfibre(s?)\b", r"fiber\1"), (r"\bFibre(s?)\b", r"Fiber\1"),
    (r"\btyre(s?)\b", r"tire\1"), (r"\bTyre(s?)\b", r"Tire\1"),
    (r"\bper cent\b", "percent"),
    # Curated -ise stems (British) -> -ize. Explicit list so words like
    # promise / otherwise / compromise / franchise / exercise / advertise /
    # supervise / precise / expertise are never touched.
    (r"\b(panelis|depanelis|itemis|sterilis|characteris|romanis|summaris|specialis|anodis|galvanis|standardis|minimis|normalis|prioritis|recognis|realis|emphasis|apologis|criticis|maximis)(is)(e|ed|es|ing|ation|ations)\b",
     r"\1iz\3"),
]

# Anything that looks like a URL, an absolute path, or a file with an asset/route suffix.
# Also protects the /defence-robotics route slug and CamelCase identifiers (DefenceRoboticsPage).
PROTECT = re.compile(
    r"(defence-robotics"
    r"|\bDefence(?=[A-Z])"
    r"|https?://[^\s'\"`()<>]+"
    r"|#[A-Za-z0-9\-_/]+"
    r"|/[A-Za-z0-9\-_/]*\.[A-Za-z0-9]{2,5}"
    r"|/[A-Za-z0-9\-_]+(?:/[A-Za-z0-9\-_]+)+"
    r"|[A-Za-z0-9\-_]+\.(?:pdf|webp|png|jpg|jpeg|svg|ico|html|xml|txt|json|css|js|jsx|woff2)"
    r")"
)

def convert(text):
    saved = []
    def stash(m):
        saved.append(m.group(0))
        return f"\x00{len(saved)-1}\x00"
    out = PROTECT.sub(stash, text)
    counts = {}
    for pat, rep in MAP:
        out, n = re.subn(pat, rep, out)
        if n:
            key = pat.replace("\\b", "").replace("(s?)", "").strip("()")
            counts[key] = counts.get(key, 0) + n
    out = re.sub(r"\x00(\d+)\x00", lambda m: saved[int(m.group(1))], out)
    return out, counts

total, files = {}, 0
for p in sorted(ROOT.joinpath("src").rglob("*")):
    if p.suffix not in EXTS or not p.is_file():
        continue
    raw = p.read_text(encoding="utf-8")
    new, counts = convert(raw)
    if new != raw:
        p.write_text(new, encoding="utf-8")
        files += 1
        for k, v in counts.items():
            total[k] = total.get(k, 0) + v

print(f"files changed: {files}")
for k, v in sorted(total.items(), key=lambda kv: -kv[1]):
    print(f"  {k:22s} {v}")
print("total replacements:", sum(total.values()))
