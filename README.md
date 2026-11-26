# RYOMD NONTON — Cool Blue Design System v1.0

Frontend handoff untuk dua mode tema (light dan dark). Gunakan file CSS dan theme switcher; tabel di bawah adalah quick-reference onboarding. Dokumen audit lengkap dipelihara terpisah oleh reviewer aksesibilitas/QA.

## Isi paket
- `ryomd-nonton-theme.css` — design tokens, semantic aliases, komponen, state, focus-visible, reduced-motion.
- `ryomd-theme-switcher.js` — pemilih tema dengan penyimpanan localStorage dan API `window.RyomdTheme`.
- `preview.html` — preview mandiri.
- `README.md` — panduan implementasi dan quick-reference ini.

## Quick reference — pasangan PASS

Ambang mengikuti fungsi pasangan: teks normal minimal 4.5:1; indikator/batas komponen non-teks yang diperlukan minimal 3:1.

| Area | Light | Dark | Status |
|---|---:|---:|---|
| Primary text / page background | 13.83:1 | 16.47:1 | PASS |
| Secondary text / page background | 5.74:1 | 10.66:1 | PASS |
| Link / main surface | 7.56:1 | 8.89:1 | PASS |
| Input boundary / input surface | 3.74:1 | 4.75:1 | PASS |
| Theme-toggle boundary / surface-2 | 3.40:1 | 4.38:1 | PASS |
| Selected-nav indicator / selected background | 3.73:1 | 3.06:1 | PASS |
| Chart label / plot surface | 6.08:1 | 9.61:1 | PASS |

Hasil ini dihitung dari token pasangan yang tercantum. Tetap uji ulang pada hasil render bila ada opacity, gradient dinamis, poster, gambar, clipping, atau overlay.

## Aturan pemakaian skala biru

`--blue-50..900` adalah skala tonal absolut, bukan token peran. Jangan gunakan `var(--blue-*)` langsung sebagai background komponen.

| Kebutuhan | Token |
|---|---|
| Latar tint biru | `--primary-soft-bg` |
| Hover/active tint | `--primary-soft-hover-bg`, `--primary-soft-active-bg` |
| Selected navigation | `--nav-item-selected-bg`, `--nav-item-selected-text` |
| Border state yang harus tampak | `--primary-border-strong` |
| Border dekoratif | `--primary-border-subtle`, `--card-border` |
| Tombol primer | `--button-primary-bg` |
| Progress | `--primary-progress-fill` |
| Surface | `--surface`, `--surface-2`, `--surface-elevated` |
| Grafik | `--chart-1..3`, `--chart-label`, `--chart-grid` |

Gunakan alias semantik per mode. Jangan salin nilai alias light secara manual ke blok dark. Untuk grafik, jangan gunakan `--blue-*` mentah; bedakan seri dengan label, marker, atau pola selain warna.

## Integrasi

1. Salin `ryomd-nonton-theme.css` ke folder aset publik aplikasi.
2. Muat CSS setelah stylesheet dasar.
3. Muat `ryomd-theme-switcher.js` dengan `defer`.
4. Tambahkan kontrol tema:

```html
<button class="ryo-theme-toggle" type="button" data-theme-toggle aria-pressed="false">
  <span data-theme-toggle-label>Tema terang</span>
</button>
```

5. Gunakan `<html data-theme="light">` sebagai fallback. Bila belum ada pilihan tersimpan, switcher mengikuti preferensi sistem.
6. API: `window.RyomdTheme.set('dark')`, `window.RyomdTheme.set('light')`, atau `window.RyomdTheme.toggle()`.

## Contoh implementasi

- Tombol primer light: default `#1763A8`, hover `#124B7E`, active `#0B3154`; teks putih.
- Tombol primer dark: default `#75B7EF`, hover `#5FA9E9`, active `#4799E2`; teks navy `#0B1B2B`.
- Input: gunakan `--input-border`, `--input-border-hover`, dan `--focus-ring`. Error state memakai border 1px + inset shadow, latar, pesan teks, serta ikon.
- Kartu: `--surface` + `--card-border` + `--card-shadow`.
- Navbar: gunakan token selected-state, bukan skala biru mentah.
- Badge: semantic background + semantic text + ikon/label; jangan mengandalkan warna saja.

## Distribusi

Paket frontend ini sengaja tidak menyertakan `contrast.md`. Lampiran tersebut berisi tabel audit penuh dan keputusan aksesibilitas untuk reviewer/auditor serta review tahunan.
