export const MODULE_QUICK_QUIZZES = {
  m1: [
    {
      id: 'm1-q1',
      question:
        'Tombol "Simpan KRS" diam tanpa indikator loading selama 5 detik setelah diklik. Heuristik Nielsen mana yang dilanggar?',
      options: [
        'H1 — Visibilitas status sistem',
        'H6 — Mengenali, bukan mengingat',
        'H8 — Desain estetis & minimalis',
      ],
      correctIndex: 0,
      explanation:
        'H1 menuntut sistem selalu memberi umpan balik status yang jelas (mis. spinner atau teks "Menyimpan...") saat memproses aksi pengguna.',
    },
    {
      id: 'm1-q2',
      question:
        'Menurut WCAG 2.2 Level AA, berapakah rasio kontras teks normal dan ukuran target sentuh minimum?',
      options: [
        'Kontras 3:1 dan target 16×16 px',
        'Kontras 4,5:1 dan target 24×24 px CSS',
        'Kontras 7:1 dan target 32×32 px CSS',
      ],
      correctIndex: 1,
      explanation:
        'WCAG 2.2 AA mensyaratkan kontras minimal 4,5:1 untuk teks normal (3:1 untuk teks besar) dan target sentuh minimal 24×24 px CSS (44×44 px direkomendasikan di ponsel).',
    },
    {
      id: 'm1-q3',
      question:
        'Metrik Core Web Vitals pengganti FID yang mengukur kecepatan respons interaksi (baik ≤ 200 ms) adalah:',
      options: ['LCP', 'INP', 'CLS'],
      correctIndex: 1,
      explanation:
        'INP (Interaction to Next Paint) menggantikan FID sejak Maret 2024 dengan ambang batas baik ≤ 200 ms.',
    },
  ],
  m2: [
    {
      id: 'm2-q1',
      question:
        'Pertanyaan survei "Apakah menu kantin enak dan harganya murah?" termasuk kesalahan:',
      options: [
        'Leading question',
        'Double-barreled question (ganda)',
        'Future prediction',
      ],
      correctIndex: 1,
      explanation:
        'Pertanyaan ini menanyakan dua hal berbeda sekaligus (rasa dan harga) sehingga harus dipecah menjadi dua pertanyaan terpisah.',
    },
    {
      id: 'm2-q2',
      question:
        'Mengapa Median dipilih daripada Mean untuk data waktu tunggu antrean?',
      options: [
        'Karena median tahan terhadap nilai ekstrem (outlier)',
        'Karena median selalu lebih besar dari mean',
        'Karena mean tidak bisa dipakai pada data menit',
      ],
      correctIndex: 0,
      explanation:
        'Nilai pencilan ekstrem (outlier) menarik rata-rata (Mean) naik/turun drastis, sedangkan Median tetap menunjukkan titik tengah mayoritas responden.',
    },
    {
      id: 'm2-q3',
      question:
        'Jika Reach = 500, Impact = 2, Confidence = 80% (0,8), dan Effort = 2, berapa skor RICE-nya?',
      options: ['200', '400', '800'],
      correctIndex: 1,
      explanation:
        'RICE = (500 × 2 × 0,8) ÷ 2 = 800 ÷ 2 = 400.',
    },
  ],
  m3: [
    {
      id: 'm3-q1',
      question:
        'Manakah rumusan Point of View (POV) yang benar dan bebas solusi?',
      options: [
        'Mahasiswa butuh aplikasi React agar pengisian KRS tidak gagal',
        'Mahasiswa via ponsel perlu menyelesaikan KRS sekali kirim karena hanya 29% berhasil akibat sesi 10 menit habis di tabel lebar',
        'Mahasiswa malas membaca panduan sehingga KRS sering error',
      ],
      correctIndex: 1,
      explanation:
        'POV wajib memakai format [Pengguna spesifik] perlu [kebutuhan kata kerja] karena [insight data], tanpa menyebut teknologi dan tanpa menyalahkan pengguna.',
    },
    {
      id: 'm3-q2',
      question:
        'Mana yang menang antara #nav .item a dan ul li.aktif:hover ?',
      options: [
        '#nav .item a dengan tuple (1, 1, 1)',
        'ul li.aktif:hover dengan tuple (0, 2, 2)',
        'Seri, yang ditulis terakhir menang',
      ],
      correctIndex: 0,
      explanation:
        'Urutan tuple adalah (ID, Class/Attr/Pseudo-class, Element). Nilai 1 pada kolom ID di #nav .item a (1, 1, 1) mengalahkan (0, 2, 2).',
    },
    {
      id: 'm3-q3',
      question:
        'Dengan box-sizing: border-box, jika width: 200px, padding: 20px, border: 2px, berapa lebar total kotak?',
      options: ['200 px', '240 px', '244 px'],
      correctIndex: 0,
      explanation:
        'Pada border-box, properti width sudah mencakup content + padding + border sehingga lebar kotak tetap 200 px.',
    },
  ],
  m4: [
    {
      id: 'm4-q1',
      question: 'Manakah penulisan User Story yang valid?',
      options: [
        'Sebagai developer, saya ingin memakai Flexbox agar rapi',
        'Sebagai mahasiswa, saya ingin melihat status "Habis" di menu agar tidak memesan stok kosong',
        'Aplikasi harus memuat halaman dalam ≤ 2,5 detik',
      ],
      correctIndex: 1,
      explanation:
        'User Story harus berfokus pada peran pengguna akhir, tujuan, dan manfaatnya—bukan peran developer atau NFR performa.',
    },
    {
      id: 'm4-q2',
      question:
        'Saat flex-direction: column aktif, properti mana yang meratakan item secara HORIZONTAL?',
      options: ['justify-content', 'align-items', 'flex-wrap'],
      correctIndex: 1,
      explanation:
        'flex-direction: column memutar main axis menjadi vertikal (justify-content) dan cross axis menjadi horizontal (align-items).',
    },
    {
      id: 'm4-q3',
      question: 'Syarat wajib agar kalimat NFR dapat diuji di UTS adalah:',
      options: [
        'Menyebutkan framework CSS yang dipakai',
        'Mencantumkan metrik, angka ambang batas, dan alat ujinya',
        'Ditulis dalam format Given–When–Then',
      ],
      correctIndex: 1,
      explanation:
        'NFR harus terukur (mis. LCP ≤ 2,5 s diuji dengan Lighthouse; 0 horizontal overflow 320–1440 px diuji dengan DevTools Device Mode).',
    },
  ],
  m5: [
    {
      id: 'm5-q1',
      question:
        'Harga berada rapat 8 px di bawah nama menu, sementara jarak antar kartu 24 px. Prinsip Gestalt apa yang diterapkan?',
      options: ['Proximity (Kedekatan)', 'Similarity (Kesamaan)', 'Linear Flow'],
      correctIndex: 0,
      explanation:
        'Proximity mengelompokkan elemen yang berdekatan, diperkuat aturan jarak dalam kelompok < jarak antarkelompok.',
    },
    {
      id: 'm5-q2',
      question:
        'Untuk 3–5 menu utama aplikasi ponsel, pola navigasi mana yang paling mudah ditemukan pengguna?',
      options: [
        'Hamburger menu tersembunyi di pojok',
        'Bottom tab bar terlihat langsung dengan label teks',
        'Wizard linear tanpa tab',
      ],
      correctIndex: 1,
      explanation:
        'Menu yang terlihat langsung (bottom tab bar 3–5 menu berlabel) ditemukan dan dipakai jauh lebih sering daripada hamburger menu.',
    },
    {
      id: 'm5-q3',
      question:
        'Properti mana yang paling tepat untuk galeri kartu responsif 2 dimensi tanpa @media query?',
      options: [
        'display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr))',
        'display: flex; flex-direction: column',
        'box-sizing: content-box',
      ],
      correctIndex: 0,
      explanation:
        'CSS Grid dengan repeat(auto-fit, minmax(160px, 1fr)) menyesuaikan jumlah kolom otomatis sesuai lebar kontainer.',
    },
  ],
  m6: [
    {
      id: 'm6-q1',
      question: 'Apa arti pendekatan deklaratif UI = f(state)?',
      options: [
        'DOM diperbarui manual dengan querySelector tiap klik',
        'Tampilan dideskripsikan dari state, dan framework otomatis memperbarui DOM saat state berubah',
        'HTML ditulis tanpa JavaScript sama sekali',
      ],
      correctIndex: 1,
      explanation:
        'Pendekatan deklaratif menjaga sinkronisasi tampilan secara otomatis setiap kali state aplikasi berubah.',
    },
    {
      id: 'm6-q2',
      question:
        'Mengapa kita wajib memakai el.textContent alih-alih el.innerHTML untuk menampilkan input user?',
      options: [
        'Agar teks otomatis rata tengah',
        'Untuk mencegah injeksi skrip HTML/XSS',
        'Karena innerHTML tidak bekerja pada <li>',
      ],
      correctIndex: 1,
      explanation:
        'textContent menyisipkan string sebagai teks biasa sehingga tag HTML berbahaya tidak dieksekusi browser (cegah XSS).',
    },
    {
      id: 'm6-q3',
      question: 'Apa tujuan Analisis Sensitivitas pada Matriks Keputusan Berbobot?',
      options: [
        'Menguji apakah pergeseran bobot kriteria utama mengubah pemenang',
        'Mengukur ukuran bundel JS dalam kilobyte',
        'Menentukan jumlah kolom CSS Grid',
      ],
      correctIndex: 0,
      explanation:
        'Jika menggeser bobot sedikit saja mengubah pemenang, keputusan bersifat sensitif dan asumsi bobot perlu didiskusikan ulang.',
    },
  ],
  m7: [
    {
      id: 'm7-q1',
      question:
        'Elemen HTML semantik mana yang otomatis mengelola focus trap & tombol Escape saat dipanggil `.showModal()`?',
      options: ['<div role="dialog">', '<dialog>', '<section>'],
      correctIndex: 1,
      explanation:
        'Native <dialog> dengan .showModal() memberi focus trap, Escape, dan ::backdrop secara bawaan browser.',
    },
    {
      id: 'm7-q2',
      question:
        'Atribut ARIA apa yang menghubungkan <input> dengan teks pesan galat di bawahnya?',
      options: ['aria-describedby + aria-invalid="true"', 'aria-busy="true"', 'aria-expanded="false"'],
      correctIndex: 0,
      explanation:
        'aria-describedby menunjuk ke ID pesan galat agar dibaca screen reader, sedangkan aria-invalid="true" menandai status tidak valid.',
    },
    {
      id: 'm7-q3',
      question: 'Apa cakupan materi & aturan pelaksanaan UTS Minggu 8?',
      options: [
        '5 soal uraian/studi kasus M1–M5 (CPMK061-1 s.d. CPMK081-2), Zona Merah tanpa AI',
        'Pilihan ganda M1–M7 dengan AI bebas',
        'Hanya materi M6–M7',
      ],
      correctIndex: 0,
      explanation:
        'UTS Minggu 8 menguji 5 soal uraian/studi kasus lingkup M1–M5 di lab komputer mode terkunci (Zona Merah: tanpa AI).',
    },
  ],
};
