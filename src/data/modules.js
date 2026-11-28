import m1Content from '../content/m1.md?raw';
import m2Content from '../content/m2.md?raw';
import m3Content from '../content/m3.md?raw';
import m4Content from '../content/m4.md?raw';
import m5Content from '../content/m5.md?raw';
import m6Content from '../content/m6.md?raw';
import m7Content from '../content/m7.md?raw';

export const MODULES = [
  {
    id: 'm1',
    code: 'M1',
    shortTitle: 'Pengantar Frontend & UI/UX',
    title: 'Pengantar Pemrograman Frontend & Identifikasi Masalah UI/UX',
    cpmk: 'CPMK061-1',
    isUtsCore: true,
    content: m1Content,
  },
  {
    id: 'm2',
    code: 'M2',
    shortTitle: 'Analisis Kebutuhan Berbasis Data',
    title: 'Analisis Kebutuhan Pengguna untuk Antarmuka Berbasis Data',
    cpmk: 'CPMK061-2',
    isUtsCore: true,
    content: m2Content,
  },
  {
    id: 'm3',
    code: 'M3',
    shortTitle: 'Pernyataan Masalah & Dasar CSS',
    title: 'Penyusunan Pernyataan Masalah Frontend Berdasarkan Studi Kasus',
    cpmk: 'CPMK061-3',
    isUtsCore: true,
    content: m3Content,
  },
  {
    id: 'm4',
    code: 'M4',
    shortTitle: 'Kebutuhan FR/NFR & Flexbox',
    title: 'Identifikasi Kebutuhan Fungsional & Non-Fungsional dalam Perancangan UI',
    cpmk: 'CPMK081-1',
    isUtsCore: true,
    content: m4Content,
  },
  {
    id: 'm5',
    code: 'M5',
    shortTitle: 'Arsitektur Layout & CSS Grid',
    title: 'Perancangan Arsitektur Layout & Navigasi Halaman',
    cpmk: 'CPMK081-2',
    isUtsCore: true,
    content: m5Content,
  },
  {
    id: 'm6',
    code: 'M6',
    shortTitle: 'Pemilihan Framework & Dasar JS',
    title: 'Pemilihan Framework Frontend Berdasarkan Kebutuhan Proyek',
    cpmk: 'CPMK081-3',
    isUtsCore: false,
    content: m6Content,
  },
  {
    id: 'm7',
    code: 'M7',
    shortTitle: 'Implementasi Komponen & Info UTS',
    title: 'Implementasi Komponen Dasar Antarmuka dengan HTML, CSS, & JavaScript',
    cpmk: 'CPMK082-1',
    isUtsCore: false,
    content: m7Content,
  },
];
