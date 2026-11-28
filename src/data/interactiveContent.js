export const MODULE_QUICK_QUIZZES = {
  m1: [
    {
      id: 'm1-q1',
      question: 'Manakah pembagian peran tiga teknologi inti frontend yang paling tepat?',
      options: [
        'HTML mengatur interaksi, CSS mengatur struktur, JavaScript mengatur warna',
        'HTML mengatur struktur & makna konten, CSS mengatur tampilan, JavaScript mengatur perilaku/interaksi',
        'HTML mengatur tampilan, CSS mengatur logika, JavaScript mengatur database',
        'HTML dan CSS sama-sama bahasa pemrograman, JavaScript hanya untuk animasi',
      ],
      correctIndex: 1,
      explanation:
        'HTML = struktur/makna, CSS = presentasi, JavaScript = perilaku. Memisahkan ketiganya membuat kode lebih mudah dirawat dan lebih aksesibel.',
    },
    {
      id: 'm1-q2',
      question:
        'Seorang teman menyarankan memulai proyek React baru dengan Create React App (CRA). Tanggapan yang paling tepat pada 2026 adalah…',
      options: [
        'Setuju, CRA adalah cara resmi yang direkomendasikan tim React',
        'CRA wajib dipakai agar bisa memakai React 19',
        'Sebaiknya menulis React tanpa alat apa pun karena build tool sudah tidak dipakai',
        'Sebaiknya memakai Vite atau framework seperti Next.js, karena CRA sudah dihentikan (deprecated) sejak Februari 2025',
      ],
      correctIndex: 3,
      explanation:
        'Tim React menghentikan CRA pada Februari 2025. Untuk SPA gunakan build tool seperti Vite; untuk aplikasi penuh gunakan framework seperti Next.js.',
    },
    {
      id: 'm1-q3',
      question:
        'Standar aksesibilitas web yang berstatus W3C Recommendation dan menjadi acuan audit pada 2026 adalah…',
      options: ['WCAG 1.0', 'WCAG 3.0 (sudah final)', 'WCAG 2.2', 'ISO 9001'],
      correctIndex: 2,
      explanation:
        'WCAG 2.2 adalah Recommendation yang berlaku. WCAG 3.0 masih berstatus Working Draft.',
    },
    {
      id: 'm1-q4',
      question:
        'Saat checkout, kotak "Tambah asuransi pengiriman Rp15.000" sudah tercentang otomatis dan tulisannya kecil di bagian bawah. Praktik ini termasuk…',
      options: [
        'Praktik standar yang dianjurkan',
        'Fitur fleksibilitas bagi pengguna ahli',
        'Desain minimalis',
        'Pola menyesatkan (dark pattern) jenis sneak into basket',
      ],
      correctIndex: 3,
      explanation:
        'Menambahkan biaya tanpa persetujuan aktif pengguna adalah dark pattern. Selain tidak etis, praktik ini merusak kepercayaan pengguna.',
    },
    {
      id: 'm1-q5',
      multi: true,
      question:
        'Pada Maret 2026, paket npm populer axios sempat dibajak dan versi berbahayanya terunduh otomatis oleh banyak proyek. Langkah mana yang membantu mengurangi risiko serupa? (pilih semua yang benar)',
      options: [
        'Meng-commit lockfile (package-lock.json) dan memasang dengan npm ci',
        'Menjalankan npm audit dan memantau peringatan keamanan',
        'Membatasi jumlah dependensi; memakai fitur bawaan seperti fetch bila cukup',
        'Selalu memasang versi terbaru semua paket setiap hari tanpa memeriksa',
      ],
      correctIndices: [0, 1, 2],
      explanation:
        'Lockfile mengunci versi yang sudah diuji, dependensi yang sedikit memperkecil permukaan serangan, dan audit membantu deteksi dini. Memperbarui membabi buta justru bisa menarik versi berbahaya.',
    },
    {
      id: 'm1-q6',
      multi: true,
      question:
        'Manakah yang termasuk metrik Core Web Vitals yang berlaku saat ini? (pilih semua yang benar)',
      options: [
        'CLS (Cumulative Layout Shift)',
        'INP (Interaction to Next Paint)',
        'FID (First Input Delay)',
        'LCP (Largest Contentful Paint)',
      ],
      correctIndices: [0, 1, 3],
      explanation:
        'Core Web Vitals = LCP (≤ 2,5 detik), INP (≤ 200 ms), dan CLS (≤ 0,1). FID sudah digantikan INP sejak Maret 2024.',
    },
    {
      id: 'm1-q7',
      question: 'Pernyataan mana yang paling tepat menggambarkan perbedaan UI dan UX?',
      options: [
        'UI dan UX adalah istilah yang sama, hanya beda bahasa',
        'UI adalah elemen yang dilihat dan disentuh pengguna; UX adalah keseluruhan pengalaman pengguna saat mencapai tujuannya',
        'UX hanya soal warna dan tipografi, sedangkan UI soal alur bisnis',
        'UI dikerjakan backend, UX dikerjakan frontend',
      ],
      correctIndex: 1,
      explanation:
        'UI (user interface) = tombol, teks, warna, tata letak. UX (user experience) = seluruh pengalaman: apakah pengguna mudah, cepat, dan nyaman mencapai tujuan. UI yang cantik belum tentu UX-nya baik.',
    },
    {
      id: 'm1-q8',
      question:
        'Kolom tanggal lahir berupa teks bebas sehingga pengguna menulis "12-13-2005" atau "kemarin" dan baru ditolak saat dikirim. Perbaikan terbaik menurut heuristik H5 (pencegahan kesalahan) adalah…',
      options: [
        'Mengubah warna kolom menjadi merah',
        'Menampilkan pesan error yang lebih panjang setelah formulir dikirim',
        'Menambahkan halaman FAQ tentang format tanggal',
        'Memakai input tanggal (date picker) dengan batas tanggal yang masuk akal',
      ],
      correctIndex: 3,
      explanation:
        'Lebih baik mencegah kesalahan sejak awal (batasan input, pilihan yang valid) daripada sekadar memberi pesan error setelahnya.',
    },
    {
      id: 'm1-q9',
      question:
        'Kamu ingin melihat file apa saja yang diunduh halaman beserta ukurannya dan berapa lama waktu muatnya. Panel DevTools yang tepat adalah…',
      options: ['Elements', 'Application', 'Network', 'Console'],
      correctIndex: 2,
      explanation:
        'Panel Network menampilkan setiap request, status, ukuran, dan waterfall waktu muat.',
    },
    {
      id: 'm1-q10',
      question:
        'Di halaman A tombol utama berwarna biru bertuliskan "Simpan", sedangkan di halaman B tombol utama berwarna abu-abu bertuliskan "Commit". Masalah ini termasuk…',
      options: [
        'H4 · Konsistensi & standar',
        'H1 · Visibilitas status sistem',
        'H5 · Pencegahan kesalahan',
        'H9 · Pemulihan dari kesalahan',
      ],
      correctIndex: 0,
      explanation:
        'Elemen yang fungsinya sama harus tampil dan berbahasa sama. Inkonsistensi memaksa pengguna menebak.',
    },
    {
      id: 'm1-q11',
      multi: true,
      question:
        'Perhatikan cuplikan HTML berikut. Masalah aksesibilitas apa saja yang ada? (pilih semua yang benar)',
      code: `<h1>Toko Buku</h1>\n<img src="promo.jpg">\n<p style="color:#c8c8c8; background:#ffffff">Diskon 50% hari ini</p>\n<button><svg>…ikon keranjang…</svg></button>`,
      options: [
        'Kontras teks abu-abu muda di atas putih terlalu rendah',
        'Tombol hanya berisi ikon tanpa nama yang bisa dibacakan (mis. aria-label)',
        'Judul halaman memakai <h1>',
        'Gambar tidak memiliki atribut alt',
      ],
      correctIndices: [0, 1, 3],
      explanation:
        'Gambar tanpa alt, kontras rendah (≈1,7:1), dan tombol ikon tanpa nama aksesibel adalah masalah umum. Memakai <h1> untuk judul justru benar.',
    },
    {
      id: 'm1-q12',
      question: 'Label "Baseline Widely available" pada dokumentasi MDN/web.dev berarti fitur tersebut…',
      options: [
        'Sudah didukung di semua browser utama (Chrome, Edge, Firefox, Safari) dan relatif aman dipakai',
        'Sudah usang dan akan dihapus',
        'Hanya bisa dipakai di Chrome',
        'Masih eksperimental dan harus diaktifkan lewat flag',
      ],
      correctIndex: 0,
      explanation:
        'Baseline menandai fitur yang sudah didukung di semua browser utama. "Newly available" berarti baru saja didukung semua; "Widely available" berarti sudah didukung sekitar 30 bulan atau lebih.',
    },
  ],
  m2: [
    {
      id: 'm2-q1',
      question: 'Tujuan validasi kebutuhan dengan stakeholder adalah…',
      options: [
        'Mengganti riset pengguna',
        'Memastikan kebutuhan yang disusun benar, lengkap, dan disepakati sebelum desain dibuat',
        'Meminta stakeholder menggambar desain',
        'Menunda proyek',
      ],
      correctIndex: 1,
      explanation:
        'Validasi mencegah salah paham yang mahal diperbaiki setelah desain atau kode dibuat.',
    },
    {
      id: 'm2-q2',
      question:
        'Temuan: kepuasan rata-rata 1,9 untuk yang menunggu > 15 menit dan 3,8 untuk yang ≤ 15 menit. Kebutuhan antarmuka yang paling tepat diturunkan adalah…',
      options: [
        'Pengguna perlu memesan lebih awal dan tahu kapan pesanan siap (pesan dari kelas + notifikasi)',
        'Aplikasi harus punya fitur media sosial',
        'Data ini tidak ada hubungannya dengan antarmuka',
        'Warna aplikasi harus biru',
      ],
      correctIndex: 0,
      explanation:
        'Kebutuhan antarmuka harus menjawab masalah yang ditemukan data: waktu tunggu.',
    },
    {
      id: 'm2-q3',
      question: 'Fitur X: Reach 500, Impact 2, Confidence 50%, Effort 5. Skor RICE-nya adalah…',
      options: ['100', '250', '1000', '2500'],
      correctIndex: 0,
      explanation: '500 × 2 × 0,5 ÷ 5 = 100.',
    },
    {
      id: 'm2-q4',
      question: 'Dalam MoSCoW, kategori “Should have” berarti…',
      options: [
        'Tidak akan dibuat sama sekali',
        'Penting dan bernilai, tetapi produk masih bisa dirilis tanpanya',
        'Wajib ada; tanpa fitur ini produk gagal',
        'Hanya untuk pengguna premium',
      ],
      correctIndex: 1,
      explanation:
        "Must = wajib; Should = penting tetapi bisa ditunda; Could = bagus bila sempat; Won't = tidak di rilis ini.",
    },
    {
      id: 'm2-q5',
      multi: true,
      question: 'Mana saja yang termasuk metode KUALITATIF? (pilih semua yang benar)',
      options: [
        'Uji think-aloud',
        'Kuesioner skala Likert 1–5 untuk 200 responden',
        'Wawancara semi-terstruktur',
        'Observasi kontekstual (mengamati pengguna di tempatnya)',
      ],
      correctIndices: [0, 2, 3],
      explanation:
        'Kuesioner Likert menghasilkan angka (kuantitatif), walau bisa ditambah pertanyaan terbuka.',
    },
    {
      id: 'm2-q6',
      question:
        'Seorang stakeholder meminta fitur “chat dengan penjual” padahal tidak ada data yang mendukung. Sikap yang paling tepat adalah…',
      options: [
        'Mencatatnya sebagai hipotesis, lalu mengusulkan validasi singkat (mis. tanya 5 pengguna) sebelum diprioritaskan',
        'Langsung membangunnya karena permintaan stakeholder',
        'Langsung menolak karena stakeholder tidak paham UX',
        'Mengabaikannya tanpa penjelasan',
      ],
      correctIndex: 0,
      explanation:
        'Hargai masukan, tetapi uji dengan data. Ini cara profesional menyeimbangkan kepentingan bisnis dan pengguna.',
    },
    {
      id: 'm2-q7',
      multi: true,
      question:
        'Sesuai prinsip UU PDP (UU 27/2022), praktik yang tepat saat mengumpulkan data survei: (pilih semua yang benar)',
      options: [
        'Meminta persetujuan dan menjelaskan tujuan pengumpulan data',
        'Membagikan spreadsheet berisi nama dan nomor HP responden ke grup kelas',
        'Hanya mengumpulkan data yang benar-benar diperlukan',
        'Menganonimkan data saat melaporkan hasil',
      ],
      correctIndices: [0, 2, 3],
      explanation:
        'Persetujuan, minimisasi data, dan anonimisasi melindungi responden. Menyebarkan data pribadi melanggar prinsip pelindungan data.',
    },
    {
      id: 'm2-q8',
      multi: true,
      question: 'Komponen yang umum ada di user journey map: (pilih semua yang benar)',
      options: [
        'Pain point dan peluang perbaikan',
        'Skema tabel database',
        'Tahapan perjalanan',
        'Aksi dan pikiran/perasaan pengguna di setiap tahap',
      ],
      correctIndices: [0, 2, 3],
      explanation:
        'Journey map menggambarkan pengalaman dari sudut pengguna. Skema database bukan bagiannya.',
    },
    {
      id: 'm2-q9',
      question: 'Data waktu tunggu (menit): 5, 6, 7, 8, 60. Pernyataan yang benar adalah…',
      options: [
        'Median = 7 dan rata-rata = 17,2; median lebih mewakili karena ada pencilan 60',
        'Median dan rata-rata sama, yaitu 7',
        'Rata-rata selalu lebih mewakili daripada median',
        'Median = 17,2 dan rata-rata = 7',
      ],
      correctIndex: 0,
      explanation:
        'Rata-rata = 86 ÷ 5 = 17,2. Median = nilai tengah = 7. Pencilan menarik rata-rata naik.',
    },
    {
      id: 'm2-q10',
      question:
        'Survei menunjukkan 80% responden ingin fitur X, tetapi semua responden adalah teman satu angkatan penyusun survei. Masalah utamanya adalah…',
      options: [
        'Survei seharusnya memakai kertas',
        'Jumlah pertanyaan terlalu banyak',
        'Tidak ada masalah selama persentasenya tinggi',
        'Bias sampel: responden tidak mewakili seluruh pengguna',
      ],
      correctIndex: 3,
      explanation:
        'Sampel yang tidak representatif membuat temuan tidak bisa digeneralisasi, walau persentasenya meyakinkan.',
    },
    {
      id: 'm2-q11',
      question: 'Triangulasi dalam riset pengguna berarti…',
      options: [
        'Menggambar diagram segitiga',
        'Membuat tiga persona',
        'Mewawancarai tiga orang saja',
        'Memeriksa temuan dari beberapa sumber/metode berbeda sebelum menyimpulkan',
      ],
      correctIndex: 3,
      explanation:
        'Contoh: antrean panjang muncul di survei (angka), wawancara (cerita), dan observasi (pengamatan). Temuan jadi lebih kuat.',
    },
    {
      id: 'm2-q12',
      question: 'Affinity mapping dipakai untuk…',
      options: [
        'Mengelompokkan temuan kualitatif (kutipan, observasi) menjadi tema kebutuhan',
        'Menghitung rata-rata kepuasan',
        'Menggambar wireframe halaman',
        'Menguji performa server',
      ],
      correctIndex: 0,
      explanation:
        'Catatan ditulis per temuan, lalu dikelompokkan dari bawah ke atas (bottom-up) sampai pola/tema terlihat.',
    },
  ],
  m3: [
    {
      id: 'm3-q1',
      question: 'Bias konfirmasi dalam analisis masalah berarti…',
      options: [
        'Memakai data terlalu banyak',
        'Menguji dengan pengguna nyata',
        'Mengonfirmasi jadwal rapat',
        'Hanya mencari data yang mendukung dugaan awal dan mengabaikan data yang bertentangan',
      ],
      correctIndex: 3,
      explanation:
        'Lawan bias ini dengan sengaja mencari bukti yang bisa membantah dugaanmu.',
    },
    {
      id: 'm3-q2',
      question: 'Pertanyaan How Might We yang terlalu SEMPIT adalah…',
      options: [
        'Bagaimana kita bisa mencegah pilihan kelas hilang saat sesi berakhir?',
        'Bagaimana kita bisa membuat pemilihan kelas di ponsel secepat di desktop?',
        'Bagaimana kita bisa memberi tahu mahasiswa sisa waktu sesinya?',
        'Bagaimana kita bisa memberi tombol Kirim warna hijau?',
      ],
      correctIndex: 3,
      explanation: 'HMW yang terlalu sempit sudah mengunci satu solusi (warna hijau).',
    },
    {
      id: 'm3-q3',
      question: 'Selektor CSS mana yang paling tinggi spesifisitasnya?',
      options: ['.tombol-utama', '#konten .tombol', 'a', 'nav a'],
      correctIndex: 1,
      explanation: '#konten .tombol = (1,1,0), lebih tinggi daripada selektor tanpa id.',
    },
    {
      id: 'm3-q4',
      question:
        'Kotak dengan width: 200px; padding: 20px; border: 5px; dan box-sizing: content-box memiliki lebar total…',
      options: ['240px', '225px', '200px', '250px'],
      correctIndex: 3,
      explanation: '200 + 2×20 + 2×5 = 250. Dengan border-box, lebarnya tetap 200px.',
    },
    {
      id: 'm3-q5',
      question:
        'Keluhan turun setelah tombol diganti warnanya, padahal di saat yang sama batas sesi dinaikkan menjadi 30 menit. Kesimpulan yang tepat…',
      options: [
        'Keluhan tidak penting',
        'Belum bisa menyimpulkan warna sebagai penyebab. Ada faktor lain yang berubah bersamaan',
        'Batas sesi tidak berpengaruh',
        'Warna tombol pasti penyebabnya',
      ],
      correctIndex: 1,
      explanation:
        'Korelasi bukan kausalitas. Ubah satu faktor dalam satu waktu, atau gunakan A/B test.',
    },
    {
      id: 'm3-q6',
      question: 'Pada diagram alur (flowchart), bentuk belah ketupat (diamond) melambangkan…',
      options: [
        'Proses/aksi',
        'Dokumen',
        'Keputusan/percabangan (ya/tidak)',
        'Awal atau akhir proses',
      ],
      correctIndex: 2,
      explanation: 'Oval = mulai/selesai, persegi = proses, belah ketupat = keputusan.',
    },
    {
      id: 'm3-q7',
      question: 'Tujuan teknik 5 Whys adalah…',
      options: [
        'Menelusuri gejala sampai akar masalah dengan bertanya “mengapa” berulang kali',
        'Menguji lima pengguna',
        'Menulis lima fitur',
        'Membuat lima persona',
      ],
      correctIndex: 0,
      explanation:
        'Jumlah “lima” hanyalah patokan. Berhenti saat akar masalah yang bisa ditindaklanjuti sudah ditemukan.',
    },
    {
      id: 'm3-q8',
      question: 'Pernyataan “Pengguna perlu aplikasi yang bagus” lemah karena…',
      options: [
        'Memakai kata “pengguna”',
        'Sudah sempurna',
        'Tidak spesifik: pengguna mana, kebutuhan apa, “bagus” menurut siapa, dan datanya mana',
        'Terlalu banyak data',
      ],
      correctIndex: 2,
      explanation:
        'Kata-kata samar seperti “bagus”, “cepat”, dan “mudah” perlu diterjemahkan menjadi ukuran.',
    },
    {
      id: 'm3-q9',
      multi: true,
      question:
        'Mana saja yang merupakan data PENDUKUNG yang kuat untuk pernyataan masalah? (pilih semua yang benar)',
      options: [
        'Kutipan dari 5 wawancara yang menyebut masalah serupa',
        'Perbandingan tingkat keberhasilan antara pengguna ponsel dan desktop',
        'Log error server pada jam sibuk',
        'Pendapat satu anggota tim yang yakin sekali',
      ],
      correctIndices: [0, 1, 2],
      explanation:
        'Data terukur dan temuan dari banyak sumber lebih kuat daripada opini perorangan.',
    },
    {
      id: 'm3-q10',
      question: 'Format Point of View (POV) yang tepat adalah…',
      options: [
        '[Pengguna] perlu [kebutuhan] karena [insight]',
        '[Dosen] ingin [nilai]',
        '[Teknologi] lebih baik dari [teknologi lain]',
        '[Fitur] harus [warna] agar [menarik]',
      ],
      correctIndex: 0,
      explanation: 'POV menyatukan pengguna, kebutuhan (kata kerja), dan insight yang didukung data.',
    },
    {
      id: 'm3-q11',
      question: 'Pada Mermaid, baris “B{Sesi aktif?}” menghasilkan…',
      options: [
        'Komentar',
        'Simpul proses persegi',
        'Simpul keputusan berbentuk belah ketupat',
        'Judul diagram',
      ],
      correctIndex: 2,
      explanation: '{…} = keputusan, […] = proses, ([…]) = mulai/selesai.',
    },
    {
      id: 'm3-q12',
      question:
        'Dari data: 37% pengguna ponsel keluar di langkah pilih kelas, dibanding 9% di desktop. Masalah frontend yang paling mungkin adalah…',
      options: [
        'Server mati total',
        'Mahasiswa tidak memiliki ponsel',
        'Tampilan langkah pilih kelas tidak cocok untuk layar ponsel',
        'Database terlalu besar',
      ],
      correctIndex: 2,
      explanation:
        'Perbedaan besar antarperangkat pada langkah yang sama menunjuk ke antarmuka di perangkat itu.',
    },
  ],
  m4: [
    {
      id: 'm4-q1',
      multi: true,
      question: 'Mana saja kebutuhan NON-fungsional? (pilih semua yang benar)',
      options: [
        'Pengguna dapat membatalkan pesanan',
        'Kontras teks ≥ 4,5 : 1',
        'Halaman tampil ≤ 2,5 detik di 4G',
        'Berfungsi di layar 320–1440 px',
      ],
      correctIndices: [1, 2, 3],
      explanation: 'Membatalkan pesanan adalah fitur (fungsional).',
    },
    {
      id: 'm4-q2',
      question: 'Agar item flex turun ke baris baru saat ruang tidak cukup, gunakan…',
      options: ['flex-wrap: wrap', 'display: block', 'flex-grow: 0', 'overflow: hidden'],
      correctIndex: 0,
      explanation: 'Nilai bawaannya nowrap: semua item dipaksa berada dalam satu baris.',
    },
    {
      id: 'm4-q3',
      question: 'Pada flex: 1 1 200px, angka 200px adalah…',
      options: [
        'Lebar maksimum',
        'Tinggi item',
        'Jarak antar-item',
        'flex-basis: ukuran awal sebelum ruang sisa dibagi',
      ],
      correctIndex: 3,
      explanation: 'Urutannya flex-grow, flex-shrink, flex-basis.',
    },
    {
      id: 'm4-q4',
      question:
        'Pengelola kantin tidak pernah menyebut butuh fitur “tandai habis”, tetapi saat diobservasi ia berulang kali mencoret menu di papan. Pelajaran metodologisnya adalah…',
      options: [
        'Fitur itu tidak diperlukan',
        'Wawancara tidak berguna',
        'Pengelola tidak paham teknologi',
        'Observasi mengungkap kebutuhan yang tidak terucap dalam wawancara',
      ],
      correctIndex: 3,
      explanation: 'Kombinasikan wawancara (apa yang dikatakan) dan observasi (apa yang dilakukan).',
    },
    {
      id: 'm4-q5',
      question:
        'INP halaman checkout 540 ms karena validasi berjalan berat setiap ketukan. Kebutuhan yang tepat adalah…',
      options: [
        'Hapus validasi',
        'Respons terhadap interaksi (INP) ≤ 200 ms; validasi berat dijalankan setelah pengguna selesai mengetik atau saat kirim',
        'Tambah server',
        'Ganti font',
      ],
      correctIndex: 1,
      explanation: 'Kebutuhan terukur disertai arah solusi teknis di frontend.',
    },
    {
      id: 'm4-q6',
      question: 'Pada matriks impact–effort, kuadran yang biasanya dikerjakan PERTAMA adalah…',
      options: [
        'Semua dikerjakan bersamaan',
        'Dampak rendah, usaha tinggi',
        'Dampak tinggi, usaha rendah (quick wins)',
        'Dampak rendah, usaha rendah',
      ],
      correctIndex: 2,
      explanation: 'Quick wins memberi nilai terbesar dengan sumber daya terkecil.',
    },
    {
      id: 'm4-q7',
      question: 'Kebutuhan fungsional menjelaskan…',
      options: [
        'Seberapa cepat sistem berjalan',
        'Anggaran proyek',
        'Apa yang dapat dilakukan sistem/pengguna (fitur dan perilaku)',
        'Warna dan font aplikasi',
      ],
      correctIndex: 2,
      explanation: 'Fungsional = apa; non-fungsional = seberapa baik (kualitas).',
    },
    {
      id: 'm4-q8',
      question:
        'Halaman menu memiliki CLS 0,31 karena gambar tanpa ukuran. Kebutuhan non-fungsional yang tepat adalah…',
      options: [
        'Ganti warna latar',
        'Hapus semua gambar',
        'Setiap gambar wajib memiliki atribut width dan height (atau aspect-ratio) sehingga CLS ≤ 0,1',
        'Tambahkan lebih banyak gambar',
      ],
      correctIndex: 2,
      explanation: 'Dimensi membuat browser memesan ruang sebelum gambar dimuat.',
    },
    {
      id: 'm4-q9',
      question:
        'Properti Flexbox untuk menyebar item dengan logo di kiri dan menu di kanan adalah…',
      options: [
        'align-items: center',
        'justify-content: space-between',
        'flex-direction: column',
        'flex-wrap: wrap',
      ],
      correctIndex: 1,
      explanation: 'justify-content mengatur sumbu utama (horizontal pada flex baris).',
    },
    {
      id: 'm4-q10',
      question: 'Pola Given–When–Then dipakai untuk menulis…',
      options: [
        'Kriteria penerimaan (acceptance criteria) yang bisa diuji',
        'Persona',
        'Nama variabel',
        'Diagram alur',
      ],
      correctIndex: 0,
      explanation: 'Given = kondisi awal, When = aksi, Then = hasil yang dapat diamati.',
    },
    {
      id: 'm4-q11',
      question: 'ISO/IEC 25010 adalah…',
      options: [
        'Bahasa pemrograman',
        'Framework CSS',
        'Standar warna web',
        'Model kualitas perangkat lunak yang merinci karakteristik seperti efisiensi kinerja, keamanan, dan kemudahan penggunaan',
      ],
      correctIndex: 3,
      explanation:
        'Model ini membantu memastikan daftar kebutuhan non-fungsional tidak ada yang terlewat.',
    },
    {
      id: 'm4-q12',
      question: 'Kebutuhan “tombol minimal 24 × 24 px” diturunkan dari…',
      options: [
        'Core Web Vitals',
        'HTTP/2',
        'ISO 9001',
        'WCAG 2.2 SC 2.5.8 Target Size (Minimum)',
      ],
      correctIndex: 3,
      explanation: 'Kriteria baru di WCAG 2.2 level AA.',
    },
  ],
  m5: [
    {
      id: 'm5-q1',
      question: 'Alur pendaftaran beasiswa 5 langkah paling cocok memakai pola navigasi…',
      options: [
        'Hierarkis 5 tingkat',
        'Linear dengan indikator langkah dan tombol kembali',
        'Tanpa navigasi',
        'Hub-and-spoke',
      ],
      correctIndex: 1,
      explanation: 'Tugas berurutan membutuhkan alur linear yang jelas posisi dan jalan kembalinya.',
    },
    {
      id: 'm5-q2',
      question: 'grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)) menghasilkan…',
      options: [
        'Jumlah kolom otomatis menyesuaikan lebar, tiap kolom minimal 160px',
        'Selalu 160 kolom',
        'Kolom tetap 1fr tanpa batas minimum',
        'Satu kolom 160px',
      ],
      correctIndex: 0,
      explanation: 'Pola responsif tanpa media query.',
    },
    {
      id: 'm5-q3',
      multi: true,
      question: 'Mana saja justifikasi desain yang KUAT? (pilih semua yang benar)',
      options: [
        'Warna ungu dipakai karena saya suka ungu',
        'Indikator langkah ditambah untuk memenuhi heuristik visibilitas status sistem',
        'Tab bar dipilih karena 86% responden memakai ponsel dan 4 menu dipakai setiap hari',
        'Tombol Bayar menempel di bawah karena uji teman menunjukkan 2 dari 3 penguji tidak menemukannya',
      ],
      correctIndices: [1, 2, 3],
      explanation: 'Justifikasi kuat merujuk data, hasil uji, atau prinsip yang diakui.',
    },
    {
      id: 'm5-q4',
      question: 'Uji prototipe dengan teman sebaiknya memakai…',
      options: [
        'Demo oleh perancang sambil menjelaskan',
        'Pertanyaan “bagus tidak desainku?”',
        'Skenario tugas realistis tanpa memberi petunjuk di mana harus mengklik',
        'Uji hanya pada perancangnya sendiri',
      ],
      correctIndex: 2,
      explanation: 'Skenario tanpa petunjuk mengungkap masalah navigasi yang nyata.',
    },
    {
      id: 'm5-q5',
      question: 'Properti CSS Grid untuk menamai area tata letak adalah…',
      options: ['flex-basis', 'grid-gap-name', 'grid-template-areas', 'grid-auto-flow'],
      correctIndex: 2,
      explanation: 'Area dinamai di kontainer, lalu setiap anak memakai grid-area.',
    },
    {
      id: 'm5-q6',
      question:
        'Halaman “Riwayat pembayaran” baru bisa dicapai setelah 5 klik. Perbaikan terbaik adalah…',
      options: [
        'Membiarkannya',
        'Menghapus halaman itu',
        'Menambah halaman perantara',
        'Meratakan struktur atau menambah jalan pintas dari halaman Akun',
      ],
      correctIndex: 3,
      explanation: 'Konten penting harus mudah dijangkau (patokan umum ≤ 3 klik).',
    },
    {
      id: 'm5-q7',
      question: 'Breadcrumb (Beranda › Menu › Minuman) paling berguna untuk…',
      options: [
        'Menunjukkan posisi pengguna dalam hierarki dan jalan kembali ke tingkat atas',
        'Mengganti menu utama',
        'Alur linear saja',
        'Mempercepat unduhan halaman',
      ],
      correctIndex: 0,
      explanation: 'Breadcrumb cocok untuk struktur hierarkis yang dalam.',
    },
    {
      id: 'm5-q8',
      question:
        'Dua wireframe checkout: A menaruh total & tombol Bayar di bawah formulir panjang; B menaruh ringkasan total yang menempel di bawah layar ponsel. Berdasarkan hierarki visual dan kebutuhan pengguna, …',
      options: [
        'Tidak bisa dinilai tanpa warna',
        'B lebih baik karena informasi keputusan (total) dan aksi utama selalu terlihat',
        'Keduanya sama',
        'A lebih baik karena lebih sederhana',
      ],
      correctIndex: 1,
      explanation: 'Aksi utama dan informasi penentu keputusan perlu menonjol dan mudah dijangkau.',
    },
    {
      id: 'm5-q9',
      question: 'Sitemap menggambarkan…',
      options: [
        'Urutan kode JavaScript',
        'Warna dan tipografi',
        'Skema database',
        'Struktur halaman dan hubungan navigasinya',
      ],
      correctIndex: 3,
      explanation: 'Sitemap adalah peta arsitektur informasi, bukan tampilan visual.',
    },
    {
      id: 'm5-q10',
      question: 'Prinsip Gestalt “kedekatan” (proximity) berarti…',
      options: [
        'Elemen yang berdekatan dipersepsikan sebagai satu kelompok',
        'Mata mengikuti garis',
        'Objek simetris lebih menarik',
        'Elemen berwarna sama dianggap satu kelompok',
      ],
      correctIndex: 0,
      explanation: 'Atur jarak: dekatkan yang berhubungan, jauhkan yang tidak.',
    },
    {
      id: 'm5-q11',
      question: 'Pada ponsel, empat menu utama yang sering dipakai sebaiknya ditempatkan di…',
      options: [
        'Hamburger menu tersembunyi',
        'Tab bar bawah dengan ikon dan label',
        'Popup saat halaman dibuka',
        'Footer halaman',
      ],
      correctIndex: 1,
      explanation: 'Menu yang terlihat lebih sering ditemukan dan dipakai daripada menu tersembunyi.',
    },
    {
      id: 'm5-q12',
      question: 'Satuan fr pada Grid berarti…',
      options: [
        'Frame per detik',
        'Ukuran font',
        'Bagian dari ruang sisa yang tersedia',
        'Persentase layar',
      ],
      correctIndex: 2,
      explanation: '1fr 2fr membagi ruang sisa menjadi 1:2.',
    },
  ],
  m6: [
    {
      id: 'm6-q1',
      question: 'Keyword yang tepat untuk nilai yang tidak akan di-assign ulang adalah…',
      options: ['var', 'const', 'static', 'let'],
      correctIndex: 1,
      explanation: 'Gunakan const secara bawaan, let bila nilainya berubah, hindari var.',
    },
    {
      id: 'm6-q2',
      question: 'Toko daring yang bergantung pada pencarian Google paling cocok memakai…',
      options: [
        'Meta-framework dengan SSR/SSG (mis. Next.js atau Nuxt)',
        'Hanya jQuery',
        'Aplikasi desktop',
        'SPA murni tanpa render di server',
      ],
      correctIndex: 0,
      explanation:
        'Render di server/saat build menghasilkan HTML siap indeks dan tampil lebih cepat (LCP).',
    },
    {
      id: 'm6-q3',
      question: '[5, 10, 20].filter((n) => n > 8).map((n) => n * 2) menghasilkan…',
      options: ['[20, 40]', '[10, 20]', '[10, 20, 40]', '30'],
      correctIndex: 0,
      explanation: 'filter → [10, 20], lalu map ×2 → [20, 40].',
    },
    {
      id: 'm6-q4',
      question: 'Mengapa Create React App tidak dipakai lagi untuk proyek baru pada 2026?',
      options: [
        'Karena dilarang WCAG',
        'Karena React tidak mendukung komponen',
        'Karena Vite berbayar',
        'Sudah dihentikan (deprecated) sejak Februari 2025; tim React menyarankan framework atau build tool seperti Vite',
      ],
      correctIndex: 3,
      explanation:
        'Proyek React di mata kuliah ini memakai Vite 8 (M9) lalu Next.js (buku utama).',
    },
    {
      id: 'm6-q5',
      question: 'Vue 3.6 memperkenalkan Vapor Mode, yaitu…',
      options: [
        'Mode gelap otomatis',
        'Mode kompilasi yang tidak memakai virtual DOM untuk komponen yang memilihnya, demi performa',
        'Plugin CSS',
        'Fitur untuk membuat aplikasi desktop',
      ],
      correctIndex: 1,
      explanation:
        'Tren framework modern: reaktivitas halus (signals) dan kompilasi yang mengurangi kerja saat runtime.',
    },
    {
      id: 'm6-q6',
      question: '[{ h: 2 }, { h: 3 }].reduce((s, x) => s + x.h, 0) bernilai…',
      options: ['"23"', '5', '0', 'undefined'],
      correctIndex: 1,
      explanation: 'Akumulator mulai 0, lalu ditambah 2 dan 3.',
    },
    {
      id: 'm6-q7',
      multi: true,
      question:
        'Kriteria yang relevan untuk memilih framework frontend: (pilih semua yang benar)',
      options: [
        'Ekosistem, komunitas, dan dukungan jangka panjang',
        'Framework yang paling ramai di media sosial minggu ini',
        'Kemampuan dan pengalaman tim',
        'Kebutuhan proyek (interaktivitas, SEO, skala)',
      ],
      correctIndices: [0, 2, 3],
      explanation:
        'Popularitas sesaat bukan kriteria; data jangka panjang dan kecocokan dengan kebutuhan lebih penting.',
    },
    {
      id: 'm6-q8',
      question: 'Faktor “dukungan jangka panjang” framework dapat dinilai dari…',
      options: [
        'Warna logonya',
        'Umur pembuatnya',
        'Jumlah emoji di README',
        'Kebijakan rilis/LTS, keaktifan pengelola, dan riwayat pemeliharaan',
      ],
      correctIndex: 3,
      explanation: 'Contoh: Next.js memiliki rilis Active LTS dan Maintenance LTS.',
    },
    {
      id: 'm6-q9',
      question: 'Pola “state → render” pada penghitung berarti…',
      options: [
        'Data disimpan di satu variabel, lalu tampilan selalu diperbarui dari data itu',
        'Membaca angka dari tampilan setiap kali diklik',
        'Memuat ulang halaman setiap klik',
        'Menyimpan angka di atribut CSS',
      ],
      correctIndex: 0,
      explanation: 'Inilah gagasan inti yang kemudian diotomatiskan oleh React (M9).',
    },
    {
      id: 'm6-q10',
      question:
        'Aplikasi internal kampus di balik login (tanpa kebutuhan SEO) dengan banyak formulir interaktif paling masuk akal memakai…',
      options: [
        'Generator situs dokumentasi',
        'Tidak perlu frontend',
        'SPA dengan library UI seperti React atau Vue',
        'Situs statis tanpa JavaScript',
      ],
      correctIndex: 2,
      explanation:
        'Interaktivitas tinggi dan tanpa SEO: SPA cocok. Meta-framework juga wajar bila tim sudah terbiasa.',
    },
    {
      id: 'm6-q11',
      question: 'Cara yang dianjurkan untuk menangani klik tombol adalah…',
      options: [
        'tombol.addEventListener("click", fungsi)',
        'Atribut onclick berisi kode panjang di HTML',
        'setInterval yang memeriksa tombol',
        'Mengganti tombol dengan <div>',
      ],
      correctIndex: 0,
      explanation: 'Memisahkan perilaku dari struktur dan memungkinkan beberapa listener.',
    },
    {
      id: 'm6-q12',
      question: 'Widget kalkulator kecil yang disisipkan di blog sebaiknya dibuat dengan…',
      options: [
        'Next.js dengan SSR',
        'Angular lengkap',
        'JavaScript murni, karena ukurannya kecil dan tidak butuh framework',
        'Tiga framework sekaligus',
      ],
      correctIndex: 2,
      explanation:
        'Framework menambah ukuran unduhan. Untuk interaksi kecil, JavaScript murni sering lebih tepat.',
    },
  ],
  m7: [
    {
      id: 'm7-q1',
      question:
        'Kolom password salah: pesan galat muncul, tetapi hanya berupa garis merah di sekitar kolom. Masalahnya…',
      options: [
        'Harus memakai alert()',
        'Tidak ada masalah',
        'Informasi hanya disampaikan lewat warna; perlu teks pesan yang jelas (WCAG 1.4.1)',
        'Warna merah terlalu terang',
      ],
      correctIndex: 2,
      explanation:
        'Pengguna buta warna dan pembaca layar tidak menangkap informasi yang hanya berupa warna.',
    },
    {
      id: 'm7-q2',
      question: 'Untuk <input type="email">, properti yang menandai format tidak valid adalah…',
      options: [
        'input.errorCode',
        'input.validity.typeMismatch',
        'input.value.valid',
        'input.isEmail',
      ],
      correctIndex: 1,
      explanation:
        'Constraint Validation API: valueMissing, typeMismatch, tooShort, patternMismatch, dll.',
    },
    {
      id: 'm7-q3',
      question: 'Keunggulan elemen <dialog> dengan showModal() dibanding modal buatan sendiri adalah…',
      options: [
        'Hanya berfungsi di Safari',
        'Tidak perlu HTML',
        'Otomatis berwarna',
        'Browser menangani fokus di dalam dialog, tombol Escape, dan latar belakang yang tidak bisa diklik',
      ],
      correctIndex: 3,
      explanation:
        '<dialog> sudah Baseline dan menyelesaikan banyak masalah aksesibilitas modal.',
    },
    {
      id: 'm7-q4',
      multi: true,
      question: 'Isi README.md yang baik untuk proyek frontend: (pilih semua yang benar)',
      options: [
        'Deskripsi singkat proyek dan tangkapan layar',
        'Password akun GitHub',
        'Cara menjalankan (mis. buka index.html atau jalankan server lokal)',
        'Struktur folder/berkas',
      ],
      correctIndices: [0, 2, 3],
      explanation: 'Jangan pernah menaruh kredensial di repo.',
    },
    {
      id: 'm7-q5',
      question:
        'Cara menghubungkan pesan galat dengan kolom input agar dibacakan pembaca layar adalah…',
      options: [
        'Menaruh pesan di console.log',
        'Memberi warna merah pada input',
        'Memakai alert()',
        'aria-describedby pada input yang menunjuk id elemen pesan galat',
      ],
      correctIndex: 3,
      explanation:
        'Tambahkan juga aria-invalid="true" dan jangan hanya mengandalkan warna (WCAG 1.4.1).',
    },
    {
      id: 'm7-q6',
      question: 'Manfaat custom property (mis. --aksen: #0066cc) dalam komponen adalah…',
      options: [
        'Nilai desain (warna, spacing) terpusat sehingga konsisten dan mudah diubah',
        'Wajib untuk semua selektor',
        'Mempercepat JavaScript',
        'Mengganti HTML',
      ],
      correctIndex: 0,
      explanation: 'Custom property adalah dasar design token dan tema terang/gelap.',
    },
    {
      id: 'm7-q7',
      question: 'Cara memuat JavaScript di <head> tanpa memblokir parsing HTML adalah…',
      options: [
        '<link rel="script" href="script.js">',
        '<script src="script.js" block></script>',
        '<script src="script.js" defer></script>',
        'document.write',
      ],
      correctIndex: 2,
      explanation:
        'defer menjalankan skrip setelah HTML selesai diurai, dengan urutan terjaga. type="module" juga bersifat defer.',
    },
    {
      id: 'm7-q8',
      question: 'Tombol menu ponsel (hamburger) yang aksesibel harus memperbarui atribut…',
      options: [
        'tabindex="-1"',
        'aria-hidden pada tombol',
        'aria-expanded sesuai keadaan menu',
        'title',
      ],
      correctIndex: 2,
      explanation: 'Pola disclosure: aria-expanded + aria-controls, dan Escape untuk menutup.',
    },
    {
      id: 'm7-q9',
      question: 'Komponen kartu produk yang konsisten paling mudah dicapai dengan…',
      options: [
        'Tabel untuk tata letak',
        'Id unik dan gaya berbeda untuk tiap kartu',
        'Atribut style berbeda di setiap kartu',
        'Satu kelas .kartu yang dipakai ulang dengan struktur HTML yang sama',
      ],
      correctIndex: 3,
      explanation:
        'Konsistensi = struktur dan kelas yang sama; inilah cikal bakal komponen React di M9.',
    },
    {
      id: 'm7-q10',
      question:
        'Agar form tidak dikirim/dimuat ulang saat divalidasi dengan JavaScript, di handler submit panggil…',
      options: [
        'event.preventDefault()',
        'event.stopPropagation() saja',
        'return true',
        'location.reload()',
      ],
      correctIndex: 0,
      explanation: 'preventDefault membatalkan aksi bawaan (mengirim form).',
    },
    {
      id: 'm7-q11',
      question:
        'Setelah tombol Simpan diklik, tidak ada perubahan apa pun selama 3 detik. Perbaikan yang paling tepat…',
      options: [
        'Menyembunyikan tombol',
        'Memakai alert() setelah selesai',
        'Menambah animasi pada logo',
        'Nonaktifkan tombol, tampilkan “Menyimpan…”, lalu umumkan hasil lewat elemen role="status"',
      ],
      correctIndex: 3,
      explanation:
        'Heuristik H1 + aksesibilitas: status perubahan diumumkan tanpa memindahkan fokus.',
    },
    {
      id: 'm7-q12',
      question: 'Kode `el.innerHTML = "Halo " + namaDariInput` berisiko karena…',
      options: [
        'innerHTML sudah dihapus dari browser',
        'Terlalu lambat',
        'Input berisi <img onerror=…> bisa dieksekusi (XSS); gunakan textContent',
        'Tidak berisiko',
      ],
      correctIndex: 2,
      explanation: 'Aturan umum: data dari pengguna → textContent atau createElement.',
    },
  ],
};
