// Browser-console extractors for the refresh (paste the expression inline into one javascript_tool call per page:
// ishares.com blocks eval()/new Function after navigation, so do NOT stash the code in sessionStorage there).
// One call = one page. In the browser pane use browser_batch: [navigate, javascript_tool] x N funds (~12-15 funds per batch).
// Results are copied (by hand / via the merge scripts) into the JSON files; see README "Full refresh".

// ───────────── 1. iShares product page  https://www.ishares.com/uk/individual/en/products/<pid>/ ─────────────
// Returns {pid, top10, sector, geography?, asof}.  top10 only for equity funds (bond funds have no 'Name'+'Weight' table:
// they list issuers, not used). geography only exists for some funds (tab #tab-exposureBreakdowns-geography).
// Exact fund size is NOT in this output: it is in the page HTML  "totalNetAssets":{ ... "asOfDate":N ... "prefix":"USD " ... "value":N }
// (innerHTML with &quot; -> ").
const ISHARES = async () => {
  await new Promise(r => setTimeout(r, 2500));
  const rd = o => [...o.querySelectorAll('tbody tr')].map(r => [...r.querySelectorAll('td,th')].map(c => c.textContent.replace(/\s+/g, ' ').trim()));
  const ths = t => [...t.querySelectorAll('th')].map(h => h.textContent.replace(/\s+/g, ' ').trim());
  const out = { pid: location.pathname.split('/')[5] };
  const ht = [...document.querySelectorAll('table')].find(t => { const h = ths(t); return h.some(x => /^Weight/.test(x)) && h.some(x => /^Name/.test(x)); });
  if (ht) { const hs = ths(ht); const ni = hs.findIndex(h => /^Name/.test(h)), wi = hs.findIndex(h => /^Weight/.test(h));
    out.top10 = rd(ht).slice(0, 10).map(r => r[ni] + '|' + r[wi]).join(';'); }
  const s = document.querySelector('#tabpanel-exposureBreakdowns-sector');
  if (s) out.sector = rd(s).slice(0, 10).map(r => r[0] + '|' + r[1]).join(';');
  const g = document.querySelector('#tab-exposureBreakdowns-geography');
  if (g) { g.click(); await new Promise(r => setTimeout(r, 900));
    const gp = document.querySelector('#tabpanel-exposureBreakdowns-geography');
    if (gp) out.geography = rd(gp).slice(0, 10).map(r => r[0] + '|' + r[1]).join(';'); }
  out.asof = (document.body.innerText.match(/Holdings[^\n]*\n?\s*as of (\d+\/\w+\/\d+)/i) || [])[1];
  const h = document.documentElement.innerHTML.replace(/&quot;/g, '"');
  const m = h.match(/"totalNetAssets":\{[^}]*?"asOfDate":(\d+)[^}]*?"prefix":"(\w+) "[^}]*?"value":([\d.]+)/);
  if (m) out.aum = [m[2], +m[3], m[1]];
  return out;
};

// ───────────── 2. INVESCO fund page  https://www.invesco.com/uk/en/financial-products/etfs/<slug>.html ─────────────
// Returns ALL charts by title plus top10/aum/isin. Decide the mapping afterwards (merge_holdings.py does it):
//   physical fund  -> country = "Fund country exposure", sector = "Fund sector exposure"   (it shows no index charts)
//   swap fund      -> country = "Country exposure",      sector = "Sector exposure"        (index; "Fund ..." = swap basket, ignore)
//   bond fund      -> "Fund country exposure", "Fund credit rating", "Asset type", "Effective maturity", "Currency exposure"
// top10 = the table whose caption is "top 10 exposures" ("Top 10 collateral exposure" is something else); read the
// Weight column BY HEADER (Russell 2000 has Name, ISIN, Weight, CUSIP).
const INVESCO = async () => {
  await new Promise(r => setTimeout(r, 2500));
  for (const y of [0.3, 0.5, 0.7, 0.9, 1.1]) { window.scrollTo(0, document.body.scrollHeight * y * 0.8); await new Promise(r => setTimeout(r, 900)); }
  const T = document.body.innerText;
  const out = { slug: location.pathname.split('/').pop().replace('.html', ''), charts: {},
    isin: (T.match(/ISIN\s*\n?\s*([A-Z]{2}[A-Z0-9]{9}\d)/) || [])[1],
    aum: (T.match(/\nAUM \(as of ([^)]+)\)\s*([$€£][\d,.]+[A-Za-z]*)/) || []).slice(1) };   // NOT "Umbrella AUM"
  for (const c of document.querySelectorAll('[aria-label="Chart. Highcharts interactive chart."]')) {
    let e = c, title = null;
    for (let i = 0; i < 8 && e && !title; i++) { e = e.parentElement; if (!e) break;
      const x = e.querySelector(':scope > h2,:scope > h3,:scope > h4,:scope > button,:scope > .cmp-accordion__header,:scope > [class*=title],:scope > [class*=header]');
      if (x && x.textContent.trim().length < 60) title = x.textContent.trim().replace(/\s+/g, ' '); }
    const pts = [...c.querySelectorAll('path[aria-label]')].map(p => p.getAttribute('aria-label')).filter(a => /, [\d.]+\.$/.test(a))
      .map(a => a.replace(/\.$/, '').replace(/, ([\d.]+)$/, '|$1'));
    let k = title || '?'; while (out.charts[k]) k += '#'; out.charts[k] = pts.slice(0, 12).join(';'); }
  const t = [...document.querySelectorAll('table')].find(t => /top 10 exposures/i.test((t.querySelector('caption') || {}).textContent || ''));
  if (t) { const hs = [...t.querySelectorAll('thead th')].map(x => x.textContent.trim()); const wi = hs.findIndex(h => /^Weight/i.test(h));
    out.top10 = [...t.querySelectorAll('tbody tr')].map(r => { const c = [...r.querySelectorAll('td,th')].map(x => x.textContent.trim());
      return c[0] + '|' + c[wi < 0 ? c.length - 1 : wi].replace('%', ''); }).slice(0, 10).join(';'); }
  return out;
};

// ───────────── 3. TASE fund page  https://market.tase.co.il/he/market_data/security/0<SEC>/major_data ─────────────
// Desktop-width pane. fee = the number after 'דמי ניהול (%)'.  Also reads reference index and last price (agorot).
const TASE_FACTS = async () => {
  await new Promise(r => setTimeout(r, 3500));
  const t = document.body.innerText;
  const g = (l, n = 60) => { const i = t.indexOf(l); return i < 0 ? null : t.slice(i + l.length, i + l.length + n).replace(/\s+/g, ' ').trim(); };
  return { sec: location.pathname.split('/')[4].replace(/^0+/, ''), full: g('שם קרן מלא'), fee: parseFloat(g('דמי ניהול (%)', 12)), ref: g('נכס ייחוס'), last: g('שער אחרון (באגורות)') };
};

// ───────────── 4. TASE manager fund list (new / removed funds) ─────────────
// https://market.tase.co.il/he/market_data/f_etf_manager/2355/about  (INVESCO)   .../1779/about  (BlackRock/iShares)
// Compare with tase_funds.json / ishares_map.json: a security number we do not have = NEW FUND (see README "Adding a fund").
// Funds missing from the list = delisted (keep them on the page, stale price - the user asked for that).
const TASE_MANAGER_LIST = () => [...document.querySelectorAll('a[href*="/market_data/security/"]')]
  .map(a => [a.getAttribute('href').split('/').pop().replace(/^0+/, ''), a.textContent.trim()]).filter(r => /^\d+$/.test(r[0]));
