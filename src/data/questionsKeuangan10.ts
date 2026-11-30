import { QuestionItem } from '../types/study';

export const KEUANGAN_10_QUESTIONS: QuestionItem[] = [
  // =========================================================
  // A. BUNGA TUNGGAL (1–4)
  // =========================================================
  {
    id: 'keu-1',
    packetId: 'latihan-keuangan-10',
    number: '1',
    category: 'keuangan',
    topic: 'Bunga Tunggal',
    difficulty: 'LOTS',
    title: 'Besar Bunga Tabungan Anandi Setelah 2 Tahun',
    prompt:
      'Anandi menabung uang di bank sebesar Rp1.000.000,00 dengan suku bunga tunggal 5% per tahun. Besar bunga yang diperoleh Anandi setelah 2 tahun adalah ...',
    options: [
      { label: 'A', text: 'Rp50.000,00' },
      { label: 'B', text: 'Rp100.000,00' },
      { label: 'C', text: 'Rp150.000,00' },
      { label: 'D', text: 'Rp200.000,00' },
      { label: 'E', text: 'Rp250.000,00' },
    ],
    correctOption: 'B',
    steps: [
      'Diketahui M₀ = Rp1.000.000, i = 5%/tahun = 0,05, t = 2 tahun.',
      'B = M₀ × i × t = Rp1.000.000 × 0,05 × 2 = Rp100.000,00 (B).',
    ],
    finalAnswer: 'B. Rp100.000,00',
  },
  {
    id: 'keu-2',
    packetId: 'latihan-keuangan-10',
    number: '2',
    category: 'keuangan',
    topic: 'Bunga Tunggal',
    difficulty: 'LOTS',
    title: 'Jumlah Uang Budi Setelah 3 Tahun Menabung',
    prompt:
      'Budi menyimpan modal sebesar Rp2.000.000,00 di koperasi yang memberikan bunga tunggal 10% per tahun. Jumlah uang Budi setelah 3 tahun menabung adalah ...',
    options: [
      { label: 'A', text: 'Rp2.300.000,00' },
      { label: 'B', text: 'Rp2.400.000,00' },
      { label: 'C', text: 'Rp2.500.000,00' },
      { label: 'D', text: 'Rp2.600.000,00' },
      { label: 'E', text: 'Rp2.800.000,00' },
    ],
    correctOption: 'D',
    steps: [
      'Bunga 3 tahun: B = Rp2.000.000 × 10% × 3 = Rp600.000,00.',
      'Jumlah uang akhir M₃ = M₀ + B = Rp2.000.000 + Rp600.000 = Rp2.600.000,00 (D).',
    ],
    finalAnswer: 'D. Rp2.600.000,00',
  },
  {
    id: 'keu-3',
    packetId: 'latihan-keuangan-10',
    number: '3',
    category: 'keuangan',
    topic: 'Bunga Tunggal',
    difficulty: 'LOTS',
    title: 'Lama Cici Menabung (Bunga Tunggal 6%)',
    prompt:
      'Cici menabung uang sebesar Rp500.000,00 dengan bunga tunggal 6% per tahun. Jika total bunga yang diterima Cici sebesar Rp90.000,00, maka lama Cici menabung adalah ...',
    options: [
      { label: 'A', text: '1 tahun' },
      { label: 'B', text: '2 tahun' },
      { label: 'C', text: '3 tahun' },
      { label: 'D', text: '4 tahun' },
      { label: 'E', text: '5 tahun' },
    ],
    correctOption: 'C',
    steps: [
      'Bunga per tahun = Rp500.000 × 6% = Rp30.000/tahun.',
      'Lama menabung t = Total bunga / Bunga per tahun = Rp90.000 / Rp30.000 = 3 tahun (C).',
    ],
    finalAnswer: 'C. 3 tahun',
  },
  {
    id: 'keu-4',
    packetId: 'latihan-keuangan-10',
    number: '4',
    category: 'keuangan',
    topic: 'Bunga Tunggal',
    difficulty: 'LOTS',
    title: 'Total Bunga Pinjaman Deni Selama 5 Bulan',
    prompt:
      'Deni meminjam uang sebesar Rp1.200.000,00 dengan suku bunga tunggal 1% per bulan. Total bunga yang harus dibayarkan Deni setelah 5 bulan adalah ...',
    options: [
      { label: 'A', text: 'Rp12.000,00' },
      { label: 'B', text: 'Rp36.000,00' },
      { label: 'C', text: 'Rp60.000,00' },
      { label: 'D', text: 'Rp120.000,00' },
      { label: 'E', text: 'Rp600.000,00' },
    ],
    correctOption: 'C',
    steps: [
      'B = Rp1.200.000 × 1% × 5 = Rp12.000 × 5 = Rp60.000,00 (C).',
    ],
    finalAnswer: 'C. Rp60.000,00',
  },

  // =========================================================
  // B. BUNGA MAJEMUK (5–8)
  // =========================================================
  {
    id: 'keu-5',
    packetId: 'latihan-keuangan-10',
    number: '5',
    category: 'keuangan',
    topic: 'Bunga Majemuk',
    difficulty: 'LOTS',
    title: 'Total Uang Eka Setelah 2 Tahun (Majemuk 10%)',
    prompt:
      'Eka menyimpan uang di bank sebesar Rp1.000.000,00 dengan suku bunga majemuk 10% per tahun. Total uang Eka setelah 2 tahun adalah ...',
    options: [
      { label: 'A', text: 'Rp1.100.000,00' },
      { label: 'B', text: 'Rp1.200.000,00' },
      { label: 'C', text: 'Rp1.210.000,00' },
      { label: 'D', text: 'Rp1.220.000,00' },
      { label: 'E', text: 'Rp1.300.000,00' },
    ],
    correctOption: 'C',
    steps: [
      'M₂ = M₀(1 + i)² = Rp1.000.000 × (1 + 0,10)² = Rp1.000.000 × 1,21 = Rp1.210.000,00 (C).',
    ],
    finalAnswer: 'C. Rp1.210.000,00',
  },
  {
    id: 'keu-6',
    packetId: 'latihan-keuangan-10',
    number: '6',
    category: 'keuangan',
    topic: 'Bunga Majemuk',
    difficulty: 'LOTS',
    title: 'Nilai Modal Fafa pada Akhir Periode ke-3 (Majemuk 2%)',
    prompt:
      'Fafa menginvestasikan modal sebesar Rp10.000.000,00 dengan bunga majemuk 2% per periode. Besar nilai modal tersebut pada akhir periode ke-3 adalah ...',
    options: [
      { label: 'A', text: 'Rp10.600.000,00' },
      { label: 'B', text: 'Rp10.612.000,00' },
      { label: 'C', text: 'Rp10.612.080,00' },
      { label: 'D', text: 'Rp10.612.800,00' },
      { label: 'E', text: 'Rp10.800.000,00' },
    ],
    correctOption: 'C',
    steps: [
      'M₃ = Rp10.000.000 × (1,02)³.',
      '(1,02)³ = 1,0404 × 1,02 = 1,061208.',
      'M₃ = Rp10.000.000 × 1,061208 = Rp10.612.080,00 (C).',
    ],
    finalAnswer: 'C. Rp10.612.080,00',
  },
  {
    id: 'keu-7',
    packetId: 'latihan-keuangan-10',
    number: '7',
    category: 'keuangan',
    topic: 'Bunga Majemuk',
    difficulty: 'LOTS',
    title: 'Tabungan Gita pada Akhir Triwulan ke-2',
    prompt:
      'Gita menyimpan uang sebesar Rp4.000.000,00 di bank yang memberikan bunga majemuk 5% per triwulan. Jumlah uang Gita pada akhir triwulan ke-2 adalah ...',
    options: [
      { label: 'A', text: 'Rp4.400.000,00' },
      { label: 'B', text: 'Rp4.410.000,00' },
      { label: 'C', text: 'Rp4.420.000,00' },
      { label: 'D', text: 'Rp4.500.000,00' },
      { label: 'E', text: 'Rp4.510.000,00' },
    ],
    correctOption: 'B',
    steps: [
      'M₂ = Rp4.000.000 × (1,05)² = Rp4.000.000 × 1,1025 = Rp4.410.000,00 (B).',
    ],
    finalAnswer: 'B. Rp4.410.000,00',
  },
  {
    id: 'keu-8',
    packetId: 'latihan-keuangan-10',
    number: '8',
    category: 'keuangan',
    topic: 'Bunga Majemuk',
    difficulty: 'MOTS',
    title: 'Total Bunga Tabungan Heri Setelah 2 Tahun',
    prompt:
      'Heri menabung Rp2.000.000,00 dengan suku bunga majemuk 20% per tahun. Besar total bunga yang didapatkan Heri setelah 2 tahun adalah ...',
    options: [
      { label: 'A', text: 'Rp400.000,00' },
      { label: 'B', text: 'Rp800.000,00' },
      { label: 'C', text: 'Rp880.000,00' },
      { label: 'D', text: 'Rp960.000,00' },
      { label: 'E', text: 'Rp2.880.000,00' },
    ],
    correctOption: 'C',
    steps: [
      'Modal akhir M₂ = Rp2.000.000 × (1,20)² = Rp2.000.000 × 1,44 = Rp2.880.000,00.',
      'Total bunga = M₂ − M₀ = Rp2.880.000 − Rp2.000.000 = Rp880.000,00 (C).',
    ],
    finalAnswer: 'C. Rp880.000,00',
  },

  // =========================================================
  // C. ANUITAS (9–10)
  // =========================================================
  {
    id: 'keu-9',
    packetId: 'latihan-keuangan-10',
    number: '9',
    category: 'keuangan',
    topic: 'Anuitas',
    difficulty: 'LOTS',
    title: 'Angsuran Pokok Bulan Pertama Irfan',
    prompt:
      'Irfan membayar anuitas bulanan sebesar Rp500.000,00 untuk melunasi pinjamannya. Jika bunga pada bulan pertama adalah Rp150.000,00, maka besar angsuran pokok pada bulan pertama adalah ...',
    options: [
      { label: 'A', text: 'Rp300.000,00' },
      { label: 'B', text: 'Rp350.000,00' },
      { label: 'C', text: 'Rp400.000,00' },
      { label: 'D', text: 'Rp500.000,00' },
      { label: 'E', text: 'Rp650.000,00' },
    ],
    correctOption: 'B',
    steps: [
      'a₁ = A − b₁ = Rp500.000 − Rp150.000 = Rp350.000,00 (B).',
    ],
    finalAnswer: 'B. Rp350.000,00',
  },
  {
    id: 'keu-10',
    packetId: 'latihan-keuangan-10',
    number: '10',
    category: 'keuangan',
    topic: 'Anuitas',
    difficulty: 'MOTS',
    title: 'Angsuran Pertama Pinjaman Joni (Bunga 2%/Bulan)',
    prompt:
      'Joni meminjam uang Rp6.000.000,00 dengan sistem anuitas dan bunga 2% per bulan. Jika anuitas tiap bulan adalah Rp700.000,00, maka angsuran pertama yang dibayarkan Joni adalah ...',
    options: [
      { label: 'A', text: 'Rp120.000,00' },
      { label: 'B', text: 'Rp580.000,00' },
      { label: 'C', text: 'Rp600.000,00' },
      { label: 'D', text: 'Rp620.000,00' },
      { label: 'E', text: 'Rp700.000,00' },
    ],
    correctOption: 'B',
    steps: [
      'Bunga bulan ke-1: b₁ = M × i = Rp6.000.000 × 2% = Rp120.000,00.',
      'Angsuran pokok bulan ke-1: a₁ = A − b₁ = Rp700.000 − Rp120.000 = Rp580.000,00 (B).',
    ],
    finalAnswer: 'B. Rp580.000,00',
  },
];
