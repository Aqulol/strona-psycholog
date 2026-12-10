#!/usr/bin/env python3
"""Autorski zestaw ilustracji redakcyjnych (line-art) dla psychologplebaniak.pl.

Zasady (docs/BIBLIOTEKA-MEDIOW.md):
- bez ludzi, twarzy i sylwetek; każda ilustracja to jedna metafora dla jednej podstrony;
- paleta z wizytówki: ivory #FFFAF4 (linia główna), stal #9CAAB6 (linie pomocnicze),
  granat #01285A (jedyna plama koloru); tło przezroczyste, pod ciemny motyw strony;
- kreska 1.5 px niezależnie od skali (vector-effect), lekko drżąca jak pióro,
  więc rysunek nie wygląda jak wektorowy szablon.

Uruchomienie: python3 scripts/generate-illustrations.py  (deterministyczne, stałe ziarno)
Wynik: public/images/ilustracje/*.svg
"""
import math
import random
from pathlib import Path

W, H = 960, 640  # płótno robocze; plik wynikowy ma kadr 2:1 (frame)
IVORY, STEEL, NAVY = '#FFFAF4', '#9CAAB6', '#01285A'
OUT = Path(__file__).resolve().parent.parent / 'public' / 'images' / 'ilustracje'


def f(v):
    s = f'{v:.1f}'
    return s[:-2] if s.endswith('.0') else s


class Pen:
    """Linia jak z pióra: wolne, gładkie drżenie zamiast idealnej geometrii."""

    def __init__(self, seed, amp=1.4):
        self.r = random.Random(seed)
        self.amp = amp

    def wobble(self, pts):
        n = len(pts)
        if n < 3:
            return pts
        ph = [self.r.uniform(0, 6.28) for _ in range(4)]
        out = []
        for i, (x, y) in enumerate(pts):
            t = i / (n - 1)
            dx = self.amp * (math.sin(t * 7.1 + ph[0]) + 0.5 * math.sin(t * 17.3 + ph[1]))
            dy = self.amp * (math.sin(t * 6.3 + ph[2]) + 0.5 * math.sin(t * 15.7 + ph[3]))
            out.append((x + dx, y + dy))
        return out


def path_d(pts, closed=False):
    d = 'M' + ' '.join(f'{f(x)} {f(y)}' for x, y in pts[:1])
    d += 'L' + ' '.join(f'{f(x)} {f(y)}' for x, y in pts[1:])
    return d + ('Z' if closed else '')


def line(pts, stroke=IVORY, width=1.5, closed=False, fill='none', extra=''):
    return (f'<path d="{path_d(pts, closed)}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" '
            f'stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"{extra}/>')


def shape(pts, fill=NAVY):
    return f'<path d="{path_d(pts, True)}" fill="{fill}"/>'


def arc(cx, cy, r, a0, a1, n=160):
    return [(cx + r * math.cos(a0 + (a1 - a0) * i / n), cy + r * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]


def blob(cx, cy, r, seed, lumps=0.12, n=140, sx=1.0, sy=1.0):
    rr = random.Random(seed)
    k = [(rr.uniform(-lumps, lumps) * w, rr.uniform(0, 6.28), m) for m, w in ((2, 1.0), (3, 0.7), (4, 0.25))]
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n
        rad = r * (1 + sum(amp * math.sin(m * a + ph) for amp, ph, m in k))
        pts.append((cx + rad * math.cos(a) * sx, cy + rad * math.sin(a) * sy))
    return pts


def frame(body, ratio=2.0, pad=0.07):
    """Kadr 2:1 przycięty do rysunku, żeby ilustracja nie wnosiła pustych marginesów do układu."""
    import re
    xs, ys = [], []
    for el in body:
        for d in re.findall(r' d="([^"]+)"', el):
            nums = [float(v) for v in re.findall(r'-?\d+(?:\.\d+)?', d)]
            xs += nums[0::2]
            ys += nums[1::2]
        for cx, cy, r in re.findall(r'cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"', el):
            xs += [float(cx) - float(r), float(cx) + float(r)]
            ys += [float(cy) - float(r), float(cy) + float(r)]
    x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
    w, h = x1 - x0, y1 - y0
    w, h = w * (1 + 2 * pad), h * (1 + 2 * pad)
    if w / h < ratio:
        w = h * ratio
    else:
        h = w / ratio
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    return cx - w / 2, cy - h / 2, w, h


def svg(name, title, body):
    vx, vy, vw, vh = frame(body)
    content = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{f(vx)} {f(vy)} {f(vw)} {f(vh)}" width="960" height="480" '
               f'role="img" aria-labelledby="t"><title id="t">{title}</title>{"".join(body)}</svg>\n')
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f'{name}.svg').write_text(content, encoding='utf-8')
    return name, len(content.encode())


def relacja():
    """Strona główna, „Jak pracuję?”: dwa otwarte okręgi, część wspólna w granacie."""
    p = Pen(11)
    c1, c2, r = (392, 320), (568, 320), 176
    d = (c2[0] - c1[0]) / 2
    h = math.sqrt(r * r - d * d)
    a = math.atan2(h, d)
    lens = arc(*c1, r, -a, a, 60) + arc(*c2, r, math.pi - a, math.pi + a, 60)
    return svg('relacja', 'Dwa otwarte okręgi zachodzące na siebie', [
        shape(lens),
        line(p.wobble(arc(*c1, r, math.radians(200), math.radians(200 + 334)))),
        line(p.wobble(arc(*c2, r, math.radians(-20), math.radians(-20 + 334)))),
    ])


def wzorzec():
    """Psychoterapia psychodynamiczna: pętle się powtarzają, ostatnia zmienia kierunek."""
    p = Pen(23, 1.2)

    def loops(x0, y0, count, k=1.0):
        pts = []
        for i in range(count * 90 + 1):
            t = i / 90 * 2 * math.pi
            pts.append((x0 + 34 * t + 62 * k * math.sin(t), y0 - 62 * k * math.cos(t) + 62 * k))
        return pts

    main = loops(120, 290, 3)
    end = main[-1]
    exit_pts = [(end[0] + 5 * i, end[1] - 0.02 * (5 * i) ** 1.5) for i in range(1, 36)]
    echo = [(x - 18, y + 26) for x, y in loops(120, 290, 2)]
    return svg('wzorzec', 'Linia zatacza powtarzające się pętle i przy ostatniej zmienia kierunek', [
        line(echo, STEEL, 1, extra=' stroke-dasharray="2 7" opacity=".7"'),
        line(p.wobble(main + exit_pts)),
        f'<circle cx="{f(end[0])}" cy="{f(end[1])}" r="11" fill="{NAVY}" stroke="{IVORY}" stroke-width="1.5" vector-effect="non-scaling-stroke"/>',
    ])


def przeniesienie():
    """TFP: kształt rzucony na płaszczyznę wraca na niej powiększony i zmieniony."""
    p = Pen(37, 1.0)
    src = blob(250, 330, 46, 5, 0.1)
    plane = [(620, 130), (790, 80), (790, 560), (620, 510)]
    proj = blob(705, 322, 98, 5, 0.18, sx=0.62, sy=1.08)
    rays = ''.join(line([(250 + 30 * math.cos(a), 330 + 30 * math.sin(a)), (705 + 55 * math.cos(a), 322 + 104 * math.sin(a))],
                        STEEL, 1, extra=' stroke-dasharray="3 8"') for a in (-1.15, -0.4, 0.4, 1.15))
    return svg('przeniesienie', 'Kształt rzucony na płaszczyznę wraca na niej powiększony i zmieniony', [
        rays,
        line(p.wobble(plane + plane[:1]), STEEL, 1.5),
        shape(proj),
        line(Pen(38, 0.8).wobble(proj + proj[:1])),
        line(p.wobble(src + src[:1])),
    ])


def tozsamosc():
    """Psychoterapia młodzieży: od rozproszonych fragmentów do spójnej formy."""
    body = [line([(90, 430), (870, 430)], STEEL, 1, extra=' opacity=".8"')]
    for i in range(5):
        cx = 150 + i * 165
        pts = blob(cx, 320, 64, 60 + i, 0.14 - i * 0.02)
        n = len(pts)
        gaps = 4 - i  # coraz mniej przerw
        if i == 4:
            body.append(shape(pts))
            body.append(line(Pen(70).wobble(pts + pts[:1])))
            continue
        segs = 3 + gaps
        seglen = n // segs
        for s in range(segs):
            keep = int(seglen * (1 - 0.11 * gaps))
            a = s * seglen + (s * 7 * i) % 5
            seg = [pts[(a + j) % n] for j in range(keep)]
            jitter = (gaps * 5 * math.cos(s * 2.1), gaps * 5 * math.sin(s * 1.7))
            body.append(line(Pen(80 + i * 10 + s, 0.8).wobble([(x + jitter[0], y + jitter[1]) for x, y in seg])))
    return svg('tozsamosc', 'Rząd kształtów przechodzących od rozproszonych fragmentów do spójnej formy', body)


def granice():
    """Psychoterapia dorosłych: linia z przerwą, przez którą biegnie łącząca nić."""
    p = Pen(91, 1.0)
    left = blob(290, 320, 104, 9, 0.06)
    right = blob(670, 320, 92, 13, 0.09, sx=0.96, sy=1.04)
    return svg('granice', 'Dwie formy oddzielone linią z przerwą, przez którą biegnie łącząca je nić', [
        shape(left),
        line(Pen(92, 0.8).wobble(left + left[:1])),
        line(p.wobble(right + right[:1])),
        line(Pen(93, 0.6).wobble([(480, 90 + 3 * i) for i in range(67)])),
        line(Pen(94, 0.6).wobble([(480, 360 + 3 * i) for i in range(64)])),
        line(Pen(95, 2.0).wobble([(394 + 3 * i, 320 + 10 * math.sin(i / 58 * math.pi)) for i in range(59)]), STEEL, 1),
    ])


def odleglosc():
    """Psychoterapia online: dwa odległe okna połączone jedną linią."""
    def window(x, y, w, h, seed):
        pp = Pen(seed, 0.8)
        return [shape([(x + 14, y + 14), (x + w - 14, y + 14), (x + w - 14, y + h - 14), (x + 14, y + h - 14)]),
                line(pp.wobble([(x, y), (x + w, y), (x + w, y + h), (x, y + h), (x, y)])),
                line(pp.wobble([(x + w / 2, y + 14), (x + w / 2, y + h - 14)]), STEEL, 1),
                line([(x - 16, y + h + 10), (x + w + 16, y + h + 10)], STEEL, 1)]
    thread = [(206 + 548 * i / 80, 300 + 70 * math.sin(math.pi * i / 80)) for i in range(81)]
    return svg('odleglosc', 'Dwa odległe okna połączone jedną cienką linią',
               window(110, 200, 96, 200, 101) + window(754, 160, 96, 200, 102) + [line(Pen(103, 1.2).wobble(thread))])


def prog():
    """Kontakt: uchylone drzwi, zza których na podłogę pada smuga światła."""
    p = Pen(111, 0.9)
    floor_y = 470
    door = [(430, 150), (560, 150), (560, floor_y), (430, floor_y)]
    leaf = [(430, 150), (372, 178), (372, floor_y + 28), (430, floor_y)]
    light = [(450, floor_y), (560, floor_y), (700, 600), (380, 600)]
    return svg('prog', 'Uchylone drzwi i smuga światła na podłodze', [
        shape(door, IVORY + '" opacity=".9'),
        shape(light, IVORY + '" opacity=".13'),
        shape(leaf),
        line(p.wobble([(80, floor_y), (880, floor_y)]), STEEL, 1),
        line(p.wobble(door + door[:1])),
        line(Pen(112, 0.8).wobble(leaf)),
        line([(450, floor_y), (380, 600)], STEEL, 1, extra=' stroke-dasharray="2 6"'),
        line([(560, floor_y), (700, 600)], STEEL, 1, extra=' stroke-dasharray="2 6"'),
    ])


def porzadek():
    """Konsultacja: rozrzucone kreski stopniowo układają się w równe linie."""
    rr = random.Random(121)
    body = [shape([(660, 170), (860, 170), (860, 470), (660, 470)])]
    for col in range(7):
        x = 100 + col * 78
        order = col / 6
        for row in range(6):
            y = 190 + row * 52 + rr.uniform(-40, 40) * (1 - order)
            ang = rr.uniform(-1.3, 1.3) * (1 - order) ** 1.4
            ln = 26 + 18 * order
            body.append(line(Pen(130 + col * 10 + row, 0.5).wobble(
                [(x + (t - 6) * ln / 12 * math.cos(ang), y + (t - 6) * ln / 12 * math.sin(ang)) for t in range(13)]),
                IVORY if col < 6 else STEEL, 1.5))
    for row in range(6):
        y = 205 + row * 48
        body.append(line(Pen(200 + row, 0.6).wobble([(690 + 3.5 * t, y) for t in range(41 - (row % 3) * 6)])))
    return svg('porzadek', 'Rozrzucone kreski stopniowo układają się w równe linie', body)


if __name__ == '__main__':
    for fn in (relacja, wzorzec, przeniesienie, tozsamosc, granice, odleglosc, prog, porzadek):
        name, size = fn()
        print(f'{name}.svg  {size / 1024:.1f} KB')
