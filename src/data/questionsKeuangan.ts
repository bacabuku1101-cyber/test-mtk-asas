import { QuestionItem } from '../types/study';

export const KEUANGAN_QUESTIONS: QuestionItem[] = [
  // =========================================================
  // LKPD 1: Bunga Tunggal, Bunga Majemuk, dan Anuitas (8 Soal)
  // =========================================================
  {
    id: 'lkpd1-1',
    packetId: 'lkpd-keuangan-1',
    number: '1',
    category: 'keuangan',
    topic: 'Konsep Bunga Tunggal',
    difficulty: 'Konsep',
    title: 'Pengertian, Rumus & Keterangan Bunga Tunggal',
    prompt:
      'Apa yang kalian ketahui mengenai bunga tunggal? Tuliskan rumus dan keterangan yang bersesuaian.',
    steps: [
      'Pengertian: Bunga tunggal (simple interest) adalah sistem perhitungan bunga yang besarnya selalu dihitung hanya dari modal awal (pokok pinjaman/simpanan) saja selama jangka waktu berlangsung. Oleh karena itu, nominal bunga tiap periode selalu tetap/konstan.',
      'Rumus Nominal Bunga: B = M₀ × i × n',
      'Rumus Modal Akhir: Mₙ = M₀ + B = M₀(1 + i · n)',
      'Keterangan Variabel: M₀ = Modal awal (Rp), B = Besar bunga total (Rp), Mₙ = Modal akhir setelah n periode (Rp), i = Suku bunga per periode (desimal/persen), n = Banyaknya periode waktu (disamakan satuannya dengan i).',
    ],
    finalAnswer: 'B = M₀ × i × n dan Mₙ = M₀(1 + i · n)',
  },
  {
    id: 'lkpd1-2',
    packetId: 'lkpd-keuangan-1',
    number: '2',
    category: 'keuangan',
    topic: 'Konsep Bunga Majemuk',
    difficulty: 'Konsep',
    title: 'Pengertian, Rumus & Keterangan Bunga Majemuk',
    prompt:
      'Apa yang kalian ketahui mengenai bunga majemuk? Tuliskan rumus dan keterangan yang bersesuaian.',
    steps: [
      'Pengertian: Bunga majemuk (compound interest) adalah sistem bunga berbunga, yaitu bunga yang diperoleh pada suatu periode akan ditambahkan ke modal awal sehingga ikut berbunga pada periode berikutnya. Pertumbuhan nilainya bersifat eksponensial.',
      'Rumus Modal Akhir: Mₙ = M₀(1 + i)ⁿ',
      'Rumus Akumulasi Bunga: B = Mₙ − M₀',
      'Keterangan Variabel: M₀ = Modal awal (Rp), Mₙ = Modal akhir setelah n periode, i = Suku bunga per periode (desimal), n = Jumlah periode pembungaan.',
    ],
    finalAnswer: 'Mₙ = M₀(1 + i)ⁿ dan B = Mₙ − M₀',
  },
  {
    id: 'lkpd1-3',
    packetId: 'lkpd-keuangan-1',
    number: '3',
    category: 'keuangan',
    topic: 'Konsep Anuitas',
    difficulty: 'Konsep',
    title: 'Pengertian, Rumus & Keterangan Anuitas',
    prompt:
      'Apa yang kalian ketahui mengenai ANUITAS? Tuliskan rumus dan keterangan yang bersesuaian.',
    steps: [
      'Pengertian: Anuitas (annuity) adalah rangkaian pembayaran atau penerimaan uang dengan nominal tetap (sama besar) setiap periode dalam jangka waktu tertentu. Setiap pembayaran anuitas (A) terdiri atas dua komponen: angsuran pokok (aₖ) dan bunga (bₖ). Seiring waktu, porsi bunga mengecil dan porsi angsuran pokok membesar.',
      'Rumus Komponen: A = aₖ + bₖ dengan aₖ = a₁(1 + i)ᵏ⁻¹ dan b₁ = M × i.',
      'Rumus Nilai Anuitas: A = (M × i) / (1 − (1 + i)⁻ⁿ) atau A = [M × i × (1 + i)ⁿ] / [(1 + i)ⁿ − 1].',
      'Keterangan Variabel: A = Besar anuitas/cicilan tetap per periode, M = Besar pinjaman awal, i = Suku bunga per periode, n = Tenor/jumlah periode pembayaran, aₖ = Angsuran pokok periode ke-k, bₖ = Bunga periode ke-k.',
    ],
    finalAnswer: 'A = aₖ + bₖ dan A = (M × i) / (1 − (1 + i)⁻ⁿ)',
  },
  {
    id: 'lkpd1-4',
    packetId: 'lkpd-keuangan-1',
    number: '4',
    category: 'keuangan',
    topic: 'Bunga Tunggal',
    difficulty: 'LOTS',
    title: 'Angsuran Pinjaman Modal Usaha Pak Wisnu',
    prompt:
      'Pak Wisnu meminjam uang di koperasi untuk kepentingan modal usaha sebesar Rp2.000.000 dengan bunga tunggal 2% per bulan. Jika lama meminjam 4 bulan, maka tentukan besar angsuran yang harus dibayar setiap bulan!',
    given: [
      'Modal pinjaman (M₀) = Rp2.000.000',
      'Suku bunga tunggal (i) = 2% per bulan = 0,02',
      'Lama meminjam (n) = 4 bulan',
    ],
    asked: 'Besar angsuran yang harus dibayar setiap bulan.',
    steps: [
      'Hitung total bunga selama 4 bulan: B = M₀ × i × n = 2.000.000 × 0,02 × 4 = Rp160.000.',
      'Hitung total pengembalian (pokok + bunga): M₄ = M₀ + B = 2.000.000 + 160.000 = Rp2.160.000.',
      'Bagi rata ke dalam 4 bulan masa pinjaman: Angsuran/bulan = 2.160.000 / 4 = Rp540.000.',
    ],
    finalAnswer: 'Rp540.000 per bulan',
  },
  {
    id: 'lkpd1-5',
    packetId: 'lkpd-keuangan-1',
    number: '5',
    category: 'keuangan',
    topic: 'Bunga Majemuk',
    difficulty: 'MOTS',
    title: 'Tabungan Ibu Rini di Bank Mutiara',
    prompt:
      'Tanggal 1 Agustus 2023, Ibu Rini menabung di Bank "Mutiara" dengan jumlah Rp1.000.000 dengan bunga majemuk 4,5% per bulan. Jika biaya administrasi tidak dibayarkan, maka tentukan besar tabungan Bu Rini pada bulan Oktober 2024!',
    given: [
      'Modal awal (M₀) = Rp1.000.000',
      'Suku bunga majemuk (i) = 4,5% per bulan = 0,045',
      'Periode: 1 Agustus 2023 s.d. 1 Oktober 2024 = 14 bulan (Agustus 2023–Agustus 2024 = 12 bulan, ditambah September dan Oktober = 14 bulan).',
    ],
    asked: 'Besar tabungan Bu Rini pada bulan Oktober 2024 (M₁₄).',
    steps: [
      'Gunakan rumus bunga majemuk: Mₙ = M₀(1 + i)ⁿ.',
      'Substitusikan nilai: M₁₄ = 1.000.000 × (1 + 0,045)¹⁴ = 1.000.000 × (1,045)¹⁴.',
      'Hitung nilai pangkat: (1,045)¹⁴ ≈ 1,85194492.',
      'M₁₄ = 1.000.000 × 1,85194492 ≈ Rp1.851.945.',
    ],
    finalAnswer: 'Rp1.851.945 (dibulatkan ke rupiah terdekat)',
    note: 'Jika dihitung hingga akhir Oktober 2024 (15 bulan penuh), nilainya menjadi 1.000.000 × (1,045)¹⁵ ≈ Rp1.935.282. Standar selisih tanggal 1 Agustus 2023 ke 1 Oktober 2024 adalah 14 bulan.',
  },
  {
    id: 'lkpd1-6',
    packetId: 'lkpd-keuangan-1',
    number: '6',
    category: 'keuangan',
    topic: 'Bunga Majemuk',
    difficulty: 'MOTS',
    title: 'Mencari Tabungan Awal Pak Rangga',
    prompt:
      'Pada awal bulan, Pak Rangga menabung sebesar M dengan suku bunga majemuk sebesar 6% per bulan. Jika uang Pak Rangga setelah 1 tahun adalah Rp2.010.000, tentukan besarnya tabungan awal! (Petunjuk: 1,06¹¹ = 1,9; 1,06¹² = 2,01; 1,06¹³ = 2,13).',
    given: [
      'Modal akhir (M₁₂) = Rp2.010.000',
      'Suku bunga (i) = 6% per bulan = 0,06',
      'Waktu (n) = 1 tahun = 12 bulan',
      'Petunjuk: (1,06)¹² = 2,01',
    ],
    asked: 'Besarnya tabungan awal (M₀).',
    steps: [
      'Gunakan rumus modal akhir bunga majemuk: Mₙ = M₀(1 + i)ⁿ.',
      'Substitusikan: 2.010.000 = M₀ × (1 + 0,06)¹².',
      'Karena (1,06)¹² = 2,01, maka 2.010.000 = M₀ × 2,01.',
      'M₀ = 2.010.000 / 2,01 = Rp1.000.000.',
    ],
    finalAnswer: 'Rp1.000.000',
  },
  {
    id: 'lkpd1-7',
    packetId: 'lkpd-keuangan-1',
    number: '7',
    category: 'keuangan',
    topic: 'Anuitas',
    difficulty: 'LOTS',
    title: 'Menghitung Anuitas Pinjaman Organisasi X',
    prompt:
      'Organisasi X memiliki pinjaman yang akan segera dilunasi dengan menerapkan sistem anuitas bulanan. Jika besar angsuran Rp240.000 dan bunganya Rp225.000, maka anuitas pinjaman tersebut sebesar?',
    given: [
      'Angsuran pokok (aₙ) = Rp240.000',
      'Bunga (bₙ) = Rp225.000',
    ],
    asked: 'Besar anuitas (A).',
    steps: [
      'Anuitas merupakan jumlah dari angsuran pokok dan bunga pada periode yang sama: A = aₙ + bₙ.',
      'A = 240.000 + 225.000 = Rp465.000.',
    ],
    finalAnswer: 'Rp465.000',
  },
  {
    id: 'lkpd1-8',
    packetId: 'lkpd-keuangan-1',
    number: '8',
    category: 'keuangan',
    topic: 'Anuitas',
    difficulty: 'MOTS',
    title: 'Pembayaran Anuitas Pinjaman Usaha Annisa',
    prompt:
      'Annisa meminjam uang dari suatu bank sebesar Rp3.000.000 untuk modal usahanya. Pembayaran dilakukan dengan sistem anuitas pada perhitungan bunga sebesar 1,5% per bulan. Pinjaman lunas setelah 1/2 tahun dengan pembayaran bulanan. Berapa pembayaran anuitas yang harus dibayar Annisa tiap bulan? Bulatkan ke ribuan terdekat! (Petunjuk: 1,015⁻⁶ = 0,9145; 1,015⁻⁷ = 0,9010; 1,015⁻⁸ = 0,8877).',
    given: [
      'Pinjaman awal (M) = Rp3.000.000',
      'Suku bunga (i) = 1,5% per bulan = 0,015',
      'Jangka waktu (n) = 1/2 tahun = 6 bulan',
      'Petunjuk: 1,015⁻⁶ = 0,9145',
    ],
    asked: 'Pembayaran anuitas bulanan (A) dibulatkan ke ribuan terdekat.',
    steps: [
      'Gunakan rumus anuitas: A = (M × i) / (1 − (1 + i)⁻ⁿ).',
      'Hitung pembilang: M × i = 3.000.000 × 0,015 = 45.000.',
      'Hitung penyebut: 1 − (1,015)⁻⁶ = 1 − 0,9145 = 0,0855.',
      'A = 45.000 / 0,0855 ≈ 526.315,79.',
      'Dibulatkan ke ribuan terdekat menjadi Rp526.000.',
    ],
    finalAnswer: 'Rp526.000 per bulan',
  },

  // =========================================================
  // LKPD 2: Kasus Kontekstual Bunga Tunggal & Majemuk (10 Soal)
  // =========================================================
  {
    id: 'lkpd2-1',
    packetId: 'lkpd-keuangan-2',
    number: '1',
    category: 'keuangan',
    topic: 'Bunga Tunggal',
    difficulty: 'LOTS',
    title: 'Tabungan Kurban Pak Ahmad di Bank Syariah',
    prompt:
      'Pak Ahmad menabung uang di Bank Syariah "Berkah" sebesar Rp10.000.000,00 untuk persiapan ibadah kurban tahun depan. Bank tersebut memberikan bunga tunggal sebesar 0,5% per bulan. Berapakah total tabungan Pak Ahmad setelah genap didiamkan selama 12 bulan?',
    given: [
      'M₀ = Rp10.000.000,00',
      'i = 0,5% per bulan = 0,005',
      'n = 12 bulan',
    ],
    asked: 'Total tabungan Pak Ahmad setelah 12 bulan (M₁₂).',
    steps: [
      'Hitung total bunga: B = M₀ × i × n = 10.000.000 × 0,005 × 12 = Rp600.000,00.',
      'Hitung modal akhir: M₁₂ = M₀ + B = 10.000.000 + 600.000 = Rp10.600.000,00.',
    ],
    finalAnswer: 'Rp10.600.000,00',
  },
  {
    id: 'lkpd2-2',
    packetId: 'lkpd-keuangan-2',
    number: '2',
    category: 'keuangan',
    topic: 'Bunga Tunggal',
    difficulty: 'MOTS',
    title: 'Jangka Waktu Pinjaman UMKM Keripik Tempe',
    prompt:
      'Seorang pemilik UMKM keripik tempe meminjam modal awal di koperasi sebesar Rp5.000.000,00 dengan sistem suku bunga tunggal 10% per tahun. Jika saat melunasi pinjaman ia harus membayar total uang sebesar Rp6.000.000,00, berapa tahun lama jangka waktu pinjaman tersebut?',
    given: [
      'M₀ = Rp5.000.000,00',
      'Mₙ = Rp6.000.000,00',
      'i = 10% per tahun = 0,10',
    ],
    asked: 'Lama jangka waktu pinjaman (n dalam tahun).',
    steps: [
      'Hitung total bunga yang dibayarkan: B = Mₙ − M₀ = 6.000.000 − 5.000.000 = Rp1.000.000,00.',
      'Substitusikan ke rumus B = M₀ × i × n:',
      '1.000.000 = 5.000.000 × 0,10 × n',
      '1.000.000 = 500.000 × n → n = 1.000.000 / 500.000 = 2 tahun.',
    ],
    finalAnswer: '2 tahun',
  },
  {
    id: 'lkpd2-3',
    packetId: 'lkpd-keuangan-2',
    number: '3',
    category: 'keuangan',
    topic: 'Bunga Tunggal',
    difficulty: 'MOTS',
    title: 'Cicilan Kredit Laptop Rizal dengan Uang Muka',
    prompt:
      'Rizal membeli sebuah laptop seharga Rp8.000.000,00 secara kredit dengan membayar uang muka (down payment) sebesar Rp2.000.000,00. Sisa kekurangannya diangsur selama 10 bulan dengan sistem bunga tunggal 1,2% per bulan yang dihitung dari sisa pinjaman pokok. Hitunglah nominal angsuran total yang harus dibayar Rizal setiap bulannya!',
    given: [
      'Harga laptop = Rp8.000.000,00',
      'Uang muka (DP) = Rp2.000.000,00',
      'Sisa pinjaman pokok (M₀) = 8.000.000 − 2.000.000 = Rp6.000.000,00',
      'n = 10 bulan, i = 1,2% per bulan = 0,012',
    ],
    asked: 'Nominal angsuran total per bulan.',
    steps: [
      'Hitung angsuran pokok per bulan: 6.000.000 / 10 = Rp600.000,00.',
      'Hitung bunga per bulan dari sisa pinjaman pokok: 6.000.000 × 0,012 = Rp72.000,00.',
      'Total angsuran per bulan = Angsuran pokok + Bunga = 600.000 + 72.000 = Rp672.000,00.',
      '(Cara alternatif: Total bunga 10 bulan = 720.000 → Total bayar = 6.720.000 → dibagi 10 bulan = Rp672.000,00).',
    ],
    finalAnswer: 'Rp672.000,00 per bulan',
  },
  {
    id: 'lkpd2-4',
    packetId: 'lkpd-keuangan-2',
    number: '4',
    category: 'keuangan',
    topic: 'Bunga Tunggal',
    difficulty: 'MOTS',
    title: 'Lama Investasi Kemitraan Tani Pak Joko',
    prompt:
      'Pak Joko menanamkan modal sebesar Rp15.000.000,00 pada sebuah instrumen investasi kemitraan tani dengan bunga tunggal 8% per tahun. Setelah beberapa bulan diambil, total nilai investasi Pak Joko telah berkembang menjadi Rp16.800.000,00. Berapa bulan lama Pak Joko menyimpan investasi tersebut?',
    given: [
      'M₀ = Rp15.000.000,00',
      'Mₙ = Rp16.800.000,00',
      'i = 8% per tahun = 0,08 per tahun (atau 0,08 / 12 per bulan)',
    ],
    asked: 'Lama investasi dalam satuan bulan.',
    steps: [
      'Hitung besar bunga: B = Mₙ − M₀ = 16.800.000 − 15.000.000 = Rp1.800.000,00.',
      'Hitung lama waktu dalam tahun: 1.800.000 = 15.000.000 × 0,08 × t → 1.800.000 = 1.200.000 × t.',
      't = 1.800.000 / 1.200.000 = 1,5 tahun.',
      'Konversi ke bulan: 1,5 × 12 bulan = 18 bulan.',
    ],
    finalAnswer: '18 bulan',
  },
  {
    id: 'lkpd2-5',
    packetId: 'lkpd-keuangan-2',
    number: '5',
    category: 'keuangan',
    topic: 'Bunga Tunggal',
    difficulty: 'MOTS',
    title: 'Pinjaman Bank Desa dengan Periode Caturwulan',
    prompt:
      'Seorang petani meminjam dana darurat dari bank desa sebesar Rp3.000.000,00 untuk membeli pupuk dan bibit. Bank menerapkan suku bunga tunggal 1,5% per caturwulan (1 caturwulan = 4 bulan). Jika ia melunasi seluruh pinjaman tersebut setelah 2 tahun, berapakah jumlah uang pengembalian totalnya?',
    given: [
      'M₀ = Rp3.000.000,00',
      'i = 1,5% per caturwulan = 0,015',
      'Waktu = 2 tahun = 24 bulan → n = 24 / 4 = 6 caturwulan',
    ],
    asked: 'Jumlah uang pengembalian total (M₆).',
    steps: [
      'Samakan satuan waktu: 2 tahun = 6 periode caturwulan.',
      'Hitung total bunga: B = 3.000.000 × 0,015 × 6 = Rp270.000,00.',
      'Total pengembalian: M₆ = 3.000.000 + 270.000 = Rp3.270.000,00.',
    ],
    finalAnswer: 'Rp3.270.000,00',
  },
  {
    id: 'lkpd2-6',
    packetId: 'lkpd-keuangan-2',
    number: '6',
    category: 'keuangan',
    topic: 'Bunga Majemuk',
    difficulty: 'LOTS',
    title: 'Deposito Keluarga Ibu Siti',
    prompt:
      'Ibu Siti menyimpan uang cadangan keluarganya di deposito perbankan sebesar Rp20.000.000,00 dengan sistem suku bunga majemuk 6% per tahun. Hitunglah total nilai uang Ibu Siti setelah didiamkan selama 3 tahun! (Petunjuk: (1,06)³ = 1,191016).',
    given: [
      'M₀ = Rp20.000.000,00',
      'i = 6% per tahun = 0,06',
      'n = 3 tahun',
      '(1,06)³ = 1,191016',
    ],
    asked: 'Total nilai uang setelah 3 tahun (M₃).',
    steps: [
      'M₃ = M₀(1 + i)ⁿ = 20.000.000 × (1 + 0,06)³.',
      'M₃ = 20.000.000 × 1,191016 = Rp23.820.320,00.',
    ],
    finalAnswer: 'Rp23.820.320,00',
  },
  {
    id: 'lkpd2-7',
    packetId: 'lkpd-keuangan-2',
    number: '7',
    category: 'keuangan',
    topic: 'Bunga Majemuk',
    difficulty: 'LOTS',
    title: 'Kredit Berjangka Ponsel Pintar Rina',
    prompt:
      'Rina berniat membeli ponsel pintar seharga Rp3.000.000,00 menggunakan fasilitas pembayaran berjangka. Penyedia layanan kredit menetapkan suku bunga majemuk sebesar 2% per bulan selama masa cicilan 5 bulan. Berapakah total dana pembayaran akhir yang harus dikeluarkan Rina? (Petunjuk: (1,02)⁵ = 1,10408).',
    given: [
      'M₀ = Rp3.000.000,00',
      'i = 2% per bulan = 0,02',
      'n = 5 bulan',
      '(1,02)⁵ = 1,10408',
    ],
    asked: 'Total dana pembayaran akhir (M₅).',
    steps: [
      'M₅ = M₀(1 + i)ⁿ = 3.000.000 × (1,02)⁵.',
      'M₅ = 3.000.000 × 1,10408 = Rp3.312.240,00.',
    ],
    finalAnswer: 'Rp3.312.240,00',
  },
  {
    id: 'lkpd2-8',
    packetId: 'lkpd-keuangan-2',
    number: '8',
    category: 'keuangan',
    topic: 'Bunga Majemuk',
    difficulty: 'LOTS',
    title: 'Proyeksi Investasi Obligasi Negara',
    prompt:
      'Seorang investor muda menanamkan modal awal sebesar Rp50.000.000,00 pada instrumen reksa dana obligasi negara dengan sistem bunga majemuk 8% per tahun. Berapakah proyeksi nilai investasi tersebut setelah dibiarkan tumbuh selama 4 tahun? (Petunjuk: (1,08)⁴ = 1,36049).',
    given: [
      'M₀ = Rp50.000.000,00',
      'i = 8% per tahun = 0,08',
      'n = 4 tahun',
      '(1,08)⁴ = 1,36049',
    ],
    asked: 'Proyeksi nilai investasi tahun ke-4 (M₄).',
    steps: [
      'M₄ = 50.000.000 × (1,08)⁴ = 50.000.000 × 1,36049.',
      'M₄ = Rp68.024.500,00.',
    ],
    finalAnswer: 'Rp68.024.500,00',
  },
  {
    id: 'lkpd2-9',
    packetId: 'lkpd-keuangan-2',
    number: '9',
    category: 'keuangan',
    topic: 'Bunga Majemuk',
    difficulty: 'MOTS',
    title: 'Dana Hibah Pembangunan Gedung Yayasan',
    prompt:
      'Sebuah yayasan pendidikan menerima bantuan hibah pembangunan gedung sebesar Rp100.000.000,00. Agar dana bertambah sebelum digunakan, dana tersebut disimpan di lembaga keuangan dengan bunga majemuk 4% per semester (6 bulan). Jika dana didiamkan selama 2 tahun (4 periode semester), berapakah total nilai akhir uang yayasan tersebut? (Petunjuk: (1,04)⁴ = 1,16986).',
    given: [
      'M₀ = Rp100.000.000,00',
      'i = 4% per semester = 0,04',
      'n = 2 tahun = 4 semester',
      '(1,04)⁴ = 1,16986',
    ],
    asked: 'Total nilai akhir setelah 4 semester (M₄).',
    steps: [
      'M₄ = 100.000.000 × (1,04)⁴ = 100.000.000 × 1,16986.',
      'M₄ = Rp116.986.000,00.',
    ],
    finalAnswer: 'Rp116.986.000,00',
  },
  {
    id: 'lkpd2-10',
    packetId: 'lkpd-keuangan-2',
    number: '10',
    category: 'keuangan',
    topic: 'Perbandingan Bunga Tunggal vs Majemuk',
    difficulty: 'HOTS',
    title: 'Pemilihan Instrumen Investasi Siska',
    prompt:
      'Siska memiliki modal menganggur sebesar Rp10.000.000,00. Ia dihadapkan pada dua opsi instrumen investasi berdurasi 3 tahun yang berbeda: Opsi A (Bunga Tunggal 10% per tahun) dan Opsi B (Bunga Majemuk 9% per tahun, petunjuk (1,09)³ = 1,29503). Manakah opsi yang lebih menguntungkan bagi Siska dan berapa selisih nominal keuntungannya?',
    given: [
      'M₀ = Rp10.000.000,00',
      'n = 3 tahun',
      'Opsi A: Bunga tunggal 10%/tahun',
      'Opsi B: Bunga majemuk 9%/tahun dengan (1,09)³ = 1,29503',
    ],
    asked: 'Opsi yang lebih menguntungkan dan selisih keuntungannya.',
    steps: [
      'Hitung Opsi A (Bunga Tunggal): B_A = 10.000.000 × 0,10 × 3 = Rp3.000.000,00 → M_A = Rp13.000.000,00.',
      'Hitung Opsi B (Bunga Majemuk): M_B = 10.000.000 × (1,09)³ = 10.000.000 × 1,29503 = Rp12.950.300,00 → B_B = Rp2.950.300,00.',
      'Bandingkan hasil: Rp13.000.000,00 > Rp12.950.300,00, sehingga Opsi A lebih menguntungkan.',
      'Hitung selisih keuntungan: 3.000.000 − 2.950.300 = Rp49.700,00.',
    ],
    finalAnswer: 'Opsi A (Bunga Tunggal 10%) lebih menguntungkan dengan selisih Rp49.700,00',
  },

  // =========================================================
  // LKS TERPADU (No 1 - 9: Keuangan)
  // =========================================================
  {
    id: 'lks-1',
    packetId: 'lks-terpadu',
    number: '1',
    category: 'keuangan',
    topic: 'Bunga Tunggal',
    difficulty: 'LOTS',
    title: 'Menghitung Bunga & Modal Akhir',
    prompt:
      'Modal sebesar Rp15.000.000,00 ditabung dengan bunga tunggal 8% per tahun selama 4 tahun. (a) Berapakah besar bunga tunggal yang diperoleh? (b) Berapakah total modal akhir setelah 4 tahun?',
    given: ['M₀ = Rp15.000.000,00', 'i = 8% per tahun = 0,08', 'n = 4 tahun'],
    steps: [
      'a) B = M₀ × i × n = 15.000.000 × 0,08 × 4 = Rp4.800.000,00.',
      'b) M₄ = M₀ + B = 15.000.000 + 4.800.000 = Rp19.800.000,00.',
    ],
    subAnswers: [
      {
        part: 'a. Besar bunga tunggal',
        steps: ['B = 15.000.000 × 0,08 × 4 = 4.800.000'],
        finalAnswer: 'Rp4.800.000,00',
      },
      {
        part: 'b. Total modal akhir',
        steps: ['M₄ = 15.000.000 + 4.800.000 = 19.800.000'],
        finalAnswer: 'Rp19.800.000,00',
      },
    ],
    finalAnswer: 'a) Rp4.800.000,00 | b) Rp19.800.000,00',
  },
  {
    id: 'lks-2',
    packetId: 'lks-terpadu',
    number: '2',
    category: 'keuangan',
    topic: 'Bunga Tunggal',
    difficulty: 'MOTS',
    title: 'Menghitung Persentase Bunga & Jangka Waktu',
    prompt:
      'Pinjaman sebesar Rp10.000.000,00 berkembang menjadi Rp12.400.000,00 dengan sistem bunga tunggal. (a) Jika jangka waktu peminjaman adalah 3 tahun, hitunglah persentase suku bunga per tahunnya! (b) Jika suku bunga per tahun ditetapkan 6%, berapa bulankah waktu yang dibutuhkan agar modal menjadi Rp12.400.000,00?',
    given: [
      'M₀ = Rp10.000.000,00',
      'Mₙ = Rp12.400.000,00',
      'B = 12.400.000 − 10.000.000 = Rp2.400.000,00',
    ],
    steps: [
      'a) Untuk n = 3 tahun: 2.400.000 = 10.000.000 × i × 3 → i = 2.400.000 / 30.000.000 = 0,08 = 8% per tahun.',
      'b) Untuk i = 6%/tahun = 0,06: 2.400.000 = 10.000.000 × 0,06 × t → t = 2.400.000 / 600.000 = 4 tahun = 4 × 12 = 48 bulan.',
    ],
    subAnswers: [
      {
        part: 'a. Suku bunga per tahun',
        steps: ['i = 2.400.000 / (10.000.000 × 3) = 0,08 = 8%'],
        finalAnswer: '8% per tahun',
      },
      {
        part: 'b. Waktu dalam bulan (jika i = 6%/tahun)',
        steps: ['t = 2.400.000 / (10.000.000 × 0,06) = 4 tahun = 48 bulan'],
        finalAnswer: '48 bulan',
      },
    ],
    finalAnswer: 'a) 8% per tahun | b) 48 bulan',
  },
  {
    id: 'lks-3',
    packetId: 'lks-terpadu',
    number: '3',
    category: 'keuangan',
    topic: 'Bunga Tunggal',
    difficulty: 'HOTS',
    title: 'Menghitung Modal Awal & Analisis Perbandingan Bank',
    prompt:
      'Seseorang menabung di dua bank berbeda dengan sistem bunga tunggal selama 2 tahun. (a) Di Bank X, modal awal M₀ dengan suku bunga 10% per tahun menghasilkan bunga Rp3.000.000,00. Berapakah modal awal M₀ tersebut? (b) Di Bank Y, modal sebesar Rp20.000.000,00 menghasilkan modal akhir Rp25.000.000,00. Manakah bank yang memberikan suku bunga per tahun lebih tinggi?',
    given: ['Lama menabung n = 2 tahun'],
    steps: [
      'a) Bank X: B = M₀ × i × n → 3.000.000 = M₀ × 0,10 × 2 → 3.000.000 = 0,20 × M₀ → M₀ = Rp15.000.000,00.',
      'b) Bank Y: Bunga B_Y = 25.000.000 − 20.000.000 = Rp5.000.000,00. Suku bunga i_Y = 5.000.000 / (20.000.000 × 2) = 5.000.000 / 40.000.000 = 0,125 = 12,5% per tahun.',
      'Perbandingan: i_Y (12,5%) > i_X (10%), jadi Bank Y memberikan suku bunga per tahun lebih tinggi.',
    ],
    subAnswers: [
      {
        part: 'a. Modal awal Bank X (M₀)',
        steps: ['M₀ = 3.000.000 / (0,10 × 2) = 15.000.000'],
        finalAnswer: 'Rp15.000.000,00',
      },
      {
        part: 'b. Perbandingan suku bunga',
        steps: ['Suku bunga Bank Y = 5.000.000 / (20.000.000 × 2) = 12,5% > 10% (Bank X)'],
        finalAnswer: 'Bank Y lebih tinggi (12,5% per tahun)',
      },
    ],
    finalAnswer: 'a) Rp15.000.000,00 | b) Bank Y (12,5% per tahun)',
  },
  {
    id: 'lks-4',
    packetId: 'lks-terpadu',
    number: '4',
    category: 'keuangan',
    topic: 'Bunga Majemuk',
    difficulty: 'LOTS',
    title: 'Modal Akhir & Akumulasi Bunga Majemuk',
    prompt:
      'Modal Rp8.000.000,00 diinvestasikan dengan bunga majemuk 5% per tahun selama 3 tahun. (a) Berapakah nilai modal akhir di akhir tahun ke-3? (b) Berapakah akumulasi bunga majemuk yang diperoleh selama 3 tahun tersebut?',
    given: ['M₀ = Rp8.000.000,00', 'i = 5% = 0,05', 'n = 3 tahun'],
    steps: [
      'a) M₃ = 8.000.000 × (1 + 0,05)³ = 8.000.000 × 1,157625 = Rp9.261.000,00.',
      'b) B = M₃ − M₀ = 9.261.000 − 8.000.000 = Rp1.261.000,00.',
    ],
    subAnswers: [
      {
        part: 'a. Nilai modal akhir tahun ke-3',
        steps: ['M₃ = 8.000.000 × (1,05)³ = 8.000.000 × 1,157625'],
        finalAnswer: 'Rp9.261.000,00',
      },
      {
        part: 'b. Akumulasi bunga majemuk',
        steps: ['B = 9.261.000 − 8.000.000'],
        finalAnswer: 'Rp1.261.000,00',
      },
    ],
    finalAnswer: 'a) Rp9.261.000,00 | b) Rp1.261.000,00',
  },
  {
    id: 'lks-5',
    packetId: 'lks-terpadu',
    number: '5',
    category: 'keuangan',
    topic: 'Bunga Majemuk',
    difficulty: 'MOTS',
    title: 'Periode Majemuk Berbeda (Semester & Triwulan)',
    prompt:
      'Uang sebesar Rp12.000.000,00 dibungakan dengan suku bunga majemuk 12% per tahun selama 2 tahun. (a) Tentukan modal akhir jika bunga dihitung setiap semester (6 bulan sekali)! (b) Tentukan modal akhir jika bunga dihitung setiap triwulan (3 bulan sekali)!',
    given: ['M₀ = Rp12.000.000,00', 'Bunga nominal = 12% per tahun', 'Durasi = 2 tahun'],
    steps: [
      'a) Semester (2 kali/tahun): i = 12% / 2 = 6% = 0,06; n = 2 × 2 = 4 periode. M₄ = 12.000.000 × (1,06)⁴ = 12.000.000 × 1,26247696 = Rp15.149.723,52 (≈ Rp15.149.724).',
      'b) Triwulan (4 kali/tahun): i = 12% / 4 = 3% = 0,03; n = 2 × 4 = 8 periode. M₈ = 12.000.000 × (1,03)⁸ = 12.000.000 × 1,26677008 = Rp15.201.240,98 (≈ Rp15.201.241).',
    ],
    subAnswers: [
      {
        part: 'a. Modal akhir per semester',
        steps: ['i = 6%, n = 4 → M₄ = 12.000.000 × (1,06)⁴'],
        finalAnswer: 'Rp15.149.723,52 (≈ Rp15.149.724)',
      },
      {
        part: 'b. Modal akhir per triwulan',
        steps: ['i = 3%, n = 8 → M₈ = 12.000.000 × (1,03)⁸'],
        finalAnswer: 'Rp15.201.240,98 (≈ Rp15.201.241)',
      },
    ],
    finalAnswer: 'a) Rp15.149.724 | b) Rp15.201.241',
  },
  {
    id: 'lks-6',
    packetId: 'lks-terpadu',
    number: '6',
    category: 'keuangan',
    topic: 'Bunga Majemuk',
    difficulty: 'HOTS',
    title: 'Menghitung Modal Awal & Waktu (n) Bunga Majemuk',
    prompt:
      'Sebuah tabungan bunga majemuk memiliki suku bunga 10% per tahun. (a) Berapakah modal awal yang harus ditanamkan agar dalam waktu 2 tahun modal akhir menjadi Rp24.200.000,00? (b) Berapa tahun waktu yang dibutuhkan agar modal awal Rp10.000.000,00 bertambah menjadi Rp13.310.000,00?',
    given: ['i = 10% per tahun = 0,10'],
    steps: [
      'a) M₂ = M₀(1,10)² → 24.200.000 = M₀ × 1,21 → M₀ = 24.200.000 / 1,21 = Rp20.000.000,00.',
      'b) 13.310.000 = 10.000.000 × (1,10)ⁿ → (1,10)ⁿ = 1,331. Karena (1,1)³ = 1,331, maka n = 3 tahun.',
    ],
    subAnswers: [
      {
        part: 'a. Modal awal yang harus ditanamkan',
        steps: ['M₀ = 24.200.000 / (1,1)² = 24.200.000 / 1,21'],
        finalAnswer: 'Rp20.000.000,00',
      },
      {
        part: 'b. Waktu yang dibutuhkan (n)',
        steps: ['(1,1)ⁿ = 13.310.000 / 10.000.000 = 1,331 = (1,1)³'],
        finalAnswer: '3 tahun',
      },
    ],
    finalAnswer: 'a) Rp20.000.000,00 | b) 3 tahun',
  },
  {
    id: 'lks-7',
    packetId: 'lks-terpadu',
    number: '7',
    category: 'keuangan',
    topic: 'Anuitas',
    difficulty: 'LOTS',
    title: 'Komponen Angsuran & Bunga Bulan Pertama',
    prompt:
      'Pinjaman sebesar Rp20.000.000,00 dilunasi dengan anuitas bulanan sebesar Rp2.500.000,00 pada suku bunga 2% per bulan. (a) Hitunglah besar bunga pada bulan pertama (b₁)! (b) Hitunglah besar angsuran pokok pada bulan pertama (a₁)!',
    given: ['M = Rp20.000.000,00', 'A = Rp2.500.000,00', 'i = 2% per bulan = 0,02'],
    steps: [
      'a) b₁ = M × i = 20.000.000 × 0,02 = Rp400.000,00.',
      'b) a₁ = A − b₁ = 2.500.000 − 400.000 = Rp2.100.000,00.',
    ],
    subAnswers: [
      {
        part: 'a. Bunga bulan pertama (b₁)',
        steps: ['b₁ = 20.000.000 × 0,02'],
        finalAnswer: 'Rp400.000,00',
      },
      {
        part: 'b. Angsuran pokok bulan pertama (a₁)',
        steps: ['a₁ = 2.500.000 − 400.000'],
        finalAnswer: 'Rp2.100.000,00',
      },
    ],
    finalAnswer: 'a) Rp400.000,00 | b) Rp2.100.000,00',
  },
  {
    id: 'lks-8',
    packetId: 'lks-terpadu',
    number: '8',
    category: 'keuangan',
    topic: 'Anuitas',
    difficulty: 'MOTS',
    title: 'Angsuran Ke-n & Sisa Pinjaman',
    prompt:
      'Pinjaman dengan anuitas bulanan memiliki angsuran pertama a₁ = Rp800.000,00 dan suku bunga i = 3% per bulan. (a) Berapakah besar angsuran pada bulan ke-4 (a₄)? (b) Jika besar bunga pada bulan ke-4 adalah Rp300.000,00, berapakah sisa pinjaman pada akhir bulan ke-3 (S₃)?',
    given: ['a₁ = Rp800.000,00', 'i = 3% = 0,03', 'b₄ = Rp300.000,00'],
    steps: [
      'a) Gunakan rumus pertumbuhan angsuran pokok: aₙ = a₁(1 + i)ⁿ⁻¹ → a₄ = 800.000 × (1,03)³ = 800.000 × 1,092727 = Rp874.181,60 (≈ Rp874.182).',
      'b) Bunga bulan ke-4 dihitung dari sisa pinjaman akhir bulan ke-3: b₄ = i × S₃ → 300.000 = 0,03 × S₃ → S₃ = 300.000 / 0,03 = Rp10.000.000,00.',
    ],
    subAnswers: [
      {
        part: 'a. Angsuran pokok bulan ke-4 (a₄)',
        steps: ['a₄ = 800.000 × (1,03)³ = 800.000 × 1,092727'],
        finalAnswer: 'Rp874.181,60 (≈ Rp874.182)',
      },
      {
        part: 'b. Sisa pinjaman akhir bulan ke-3 (S₃)',
        steps: ['S₃ = b₄ / i = 300.000 / 0,03'],
        finalAnswer: 'Rp10.000.000,00',
      },
    ],
    finalAnswer: 'a) Rp874.181,60 | b) Rp10.000.000,00',
  },
  {
    id: 'lks-9',
    packetId: 'lks-terpadu',
    number: '9',
    category: 'keuangan',
    topic: 'Anuitas',
    difficulty: 'HOTS',
    title: 'Menghitung Nilai Anuitas Lengkap & Sisa Pinjaman',
    prompt:
      'Pinjaman sebesar Rp40.000.000,00 akan dilunasi secara anuitas tahunan selama 4 tahun dengan suku bunga 8% per tahun. (a) Hitunglah besar Anuitas (A) tahunannya! (b) Hitunglah besar angsuran pokok pada tahun ke-2 (a₂)! (c) Hitunglah sisa pinjaman pada akhir tahun ke-2 (S₂)!',
    given: ['M = Rp40.000.000,00', 'n = 4 tahun', 'i = 8% per tahun = 0,08'],
    steps: [
      'a) A = (M × i) / (1 − (1 + i)⁻ⁿ) = (40.000.000 × 0,08) / (1 − (1,08)⁻⁴) = 3.200.000 / (1 − 0,73502985) = 3.200.000 / 0,26497015 ≈ Rp12.076.832,19 (≈ Rp12.076.832).',
      'b) b₁ = 40.000.000 × 0,08 = Rp3.200.000. Maka a₁ = A − b₁ = 12.076.832,19 − 3.200.000 = Rp8.876.832,19. Sehingga a₂ = a₁(1 + i) = 8.876.832,19 × 1,08 ≈ Rp9.586.978,77 (≈ Rp9.586.979).',
      'c) Sisa pinjaman akhir tahun ke-2: S₂ = M − (a₁ + a₂) = 40.000.000 − (8.876.832,19 + 9.586.978,77) = 40.000.000 − 18.463.810,96 ≈ Rp21.536.189,04 (≈ Rp21.536.189).',
    ],
    subAnswers: [
      {
        part: 'a. Anuitas tahunan (A)',
        steps: ['A = 3.200.000 / (1 − 1,08⁻⁴) ≈ 12.076.832,19'],
        finalAnswer: 'Rp12.076.832',
      },
      {
        part: 'b. Angsuran pokok tahun ke-2 (a₂)',
        steps: ['a₁ = 12.076.832,19 − 3.200.000 = 8.876.832,19; a₂ = a₁ × 1,08'],
        finalAnswer: 'Rp9.586.979',
      },
      {
        part: 'c. Sisa pinjaman akhir tahun ke-2 (S₂)',
        steps: ['S₂ = 40.000.000 − (8.876.832,19 + 9.586.978,77)'],
        finalAnswer: 'Rp21.536.189',
      },
    ],
    finalAnswer: 'a) Rp12.076.832 | b) Rp9.586.979 | c) Rp21.536.189',
  },
];
