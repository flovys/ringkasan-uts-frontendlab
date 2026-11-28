# Ringkasan Materi UTS · FrontendLab (M1–M7)

Aplikasi web **100% frontend** untuk membaca, menguji ingatan, dan mempraktikkan ringkasan materi UTS mata kuliah FrontendLab (Modul `M1`–`M7`, dengan lingkup inti UTS pada `M1`–`M5`).

## Fitur Utama

- **Navigasi Modul & Kompilasi**: Baca per modul (`M1`–`M7`) atau seluruh materi dalam satu halaman (`Semua Materi`) dengan hash routing (`#m1`–`#m7`, `#all`).
- **Mode Uji Hafalan (*Active Recall*)**: Istilah kunci, judul, kalimat pengantar, dan kolom pertama tabel tetap terbaca jelas sementara **penjelasannya diburamkan**; klik atau tekan `Enter`/`Space` pada bagian buram untuk mengintip satu per satu, dan gunakan tombol **Tutup Lagi** untuk memburamkan ulang semuanya.
- **Diagram Alur SIAKAD Interaktif (M3)**: Visualisasi SVG interaktif dari diagram Mermaid dengan analisis *5 Whys* ketika setiap *node* diklik.
- **Eksperimen Konsep Langsung (`M1`–`M7`)**:
  - `M1`: Uji rasio kontras WCAG 2.2 AA
  - `M2`: Kalkulator skor prioritas RICE
  - `M3`: Duel spesifisitas CSS
  - `M4`: Flexbox playground
  - `M5`: CSS Grid (`auto-fit minmax`) & eksperimen Gestalt Proximity
  - `M6`: Simulasi array `filter`, `map`, dan `reduce`
  - `M7`: Demo tombol `aria-busy` & native `<dialog>`
- **Cek Pemahaman Cepat**: 12 soal latihan interaktif di akhir setiap modul (`M1`–`M7`, mendukung pilihan tunggal dan pilihan jamak) lengkap dengan pembahasan instan.
- **Tema Terang / Gelap & Export PDF (A4)**: Preferensi tema tersimpan di `localStorage`, dan halaman cetak A4 otomatis menonaktifkan blur hafalan serta menyembunyikan elemen kontrol interaktif (`.no-print`).
- **Responsif di Ponsel & Desktop**: Mendukung drawer navigasi mobile, tabel/blok kode yang dapat digeser horizontal, serta layout yang menyesuaikan ukuran layar.

## Teknologi yang Digunakan

- **React 19** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **react-markdown**, **remark-gfm**, **rehype-highlight**, dan **highlight.js**
- **lucide-react**

## Struktur Direktori

```text
web-ringkasan-uts/
├── .gitignore
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── InlineConceptLab.jsx
    │   ├── InlineModuleQuiz.jsx
    │   ├── MarkdownRenderer.jsx
    │   ├── MermaidDiagramBlock.jsx
    │   └── Sidebar.jsx
    ├── content/
    │   └── m1.md ... m7.md
    ├── data/
    │   ├── interactiveContent.js
    │   └── modules.js
    ├── styles/
    │   └── index.css
    └── utils/
        ├── recallSplit.js
        └── recallSplit.test.js
```

## Cara Menjalankan di Lokal

```bash
npm ci
npm run dev
```

*(Di PowerShell Windows apabila eksekusi skrip `npm.ps1` dibatasi, gunakan `npm.cmd ci` dan `npm.cmd run dev`.)*

Untuk menjalankan unit test dan build produksi statis:

```bash
node --test src/utils/recallSplit.test.js
npm run build
npm run preview
```

## Deploy ke Vercel

1. Push repositori ke GitHub.
2. Import repositori di **Vercel**.
3. Jika `web-ringkasan-uts` berada di dalam subfolder repositori, atur **Root Directory** ke `web-ringkasan-uts`.
4. Gunakan preset **Vite** (`Build Command`: `npm run build`, `Output Directory`: `dist`) lalu klik **Deploy**.
