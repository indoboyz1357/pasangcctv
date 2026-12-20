"""Menimpa badge watermark lama (CCTVGO.ID) dengan badge pasangcctv.my.id.

Foto adalah milik pemilik (keputusan pemilik 2026-12-20, lihat references/images.md).

Pakai:  python3 scripts/ganti-watermark.py <foto-masukan> <foto-keluaran> [x,y,lebar,tinggi]

Argumen ketiga (disarankan) adalah posisi badge lama dalam piksel, ditentukan dengan melihat
foto dalam ukuran penuh. Tanpa argumen itu, skrip mencoba mendeteksi badge sendiri. Deteksi
otomatis TIDAK selalu tepat (diuji 2026-12-20 pada 104 gambar: ada yang terlewat, salah
deteksi, dan tertutup sebagian), jadi hasilnya wajib dilihat sebelum dipakai.

Ukuran foto tidak diubah. Resize dan konversi akhir tetap dikerjakan di alur gambar.

Cara kerja: badge lama berupa kotak biru gelap (RGB 24, 34, 56) di salah satu pojok.
Di tiap pojok dicari baris yang padat piksel berwarna itu. Kumpulan
baris berurutan dengan tinggi wajar dianggap badge, lalu ditutup badge baru. Jika badge
tidak terdeteksi, skrip berhenti dengan kode 1 dan foto tidak ditulis.

Catatan: sharp di proyek ini tidak bisa menggambar teks (build WebAssembly tanpa font),
jadi skrip ini memakai Pillow.
"""

import sys
from PIL import Image, ImageDraw, ImageFont

BADGE_RGB = (24, 34, 56)
TOLERANCE = 16
FONT = "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf"
ACCENT = (245, 197, 24)
WHITE = (255, 255, 255)
BG = (10, 10, 10)


def is_badge(px):
    return all(abs(px[i] - BADGE_RGB[i]) <= TOLERANCE for i in range(3))


def find_badge(img):
    w, h = img.size
    pix = img.load()
    rw, rh = int(w * 0.45), int(h * 0.35)
    min_count = int(w * 0.06)
    corners = {
        "kiri atas": (0, 0), "kanan atas": (w - rw, 0),
        "kiri bawah": (0, h - rh), "kanan bawah": (w - rw, h - rh),
    }
    best = None
    for name, (x0, y0) in corners.items():
        rows = []  # (y, x_kiri, x_kanan) untuk baris yang padat piksel badge
        for y in range(y0, y0 + rh):
            xs = [x for x in range(x0, x0 + rw) if is_badge(pix[x, y])]
            if len(xs) < min_count:
                continue
            # ambil kelompok piksel terbesar saja (abaikan piksel liar dari isi foto,
            # misalnya layar monitor yang gelap kebiruan di sebelah badge)
            clusters, cur = [], [xs[0]]
            for x in xs[1:]:
                if x - cur[-1] > 40:
                    clusters.append(cur)
                    cur = []
                cur.append(x)
            clusters.append(cur)
            xs = max(clusters, key=len)
            if len(xs) < min_count:
                continue
            span = xs[-1] - xs[0] + 1
            # badge padat: minimal 25% dari rentangnya berwarna badge (baris teks hanya sekitar 30%)
            if len(xs) / span >= 0.25:
                rows.append((y, xs[0], xs[-1]))
        # kelompokkan baris berurutan (boleh bolong sampai 5 baris karena teks di dalam badge)
        groups, cur = [], []
        for r in rows:
            if cur and r[0] - cur[-1][0] > 6:
                groups.append(cur)
                cur = []
            cur.append(r)
        if cur:
            groups.append(cur)
        for g in groups:
            gh = g[-1][0] - g[0][0] + 1
            if not (h * 0.04 <= gh <= h * 0.2):
                continue
            # batas kiri dan kanan memakai median, supaya satu baris yang aneh tidak melebarkan kotak
            starts = sorted(r[1] for r in g)
            ends = sorted(r[2] for r in g)
            box = (starts[len(starts) // 2], g[0][0], ends[len(ends) // 2], g[-1][0])
            if not best or len(g) > best[1]:
                best = (name, len(g), box)
    return best


def draw_badge(img, box, margin=6):
    x0, y0, x1, y1 = box
    x0, y0 = max(0, x0 - margin), max(0, y0 - margin)
    x1, y1 = min(img.width - 1, x1 + margin), min(img.height - 1, y1 + margin)
    bw, bh = x1 - x0, y1 - y0
    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle((x0, y0, x1, y1), radius=int(bh * 0.18), fill=BG)
    parts = [("pasang", ACCENT), ("cctv.my.id", WHITE)]
    size = int(bh * 0.5)
    while size > 8:
        font = ImageFont.truetype(FONT, size)
        tw = sum(draw.textlength(t, font=font) for t, _ in parts)
        if tw <= bw * 0.86:
            break
        size -= 1
    asc, desc = font.getmetrics()
    x = x0 + (bw - tw) / 2
    y = y0 + (bh - (asc + desc)) / 2
    for text, color in parts:
        draw.text((x, y), text, font=font, fill=color)
        x += draw.textlength(text, font=font)
    return (x0, y0, bw, bh)


def main():
    if len(sys.argv) not in (3, 4):
        print("Pakai: python3 scripts/ganti-watermark.py <masukan> <keluaran> [x,y,lebar,tinggi]", file=sys.stderr)
        sys.exit(2)
    src, dst = sys.argv[1], sys.argv[2]
    img = Image.open(src).convert("RGB")
    if len(sys.argv) == 4:
        x, y, bw, bh = (int(v) for v in sys.argv[3].split(","))
        name, box = "posisi manual", (x, y, x + bw - 1, y + bh - 1)
    else:
        found = find_badge(img)
        if not found:
            print(f"Badge lama tidak terdeteksi di {src}. Foto tidak ditulis.", file=sys.stderr)
            sys.exit(1)
        name, _, box = found
        print("PERINGATAN: posisi dari deteksi otomatis, lihat hasilnya sebelum dipakai.", file=sys.stderr)
    x, y, bw, bh = draw_badge(img, box)
    img.save(dst, quality=90)
    print(f"{src}: badge di {name} ({bw}x{bh} di x={x}, y={y}) diganti -> {dst}")


if __name__ == "__main__":
    main()
