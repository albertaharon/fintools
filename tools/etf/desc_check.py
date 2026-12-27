#!/usr/bin/env python3
"""Print every fund description that quotes a number, next to the matching figures from the data, so the
percentages in fund_text_he.json can be rechecked after a holdings refresh (they go stale: Amazon+Tesla 47% -> 52%).
Usage: python3 desc_check.py   (reads ../../etf_data.js, i.e. run build_data.py first)"""
import json, re
s = open('../../etf_data.js', encoding='utf-8').read()
D = json.loads(s[s.index('=') + 1:].rstrip().rstrip(';'))
for f in D['funds']:
    if not re.search(r'\d', f['desc'].replace('2026', '')): continue
    t10 = f.get('top10') or []
    print(f"{f['sec']} {f['name']}\n  DESC : {f['desc']}")
    if t10: print('  top1/2/3 sums: %.2f / %.2f / %.2f   biggest: %s %s' % (t10[0][1], sum(x[1] for x in t10[:2]), sum(x[1] for x in t10[:3]), t10[0][0], t10[0][1]))
    if f.get('country'): print('  country:', [(c[0], c[1]) for c in f['country'][:3]])
    if f.get('sector'): print('  sector :', [(c[0], c[1]) for c in f['sector'][:3]])
    print()
