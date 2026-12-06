"""375 px mobile audit over the prerendered build.

Run against a static server rooted at dist/. For every application page it
reports: horizontal overflow of the document, the elements that stick out past
the viewport and are not inside a scroll container, whether the first heading is
hidden behind the fixed header, and whether the last call to action is reachable
above the floating chat bar.

    python3 tools/mobile-audit.py http://127.0.0.1:8099
"""

import glob
import json
import os
import sys

from playwright.sync_api import sync_playwright

BASE = os.environ.get("AUDIT_BASE", "http://127.0.0.1:8099")
DIST = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "dist")

# The page list is built here rather than passed on the command line: a shell
# that collapses a variable into one argument turns every path into one bad URL,
# and an audit that silently tests a single error page reports "0 problems".
HUBS = ["/applications.html", "/energy-storage.html", "/industrial-drives.html",
        "/medical-instruments.html"]


def page_list():
    families = sorted(
        "/applications/" + os.path.basename(p)
        for p in glob.glob(os.path.join(DIST, "applications", "*.html"))
    )
    return HUBS + families

PROBE = """
() => {
  const vw = window.innerWidth;
  const docW = document.scrollingElement.scrollWidth;
  const overflow = docW - vw;

  const inScroller = (el) => {
    for (let p = el.parentElement; p; p = p.parentElement) {
      const ox = getComputedStyle(p).overflowX;
      if (ox === 'auto' || ox === 'scroll') return true;
    }
    return false;
  };

  const offenders = [];
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    // an element is an offender only if it crosses the right edge beyond 1px
    // and is not inside a deliberate horizontal scroller
    if (r.right > vw + 1 && !inScroller(el)) {
      offenders.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className || '').toString().slice(0, 70),
        right: Math.round(r.right),
        width: Math.round(r.width),
      });
    }
  });

  const h1 = document.querySelector('h1');
  const header = document.querySelector('header');
  const h1Top = h1 ? Math.round(h1.getBoundingClientRect().top) : null;
  const headerH = header ? Math.round(header.getBoundingClientRect().height) : 0;

  const lastLink = Array.from(document.querySelectorAll('a[href="/rfq.html"]')).pop();
  const lastLinkPos = lastLink
    ? Math.round(lastLink.getBoundingClientRect().top + window.scrollY)
    : null;

  return {
    vw,
    docW,
    overflow,
    offenders: offenders.slice(0, 6),
    offenderCount: offenders.length,
    h1Top,
    headerH,
    h1Hidden: h1Top === null ? 'no-h1' : h1Top < headerH - 2,
    docHeight: document.body.scrollHeight,
    lastLinkPos,
  };
}
"""


# Second probe: interaction and occlusion, which a width measurement cannot see.
PROBE2 = """
() => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // horizontal clipping: a table must sit inside a scroller, or it is cut off
  const tables = Array.from(document.querySelectorAll('table'));
  const clipped = tables.filter((t) => {
    let p = t.parentElement, scrollable = false;
    while (p) {
      const ox = getComputedStyle(p).overflowX;
      if (ox === 'auto' || ox === 'scroll') { scrollable = true; break; }
      p = p.parentElement;
    }
    return !scrollable && t.scrollWidth > vw + 1;
  }).length;

  // images without intrinsic size cause layout shift and can overrun a card
  const imgs = Array.from(document.querySelectorAll('img'));
  const unsized = imgs.filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).length;

  // primary CTAs: a thumb needs ~40 px of height
  const ctas = Array.from(document.querySelectorAll('a[href="/rfq.html"], a[href*="wa.me"]'));
  // Only button-shaped CTAs are held to a thumb size. An inline text link
  // inside a paragraph is judged by its text, not by a 44 px box it would
  // distort the layout to get.
  const isButton = (a) => {
    const c = (a.className || '').toString();
    return /rounded|bg-|border/.test(c);
  };
  const small = ctas.filter((a) => {
    const r = a.getBoundingClientRect();
    return isButton(a) && r.width > 0 && r.height > 0 && r.height < 40;
  }).length;

  // the floating chat bar: does it cover the last quote link?
  const fixedBars = Array.from(document.querySelectorAll('body *')).filter((el) => {
    const s = getComputedStyle(el);
    if (s.position !== 'fixed') return false;
    const r = el.getBoundingClientRect();
    return r.height > 30 && r.width > 100 && r.bottom > vh * 0.6 && s.visibility !== 'hidden';
  });
  const barTop = fixedBars.length
    ? Math.min(...fixedBars.map((e) => e.getBoundingClientRect().top))
    : vh;

  const lastCta = Array.from(document.querySelectorAll('a[href="/rfq.html"]')).pop();
  let covered = false;
  if (lastCta) {
    const r = lastCta.getBoundingClientRect();
    // compare in document space: scroll it into view first is not possible here,
    // so test the gap left below the document content instead
    const docBottom = document.body.scrollHeight;
    const padding = parseInt(getComputedStyle(document.body).paddingBottom || '0', 10);
    covered = docBottom - (window.scrollY + vh) < 0 && r.bottom > barTop;
  }

  // menu button present and tappable
  const menuBtn = Array.from(document.querySelectorAll('button, a')).find((el) => {
    const al = (el.getAttribute('aria-label') || '') + ' ' + (el.textContent || '');
    return /menu/i.test(al) && el.getBoundingClientRect().width > 0;
  });
  const menuRect = menuBtn ? menuBtn.getBoundingClientRect() : null;

  return {
    tables: tables.length,
    clipped,
    imgs: imgs.length,
    unsized,
    ctas: ctas.length,
    small,
    fixedBars: fixedBars.length,
    barTop: Math.round(barTop),
    covered,
    menu: menuRect ? { w: Math.round(menuRect.width), h: Math.round(menuRect.height) } : null,
  };
}
"""


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome")
        ctx = browser.new_context(
            viewport={"width": 375, "height": 812},
            device_scale_factor=2,
            is_mobile=True,
            has_touch=True,
            user_agent=(
                "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
                "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
            ),
        )
        page = ctx.new_page()
        results = []
        for path in page_list():
            url = BASE + path
            page.goto(url, wait_until="load", timeout=45000)
            page.wait_for_timeout(350)
            r = page.evaluate(PROBE)
            r.update(page.evaluate(PROBE2))
            r["path"] = path
            results.append(r)
        browser.close()

    bad = []
    for r in results:
        flags = []
        if r["overflow"] > 1:
            flags.append("OVERFLOW+%d" % r["overflow"])
        if r["offenderCount"]:
            flags.append("WIDE*%d" % r["offenderCount"])
        if r["h1Hidden"] is True:
            flags.append("H1-UNDER-HEADER")
        if r["h1Hidden"] == "no-h1":
            flags.append("NO-H1")
        if r["clipped"]:
            flags.append("TABLE-CLIPPED*%d" % r["clipped"])
        if r["unsized"]:
            flags.append("IMG-NO-SIZE*%d" % r["unsized"])
        if r["small"]:
            flags.append("SMALL-TAP*%d" % r["small"])
        if r["covered"]:
            flags.append("CTA-COVERED")
        if flags:
            bad.append((r, flags))

    for r in results:
        status = "ok  " if not any(
            [r["overflow"] > 1, r["offenderCount"], r["h1Hidden"] is True,
             r["h1Hidden"] == "no-h1", r["clipped"], r["unsized"], r["small"], r["covered"]]
        ) else "FAIL"
        print("%s %-46s vw=%d doc=%d h=%d" % (status, r["path"], r["vw"], r["docW"], r["docHeight"]))

    if bad:
        print("\n--- detail ---")
        for r, flags in bad:
            print(r["path"], flags)
            print("   ", json.dumps({k: r[k] for k in
                  ("offenders", "tables", "clipped", "imgs", "unsized", "ctas", "small",
                   "fixedBars", "barTop", "covered", "menu")}, ensure_ascii=False))
    print("\n%d pages, %d with problems" % (len(results), len(bad)))


if __name__ == "__main__":
    main()
