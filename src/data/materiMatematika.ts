export const KEUANGAN_COMPARISON_ROWS = [
  {
    parameter: 'Dasar Perhitungan Bunga',
    tunggal: 'Selalu dari modal awal saja',
    majemuk: 'Modal awal + akumulasi bunga periode sebelumnya',
    anuitas: 'Sisa pokok pinjaman yang belum dibayar',
  },
  {
    parameter: 'Jumlah Bunga Tiap Periode',
    tunggal: 'Tetap / Konstan',
    majemuk: 'Makin lama makin besar',
    anuitas: 'Makin lama makin kecil',
  },
  {
    parameter: 'Sifat Pertumbuhan Nilai',
    tunggal: 'Linear (y = mx + c)',
    majemuk: 'Eksponensial (y = a · bˣ)',
    anuitas: 'Bergradasi (Kombinasi angsuran pokok & bunga)',
  },
  {
    parameter: 'Penggunaan Umum',
    tunggal: 'Deposito jangka pendek, pinjaman sederhana',
    majemuk: 'Investasi saham, reksa dana, deposito majemuk',
    anuitas: 'KPR rumah, kredit kendaraan, pinjaman bank',
  },
];

export const BUDI_ANUITAS_SCHEDULE = [
  {
    tahun: '1',
    anuitas: 'Rp4.021.148',
    bunga: 'Rp1.000.000',
    pokok: 'Rp3.021.148',
    sisa: 'Rp6.978.852',
  },
  {
    tahun: '2',
    anuitas: 'Rp4.021.148',
    bunga: 'Rp697.885',
    pokok: 'Rp3.323.263',
    sisa: 'Rp3.655.589',
  },
  {
    tahun: '3',
    anuitas: 'Rp4.021.148',
    bunga: 'Rp365.559',
    pokok: 'Rp3.655.589',
    sisa: 'Rp0 (Lunas)',
  },
];

export const BUDI_FIVE_YEAR_SCHEDULE = [
  {
    bulan: '0',
    anuitas: '-',
    bunga: '-',
    angsuran: '-',
    sisa: 'Rp60.000.000',
  },
  {
    bulan: '1',
    anuitas: 'Rp1.334.667',
    bunga: 'Rp600.000',
    angsuran: 'Rp734.667',
    sisa: 'Rp59.265.333',
  },
  {
    bulan: '2',
    anuitas: 'Rp1.334.667',
    bunga: 'Rp592.653',
    angsuran: 'Rp742.014',
    sisa: 'Rp58.523.319',
  },
  {
    bulan: '3',
    anuitas: 'Rp1.334.667',
    bunga: 'Rp585.233',
    angsuran: 'Rp749.434',
    sisa: 'Rp57.773.885',
  },
  {
    bulan: '59',
    anuitas: 'Rp1.334.667',
    bunga: 'Rp26.304',
    angsuran: 'Rp1.308.363',
    sisa: 'Rp1.321.452',
  },
  {
    bulan: '60',
    anuitas: 'Rp1.334.667',
    bunga: 'Rp13.215',
    angsuran: 'Rp1.321.452',
    sisa: 'Rp0 (Lunas)',
  },
];

export const KOMBINATORIK_FORMULAS = [
  {
    nama: 'Aturan Penjumlahan',
    rumus: 'k₁ + k₂ + ... + kₙ',
    syarat: 'Kejadian saling lepas (memilih salah satu, kata kunci: "atau")',
    contoh: '3 kemeja formal atau 2 kemeja batik → 3 + 2 = 5 cara',
  },
  {
    nama: 'Aturan Perkalian',
    rumus: 'k₁ × k₂ × ... × kₙ',
    syarat: 'Kejadian berurutan / bersamaan (kata kunci: "dan")',
    contoh: '5 kemeja dan 4 celana → 5 × 4 = 20 pasangan',
  },
  {
    nama: 'Permutasi r dari n Unsur',
    rumus: 'P(n, r) = n! / (n − r)!',
    syarat: 'Urutan diperhatikan (AB ≠ BA): jabatan, peringkat, PIN, nomor polisi',
    contoh: 'Ketua, sekretaris, bendahara dari 8 orang → P(8, 3) = 336',
  },
  {
    nama: 'Permutasi Unsur Sama',
    rumus: 'P = n! / (k₁! × k₂! × ...)',
    syarat: 'Menyusun semua n objek yang memuat unsur kembar (k₁, k₂, ...)',
    contoh: 'Kata "MATEMATIKA" (10 huruf, M=2, A=3, T=2) → 10!/(2!3!2!) = 151.200',
  },
  {
    nama: 'Permutasi Siklis (Melingkar)',
    rumus: 'P_siklis = (n − 1)!',
    syarat: 'Objek duduk melingkar (meja bundar), posisi relatif berputar sama',
    contoh: '6 anggota OSIS di meja bundar → (6 − 1)! = 120 cara',
  },
  {
    nama: 'Kombinasi r dari n Unsur',
    rumus: 'C(n, r) = n! / (r! × (n − r)!)',
    syarat: 'Urutan TIDAK diperhatikan (AB = BA): tim acak, jabat tangan, bola sekaligus',
    contoh: 'Memilih 4 dari 12 siswa → C(12, 4) = 495 cara',
  },
];

export const PELUANG_FORMULAS = [
  {
    nama: 'Peluang Kejadian',
    rumus: 'P(A) = n(A) / n(S)',
    catatan: 'Nilai peluang selalu berada pada rentang 0 ≤ P(A) ≤ 1.',
  },
  {
    nama: 'Peluang Komplemen',
    rumus: "P(A') = 1 − P(A)",
    catatan: 'Peluang kejadian tidak terjadi (misal produk tidak rusak = 1 − produk rusak).',
  },
  {
    nama: 'Frekuensi Harapan',
    rumus: 'Fₕ(A) = P(A) × N',
    catatan: 'Perkiraan banyaknya kejadian A muncul dalam N kali percobaan.',
  },
  {
    nama: 'Kejadian Saling Lepas',
    rumus: 'P(A ∪ B) = P(A) + P(B)',
    catatan: 'Dua kejadian tidak memiliki irisan (A ∩ B = ∅).',
  },
  {
    nama: 'Kejadian Tidak Saling Lepas',
    rumus: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
    catatan: 'Ada irisan yang muncul di kedua himpunan sehingga harus dikurangi sekali.',
  },
  {
    nama: 'Saling Bebas vs Bersyarat (Tanpa Pengembalian)',
    rumus: 'Bebas: P(A ∩ B) = P(A) × P(B) | Bersyarat: P(A ∩ B) = P(A) × P(B | A)',
    catatan: 'Pada pengambilan tanpa pengembalian, total ruang sampel n(S) berkurang 1 di tahap kedua.',
  },
  {
    nama: 'Peluang Distribusi Binomial',
    rumus: 'P(X = k) = C(n, k) × pᵏ × (1 − p)ⁿ⁻ᵏ',
    catatan: 'Digunakan untuk n percobaan independen berulang dengan peluang sukses p yang tetap (misal soal penalti & tebak pilihan ganda).',
  },
];

export const PELUANG_KEY_TERMS = [
  {
    istilah: 'Eksperimen (Percobaan)',
    definisi: 'Proses yang menghasilkan outcome yang dapat diamati (melempar dadu, mengocok kartu).',
  },
  {
    istilah: 'Outcome & Ruang Sampel (S)',
    definisi: 'Outcome adalah satu hasil tunggal; Ruang Sampel S adalah himpunan semua hasil yang mungkin (koin: {A, G}; dadu: {1..6}).',
  },
  {
    istilah: 'Kejadian Sederhana vs Majemuk',
    definisi: 'Kejadian sederhana terdiri dari 1 hasil ("Gambar" pada koin); kejadian majemuk menggabungkan dua atau lebih kejadian (genap DAN prima).',
  },
  {
    istilah: 'Kisaran Nilai Peluang',
    definisi: '0 berarti mustahil terjadi, 1 berarti pasti terjadi, dan 0,5 berarti kemungkinan terjadi dan tidak terjadi sama besar.',
  },
];

export const PELUANG_WORKED_EXAMPLES = [
  {
    judul: 'Contoh Komplemen: Peluang Tidak Hujan',
    soal: 'Peluang hari ini hujan adalah 0,3. Berapa peluang tidak hujan?',
    langkah: "P(A') = 1 − P(A) = 1 − 0,3 = 0,7.",
  },
  {
    judul: 'Contoh Saling Bebas: 2 Lemparan Koin',
    soal: 'Berapa peluang mendapatkan Gambar dua kali berturut-turut?',
    langkah: 'P(G₁ ∩ G₂) = 1/2 × 1/2 = 1/4.',
  },
  {
    judul: 'Contoh Bersyarat: 2 Kelereng Merah Tanpa Pengembalian',
    soal: 'Kantong berisi 3 merah dan 2 biru. Ambil 2 berturut-turut tanpa pengembalian.',
    langkah: 'P(M₁) = 3/5, tersisa 2 merah dari 4 → P(M₂ | M₁) = 2/4 = 1/2. Total = 3/5 × 1/2 = 3/10.',
  },
];
