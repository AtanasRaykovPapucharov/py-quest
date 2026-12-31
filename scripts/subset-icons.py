#!/usr/bin/env python3
"""Make a small Material Icons font with only the icons PyQuest uses.

The full font is ~125 KB (woff2); the subset is a few KB. Re-run after adding new icons:
    pip install fonttools brotli
    python3 scripts/subset-icons.py
Every quoted word in src/ (and in Quasar's own icon set) that is an icon name is kept.
"""
import os
import re
import glob
from fontTools.ttLib import TTFont
from fontTools import subset

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = glob.glob(os.path.join(ROOT, 'node_modules/@quasar/extras/material-icons/web-font/*.woff2'))[0]
OUT = os.path.join(ROOT, 'src/assets/fonts/material-icons-subset.woff2')

font = TTFont(SRC)
cmap = font.getBestCmap()
char_glyph = {chr(c): g for c, g in cmap.items()}

# ligatures: icon name (sequence of letters) -> glyph
ligs = {}
for lookup in font['GSUB'].table.LookupList.Lookup:
    for st in lookup.SubTable:
        st = getattr(st, 'ExtSubTable', st)
        if not hasattr(st, 'ligatures'):
            continue
        rev = {g: ch for ch, g in char_glyph.items()}
        for first, items in st.ligatures.items():
            for lig in items:
                comps = [first] + list(lig.Component)
                name = ''.join(rev.get(c, '?') for c in comps)
                ligs[name] = lig.LigGlyph

words = set()
files = glob.glob(os.path.join(ROOT, 'src/**/*.vue'), recursive=True) + glob.glob(os.path.join(ROOT, 'src/**/*.js'), recursive=True)
files += [os.path.join(ROOT, 'node_modules/quasar/icon-set/material-icons.js')]
for f in files:
    if '/generated/' in f:
        continue
    words |= set(re.findall(r"[a-z0-9_]{2,}", open(f, encoding='utf-8').read()))
used = sorted(w for w in words if w in ligs)

glyphs = {ligs[w] for w in used} | {char_glyph[c] for c in 'abcdefghijklmnopqrstuvwxyz0123456789_' if c in char_glyph}
opts = subset.Options()
opts.flavor = 'woff2'
opts.layout_features = ['liga', 'rlig']
opts.layout_closure = False
opts.notdef_outline = True
sub = subset.Subsetter(opts)
sub.populate(glyphs=sorted(glyphs))
sub.subset(font)
font.flavor = 'woff2'
font.save(OUT)
print(f'{len(used)} icons -> {OUT} ({os.path.getsize(OUT) // 1024} KB)')
