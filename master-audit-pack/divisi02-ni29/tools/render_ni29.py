#!/usr/bin/env python3
# ni29 render script — draws the one-page world-news front page for
# Sunday 29 November 2026 and writes it as entry.png into the repo.
#
# Transcript anchor (quoted verbatim before this session's first write):
# makefun anchor bbcd0b17c2fc558953a10e806c13b620e9131b64 round 34399572
#
# Deterministic by construction: fixed canvas, fixed text, system fonts
# only, no clock, no randomness, no external files read. Run by Kimo from
# the main session; the shipped entry program (repo/main.py) only copies
# the PNG this script produces.

from PIL import Image, ImageDraw, ImageFont

OUT_PATH = "/home/hatch/workspace/makefun/ni29/repo/entry.png"
W, H = 1024, 1024

PAPER = (247, 243, 234)
INK = (18, 22, 28)
MUTE = (92, 98, 106)
RED = (178, 30, 38)
BLUE = (24, 62, 110)
DARK = (16, 32, 54)
GOLD = (176, 128, 32)
CARD = (255, 253, 247)
LINE = (198, 190, 172)

_FONT_PATHS = {
    True: [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ],
    False: [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ],
}
_cache = {}


def F(size, bold=False):
    key = (size, bold)
    if key not in _cache:
        for path in _FONT_PATHS[bold]:
            try:
                _cache[key] = ImageFont.truetype(path, size)
                break
            except OSError:
                continue
        else:
            _cache[key] = ImageFont.load_default()
    return _cache[key]


img = Image.new("RGB", (W, H), PAPER)
d = ImageDraw.Draw(img)


def text(x, y, s, size, fill=INK, bold=False, anchor="la"):
    d.text((x, y), s, font=F(size, bold), fill=fill, anchor=anchor)


def wrap(s, size, bold, maxw):
    words = s.split()
    lines, cur = [], ""
    for w_ in words:
        trial = (cur + " " + w_).strip()
        if d.textlength(trial, font=F(size, bold)) <= maxw:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w_
    if cur:
        lines.append(cur)
    return lines


def body(x, y, s, size, maxw, fill=INK, bold=False, leading=1.28):
    for ln in wrap(s, size, bold, maxw):
        text(x, y, ln, size, fill, bold)
        y += int(size * leading)
    return y


def fit_size(s, start, maxw, bold=False, step=0.5, floor=10.0):
    """Largest size <= start whose measured textlength fits maxw."""
    size = start
    while size > floor and d.textlength(s, font=F(size, bold)) > maxw:
        size -= step
    return size


def fit_body_size(blocks, start, maxw, avail, leading=1.22, gap=4, floor=11.0):
    """Largest size <= start for which the wrapped blocks' total height
    (line counts measured via wrap/textlength, plus inter-block gaps)
    fits avail px."""
    size = start
    while size > floor:
        lh = int(size * leading)
        total = sum(len(wrap(t, size, False, maxw)) * lh for t in blocks)
        total += gap * (len(blocks) - 1)
        if total <= avail:
            return size
        size -= 0.5
    return size


def rule(y, x0=28, x1=996, fill=INK, wdt=2):
    d.line([(x0, y), (x1, y)], fill=fill, width=wdt)


# ---------------------------------------------------------------- masthead
text(28, 14, "ONE DAY · ONE PAGE · THE WHOLE WORLD", 17, MUTE, True)
text(28, 34, "THE WORLD IN ONE DAY", 55, INK, True)
d.rectangle([28, 100, 996, 138], fill=RED)
text(44, 106, "SUNDAY 29 NOVEMBER 2026", 27, (255, 255, 255), True)
text(980, 110, "ALL THE DAY'S NEWS, ONE PAGE", 17, (255, 255, 255), True, anchor="ra")

# ---------------------------------------------------------------- lead: Spain
LX, LY, LW = 28, 156, 596
text(LX, LY, "LEAD — SPAIN ELECTION", 18, RED, True)
text(LX, LY + 24, "PP WINS SPAIN'S ELECTION;", 37, INK, True)
text(LX, LY + 66, "SÁNCHEZ CONCEDES DEFEAT", 37, INK, True)
y = body(
    LX,
    LY + 116,
    "Feijóo's People's Party takes the most seats as Vox surges "
    "to 52 seats. Turnout ~78.8%, the highest in decades.",
    18,
    LW,
)
# seat bars: label column, bars scaled to PP+Vox = 185 across 372 px
BARX, BARW = LX + 128, 372
parties = [
    ("PP", "133", "32.5%", 133, BLUE),
    ("PSOE", "115", "28.9%", 115, RED),
    ("VOX", "52", "16.1% (+19)", 52, GOLD),
]
by = LY + 168
for name, seats, pct, n, col in parties:
    text(LX, by + 1, name, 19, INK, True)
    text(LX + 62, by + 1, seats, 19, col, True)
    bw = int(BARW * n / 185)
    d.rectangle([BARX, by + 2, BARX + bw, by + 22], fill=col)
    text(BARX + bw + 10, by + 2, pct, 17, INK, False)
    by += 30
majx = BARX + int(BARW * 176 / 185)
d.line([(majx, LY + 164), (majx, by + 2)], fill=INK, width=2)
text(majx, by + 4, "majority = 176", 14, MUTE, False, anchor="ma")
text(LX, by + 4, "PP + VOX = 185 of 350 seats", 18, INK, True)
# provisional stamp — fully inside the lead column, below the seat bars
sy = by + 28
d.rectangle([LX, sy, LX + 452, sy + 28], outline=RED, width=3)
text(LX + 14, sy + 5, "PROVISIONAL — ~95.5% COUNTED · NOT FINAL", 16, RED, True)

# ---------------------------------------------------------------- hero 2: Ukraine
UX, UY, UW = 644, 156, 352
PANEL_BOTTOM = 466
d.rectangle([UX, UY, UX + UW, PANEL_BOTTOM], fill=DARK)
text(UX + 16, UY + 12, "UKRAINE — DRONE WAR", 17, (255, 190, 90), True)
text(UX + 16, UY + 34, "140 DRONES IN", 29, (255, 255, 255), True)
text(UX + 16, UY + 67, "ONE NIGHT", 29, (255, 255, 255), True)
UBLOCKS = [
    (
        "93 of the 140 were jet-powered Shahed drones (Ukrinform).",
        (235, 240, 248),
    ),
    (
        "101 downed or suppressed — Ukrainian Air Force figure, "
        "preliminary as of 07:30.",
        (235, 240, 248),
    ),
    (
        "Strikes hit 27 locations; at least 3 killed, 12+ wounded (AP).",
        (235, 240, 248),
    ),
    (
        "CLAIM: Russia says it intercepted 1,017 Ukrainian drones overnight.",
        (255, 205, 120),
    ),
    (
        "Zelenskyy to Al Jazeera (published 29 Nov): ready for a ceasefire "
        "at the contact line; rejects a deal making Ukraine \u201cpay for "
        "Russia's war\u201d.",
        (235, 240, 248),
    ),
]
UGAP, ULEAD = 4, 1.22
UBODY_Y = UY + 102
usize = fit_body_size(
    [t for t, _ in UBLOCKS],
    16.5,
    UW - 32,
    PANEL_BOTTOM - 12 - UBODY_Y,
    leading=ULEAD,
    gap=UGAP,
)
uy = UBODY_Y
for i, (utxt, ufill) in enumerate(UBLOCKS):
    if i:
        uy += UGAP
    uy = body(UX + 16, uy, utxt, usize, UW - 32, ufill, leading=ULEAD)

rule(474)

# ---------------------------------------------------------------- cards grid
CARDS = [
    (
        "GULF: MISSILES OVER SAUDI",
        "Saudi-led coalition intercepted 3 Houthi ballistic missiles — "
        "one at Riyadh, two in the Eastern Province; launchers in Saada "
        "destroyed, no civilian casualties (SPA). Pakistan is sending "
        "troops to Saudi Arabia amid the attacks (AP).",
    ),
    (
        "GAZA: TWO KILLED SUNDAY",
        "Two Palestinians were killed on 29 Nov; the toll since "
        "7 Oct 2023 stands at 74,790 dead and 176,336 wounded (QNA). "
        "The UN chief condemned the 27 Nov strike on an MSF team.",
    ),
    (
        "TAIWAN: NUCLEAR RESTART WINS",
        "Referendum passes: 7,434,677 yes to 4,557,768 no, on 62.8% "
        "turnout (vote 28 Nov, final result Sunday). Beijing's Taiwan "
        "Affairs Office, 29 Nov: \u201cReunification cannot be "
        "stopped\u201d (Reuters).",
    ),
    (
        "ICC VETTING LAPSE EXPOSED",
        "AP exclusive, 29 Nov: the ICC failed to fully vet complaints "
        "against 2 of its 14 judicial candidates; complaints touched "
        "7 of the 14 — and the states voting were never told.",
    ),
    (
        "DEEPMIND CHIEF, TO THE FT",
        "In an FT interview published 29 Nov, DeepMind's head says "
        "AI's next leap comes from recursive self-improvement — "
        "systems that learn to improve themselves.",
    ),
    (
        "JORDAN: CHURCH TOLL NOW 10",
        "A victim wounded in the 23 October church attack died on "
        "29 Nov — the death toll rises to 10 (AFP).",
    ),
]
CW, CHH, GAP = 309, 168, 12
for i, (title, txt) in enumerate(CARDS):
    cx = 28 + (i % 3) * (CW + GAP)
    cy = 478 + (i // 3) * (CHH + GAP)
    d.rectangle([cx, cy, cx + CW, cy + CHH], fill=CARD, outline=LINE, width=1)
    d.rectangle([cx, cy, cx + CW, cy + 30], fill=INK)
    tsize = fit_size(title, 16.5, CW - 18, bold=True)
    text(cx + 10, cy + 6, title, tsize, (255, 255, 255), True)
    body(cx + 10, cy + 40, txt, 15.5, CW - 20, INK, leading=1.3)

# ---------------------------------------------------------------- row 3 cards
RY = 838
d.rectangle([28, RY, 470, RY + 98], fill=CARD, outline=LINE, width=1)
text(38, RY + 7, "ECUADOR VOTES — NO RESULT YET", 16.5, RED, True)
body(
    38,
    RY + 30,
    "Local elections held Sunday amid El Niño floods; 34 polling "
    "stations moved. Quick count cancelled — the "
    "count is under way and no winner has been declared.",
    13.5,
    422,
    leading=1.25,
)
d.rectangle([482, RY, 724, RY + 98], fill=CARD, outline=LINE, width=1)
KATE_TITLE = "KATE'S \u201cHEAL\u201d PREMIERE"
text(492, RY + 7, KATE_TITLE, fit_size(KATE_TITLE, 16.5, 222, bold=True), INK, True)
body(
    492,
    RY + 30,
    "The Princess of Wales's documentary \u201cHeal\u201d premieres "
    "on the BBC on Sunday night.",
    13.5,
    222,
    leading=1.25,
)
d.rectangle([736, RY, 996, RY + 98], fill=CARD, outline=LINE, width=1)
EU_TITLE = "EUROPE'S SPACE PLAN"
text(746, RY + 7, EU_TITLE, fit_size(EU_TITLE, 16.5, 242, bold=True), INK, True)
body(
    746,
    RY + 30,
    "A €10bn first crewed space programme — ministers to decide "
    "15 Dec in Rome (Guardian).",
    13.5,
    240,
    leading=1.25,
)

# ---------------------------------------------------------------- thin line A11
text(
    28,
    941,
    "ALSO — A US DEA cartel tip hotline in Mexico sparks anger in "
    "Mexico City (CBS/AFP).",
    14,
    MUTE,
    False,
)

# ---------------------------------------------------------------- sport band
d.rectangle([28, 960, 996, 990], fill=INK)
SPORT_TXT = (
    "SPORT — F1 QATAR: ANTONELLI WINS (RUSSELL 2ND, PIASTRI 3RD, "
    "VERSTAPPEN 4TH) · ARSENAL 2–2 MAN CITY · REAL MADRID 1–2 ALAVÉS"
)
text(
    40,
    968,
    SPORT_TXT,
    fit_size(SPORT_TXT, 16.5, 946, bold=True),
    (255, 255, 255),
    True,
)

# ---------------------------------------------------------------- footer
text(
    28,
    998,
    "29 NOVEMBER — UN INTERNATIONAL DAY OF SOLIDARITY WITH THE "
    "PALESTINIAN PEOPLE",
    14,
    MUTE,
    True,
)

img.save(OUT_PATH, "PNG")
print("wrote", OUT_PATH)
