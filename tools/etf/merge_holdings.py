#!/usr/bin/env python3
"""Merge browser-extractor output (extractors.js) into the JSON inputs of build_data.py.

  python3 merge_holdings.py ishares  out1.json [out2.json ...]   # {pid: ISHARES() result}
  python3 merge_holdings.py invesco  out1.json [...]             # {sec: INVESCO() result}
  add --dry to only print what would change.

iShares: only fields the fund already has are replaced (top10 only equity funds, geography only where the tab exists);
         sets asOf from the page's holdings date and aum/aumAsOf when the extractor returned them.
INVESCO: chart -> field mapping depends on the fund type (see extractors.js); top10 only if the fund has one.
Always run build_data.py afterwards (it warns about untranslated names) and desc_check.py (descriptions quote numbers).
"""
import json, sys, datetime
dry = '--dry' in sys.argv
args = [a for a in sys.argv[1:] if a != '--dry']
kind, files = args[0], args[1:]
inp = {}
for f in files: inp.update(json.load(open(f, encoding='utf-8')))
load = lambda p: json.load(open(p, encoding='utf-8'))
save = lambda p, d: None if dry else json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
today = datetime.date.today().isoformat()

def put(f, k, v, who):
    if f.get(k) != v: print('  %s %s changed' % (who, k))
    f[k] = v

if kind == 'ishares':
    r = load('ishares_raw.json'); F = r['funds']
    for pid, n in inp.items():
        f = F[pid]
        for k in ('top10', 'geography', 'sector'):
            if k in f:
                if k in n: put(f, k, n[k], pid)
                else: print('  MISSING %s for %s' % (k, pid))
            elif k in n and k != 'top10': print('  NEW FIELD %s for %s (ignored: add by hand if wanted)' % (k, pid))
        if n.get('aum'):
            ccy, v, d = n['aum']; f['aum'] = [ccy, round(v)]; r['aumAsOf'] = datetime.datetime.strptime(d, '%Y%m%d').date().isoformat() if len(d) == 8 else r.get('aumAsOf')
    dates = {n['asof'] for n in inp.values() if n.get('asof')}
    if dates:
        d = max(datetime.datetime.strptime(x, '%d/%b/%Y').date() for x in dates); r['asOf'] = d.isoformat(); print('holdings asOf', d)
    save('ishares_raw.json', r)
elif kind == 'invesco':
    H = load('holdings_raw.json'); F = H['funds']; meta = load('fund_meta.json')['funds']; A = load('aum.json')
    for sec, n in inp.items():
        f = F[sec]; ch = n['charts']; m = meta[sec]
        if m['asset'] == 'bond':
            new = {'country': ch.get('Fund country exposure'), 'rating': ch.get('Fund credit rating'), 'creditQuality': ch.get('Asset type'),
                   'maturity': ch.get('Effective maturity'), 'currency': ch.get('Currency exposure')}
        elif m.get('swap'):
            new = {'country': ch.get('Country exposure'), 'sector': ch.get('Sector exposure')}
        else:
            new = {'country': ch.get('Fund country exposure'), 'sector': ch.get('Fund sector exposure')}
        if 'top10' in f and n.get('top10'): new['top10'] = n['top10']
        for k, v in new.items():
            if v: put(f, k, v, sec)
            elif k in f: print('  MISSING %s for %s (kept old)' % (k, sec))
        if n.get('aum'):
            num = float(n['aum'][1].replace(',', '').strip('$€£')); cur = n['aum'][1][0]
            A['aum'][sec] = '%s%.2f%s' % (cur, *( (num/1e9,'B') if num >= 1e9 else (num/1e6,'M') ))
    H['readOn'] = today
    save('holdings_raw.json', H); save('aum.json', A)
print('done' + (' (dry run, nothing written)' if dry else ''))
