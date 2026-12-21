"""Rebuild the self-hosted, subset web fonts in app/fonts/.

Why: Google's `latin` files cover weights 300-700 / 200-800 and ~220 characters, and the ₹ sign pulls in a
second Manrope file (latin-ext). The page uses Cormorant Garamond 300-400 (upright and italic) and
Manrope 400-600, so these files keep only that weight range and the characters below
(~81 KB in 3 files instead of ~117 KB in 4). See .ux/perf/LCP_REPORT.md.

Re-run this when the copy gains characters outside UNICODES (a character outside the subset renders
in the fallback font). The check at the end lists any character used in app/, components/ or lib/ that
is not covered.

Setup (once):
    python3 -m venv .venv-fonts && .venv-fonts/bin/pip install fonttools brotli
Sources (SIL Open Font License, see app/fonts/OFL-*.txt), from https://github.com/google/fonts:
    ofl/cormorantgaramond/CormorantGaramond[wght].ttf
    ofl/cormorantgaramond/CormorantGaramond-Italic[wght].ttf
    ofl/manrope/Manrope[wght].ttf
Run from the repo root:
    .venv-fonts/bin/python scripts/subset-fonts.py <folder with the three .ttf files>
"""

import glob
import html
import io
import os
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

# Printable ASCII and all of Latin-1 (so accented names still render in the brand fonts), the typographic
# punctuation a copy edit is likely to bring, and the rupee sign.
UNICODES = [
    'U+0020-007E', 'U+00A0-00FF', 'U+0131', 'U+0152-0153', 'U+02C6', 'U+02DA', 'U+02DC',
    'U+2013-2014', 'U+2018-201A', 'U+201C-201E', 'U+2022', 'U+2026', 'U+2039-203A',
    'U+20AC', 'U+20B9', 'U+2122', 'U+2212',
]

# The OpenType features Google Fonts keeps in its own latin subsets. The site sets no font-feature-settings.
FEATURES = ['calt', 'ccmp', 'dnom', 'frac', 'liga', 'lnum', 'locl', 'numr', 'pnum', 'tnum', 'kern', 'mark', 'mkmk']

FONTS = [
    # (source, output, weight range used on the site)
    ('CormorantGaramond[wght].ttf', 'cormorant-garamond.woff2', (300, 400)),
    ('CormorantGaramond-Italic[wght].ttf', 'cormorant-garamond-italic.woff2', (300, 400)),
    ('Manrope[wght].ttf', 'manrope.woff2', (400, 600)),
]


def codepoints():
    out = set()
    for r in UNICODES:
        a, _, b = r[2:].partition('-')
        out.update(range(int(a, 16), int(b or a, 16) + 1))
    return out


def build(src, dst, weights, cps):
    font = instancer.instantiateVariableFont(TTFont(src), {'wght': weights})
    buf = io.BytesIO()
    font.save(buf)  # reload before subsetting: the instancer leaves gvar in a state the subsetter cannot read
    buf.seek(0)
    font = TTFont(buf)
    opts = subset.Options()
    opts.flavor = 'woff2'
    opts.layout_features = FEATURES
    opts.hinting = False
    opts.desubroutinize = True
    opts.name_IDs = ['*']  # keep copyright and licence names
    opts.notdef_outline = True
    subsetter = subset.Subsetter(opts)
    subsetter.populate(unicodes=cps)
    subsetter.subset(font)
    subset.save_font(font, dst, opts)
    print(f'{dst}: {os.path.getsize(dst)} bytes, {len(font.getGlyphOrder())} glyphs')


def uncovered(cps):
    used = set()
    files = glob.glob('app/**/*.tsx', recursive=True) + glob.glob('components/**/*.tsx', recursive=True)
    files += glob.glob('lib/**/*.ts', recursive=True)
    for f in files:
        with open(f, encoding='utf-8') as fh:
            used |= set(html.unescape(fh.read()))
    # ✦ is a decorative glyph neither font has; it renders from the system font, as it always did.
    return sorted(c for c in used if ord(c) >= 0x20 and ord(c) not in cps and c not in '✦')


if __name__ == '__main__':
    src_dir = sys.argv[1] if len(sys.argv) > 1 else '.'
    cps = codepoints()
    for src, dst, weights in FONTS:
        build(os.path.join(src_dir, src), os.path.join('app', 'fonts', dst), weights, cps)
    missing = uncovered(cps)
    if missing:
        print('Not covered (add to UNICODES):', ' '.join(f'{c} U+{ord(c):04X}' for c in missing))
        sys.exit(1)
    print('Every character used in the source is covered.')
