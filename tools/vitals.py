#!/usr/bin/env python3
"""Field-ish lab vitals on the live site, 375px, one row per URL."""
import json, sys
from playwright.sync_api import sync_playwright

URLS = [
    'http://127.0.0.1:8899/',
    'http://127.0.0.1:8899/applications.html',
    'http://127.0.0.1:8899/applications/vfd.html',
    'http://127.0.0.1:8899/energy-storage.html',
    'http://127.0.0.1:8899/insights/what-is-pcba.html',
]

JS = """
() => new Promise((res) => {
  const out = {lcp: 0, cls: 0, fcp: 0, ttfb: 0, longTasks: 0};
  try {
    const nav = performance.getEntriesByType('navigation')[0] || {};
    out.ttfb = Math.round(nav.responseStart || 0);
    const fcp = performance.getEntriesByName('first-contentful-paint')[0];
    out.fcp = fcp ? Math.round(fcp.startTime) : 0;
  } catch (e) {}
  try {
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) out.lcp = Math.round(e.startTime);
    }).observe({type: 'largest-contentful-paint', buffered: true});
  } catch (e) {}
  try {
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) out.cls += e.value;
    }).observe({type: 'layout-shift', buffered: true});
  } catch (e) {}
  try {
    new PerformanceObserver((l) => { out.longTasks += l.getEntries().length; })
      .observe({type: 'longtask', buffered: true});
  } catch (e) {}
  setTimeout(() => {
    const rs = performance.getEntriesByType('resource');
    out.requests = rs.length;
    out.transferKB = Math.round(rs.reduce((a, r) => a + (r.transferSize || 0), 0) / 1024);
    out.jsKB = Math.round(rs.filter(r => /\\.js(\\?|$)/.test(r.name))
      .reduce((a, r) => a + (r.transferSize || 0), 0) / 1024);
    out.cssKB = Math.round(rs.filter(r => /\\.css(\\?|$)/.test(r.name))
      .reduce((a, r) => a + (r.transferSize || 0), 0) / 1024);
    out.imgKB = Math.round(rs.filter(r => /\\.(png|jpe?g|webp|avif|svg)(\\?|$)/.test(r.name))
      .reduce((a, r) => a + (r.transferSize || 0), 0) / 1024);
    out.cls = Math.round(out.cls * 1000) / 1000;
    res(out);
  }, 2200);
})
"""

rows = []
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', headless=True)
    ctx = b.new_context(viewport={'width': 375, 'height': 812}, is_mobile=True,
                        has_touch=True, device_scale_factor=2,
                        user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) '
                                   'AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1')
    for u in URLS:
        pg = ctx.new_page()
        try:
            pg.goto(u, wait_until='load', timeout=60000)
            m = pg.evaluate(JS)
        except Exception as e:
            m = {'error': str(e)[:80]}
        m['url'] = u.replace('https://tenmaypcba.com', '') or '/'
        rows.append(m)
        print(json.dumps(m), flush=True)
        pg.close()
    b.close()

hdr = ['url', 'ttfb', 'fcp', 'lcp', 'cls', 'longTasks', 'requests', 'transferKB', 'jsKB', 'cssKB', 'imgKB']
print('\n' + ' | '.join(hdr))
for r in rows:
    print(' | '.join(str(r.get(h, '')) for h in hdr))
