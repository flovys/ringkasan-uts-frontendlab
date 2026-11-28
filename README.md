# Ringkasan Materi UTS · FrontendLab (M1–M7)

Aplikasi web **100% frontend** untuk membaca, menguji ingatan, dan mempraktikkan ringkasan materi UTS mata kuliah FrontendLab (Modul `M1`–`M7`, dengan lingkup inti UTS pada `M1`–`M5`).

## Fitur Utama

- **Navigasi Modul & Kompilasi**: Baca per modul (`M1`–`M7`) atau seluruh materi dalam satu halaman (`Semua Materi`) dengan hash routing (`#m1`–`#m7`, `#all`).
- **Mode Uji Hafalan (*Active Recall*)**: Samarkan istilah dan angka kunci di dalam materi, lalu klik untuk mengintip jawabannya saat mengulang bahan ujian.
- **Diagram Alur SIAKAD Interaktif (M3)**: Visualisasi SVG interaktif dari diagram Mermaid dengan analisis *5 Whys* ketika setiap *node* diklik.
- **Eksperimen Konsep Langsung (`M1`–`M7`)**:
  - `M1`: Uji rasio kontras WCAG 2.2 AA
  - `M2`: Kalkulator skor prioritas RICE
  - `M3`: Duel spesifisitas CSS
  - `M4`: Flexbox playground
  - `M5`: CSS Grid (`auto-fit minmax`) & eksperimen Gestalt Proximity
  - `M6`: Simulasi array `filter`, `map`, dan `reduce`
  - `M7`: Demo tombol `aria-busy` & native `<dialog>`
- **Cek Pemahaman Cepat**: 3 soal latihan interaktif di akhir setiap modul lengkap dengan pembahasan instan.
- **Tema Terang / Gelap & Export PDF (A4)**: Preferensi tema tersimpan di `localStorage`, dan halaman cetak A4 otomatis menyembunyikan elemen kontrol interaktif (`.no-print`).
- **Responsif di Ponsel & Desktop**: Mendukung drawer navigasi mobile, tabel/blok kode yang dapat digeser horizontal, serta layout yang menyesuaikan ukuran layar.

## Teknologi yang Digunakan

- **React 19** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **react-markdown**, **remark-gfm**, **rehype-highlight**, dan **highlight.js**
- **lucide-react**