/**
 * Kisi-Kisi Matematika ASAS Kelas XII — PEMETAAN PRESISI.
 *
 * SUMBER (bukan karangan):
 * - Foto kisi-kisi resmi "Materi | Sub" (WhatsApp Image 2026-11-19):
 *   3 kelompok materi, 17 baris sub. Baris terakhir
 *   "bersyarat (tanpa pengembalian)" terbaca sebagian di foto → ditandai
 *   `provisional: true` = TRANSKRIPSI SEMENTARA sampai ada sumber lengkap.
 * - Struktur & label sub per soal pada dokumen resmi
 *   `Soal_Latihan_Persiapan_ASAS_Matematika_XII__1__8b46bb15.pdf`
 *   (43 label sub: Bunga Tunggal … Peluang Bersyarat — semuanya persis
 *   mengikuti17 baris kisi di atas).
 *
 * ATURAN PENCOCOKAN (ketat — bukan substring umum):
 * 1. `allowedTopics` dicocokkan EKSAK (case-insensitive) terhadap label `topic`
 *    soal. Substring umum tidak dipakai sehingga "Kombinasi Bersyarat" tidak
 *    otomatis masuk sub "bersyarat", dsb.
 * 2. `requireAnyOf`: untuk label ambigu, prompt soal wajib mengandung salah
 *    satu frasa bukti (mis. tanpa pengembalian) sebelum baris dianggap cocok.
 *    Label yang sudah mengandung `labelEvidence` tidak perlu bukti isi lagi.
 * 3. `QUESTION_OVERRIDES`: soal dengan label yang terbelah antar konsep
 *    (mis. "Permutasi Kata" bisa unsur sama / unsur berbeda) ditentukan
 *    per nomor soal berdasarkan isi — daftar ini eksplisit dan diuji.
 * 4. Multi-pemetaan hanya boleh bila labelnya tercatat di
 *    `DOCUMENTED_OVERLAPS` dengan alasan (diuji otomatis).
 *
 * JANGAN mengubah baris/urutan/sub tanpa dokumen sumber baru.
 */

import type { QuestionItem } from "../types/study";

export type MtkMateriGroup = "Mtk Keuangan" | "Kaidah Pencacahan" | "Peluang";

export interface MtkKisiRow {
  id: string;
  materi: MtkMateriGroup;
  /** Teks sub sesuai dokumen kisi (baris terakhir = transkripsi sementara). */
  sub: string;
  /** Label topik soal yang MASUK baris ini — dicocokkan eksak. */
  allowedTopics: string[];
  /** Frasa bukti pada prompt: wajib ada salah satu (kecuali labelEvidence cocok). */
  requireAnyOf?: string[];
  /** Bila label mengandung frasa ini, bukti isi tidak diperlukan lagi. */
  labelEvidence?: string[];
  /** Baris dari foto terpotong — wording belum terverifikasi verbatim. */
  provisional?: boolean;
}

/** Frasa bukti "tanpa pengembalian" untuk sub bersyarat. */
const TANPA_EVIDENCE = [
  "tanpa pengembalian",
  "tanpa dikembalikan",
  "tidak dikembalikan",
  "without replacement",
];

export const MTK_KISI_SOURCE_NOTE =
  "Sumber: foto kisi-kisi resmi (WhatsApp, 19 Nov 2026) dipadukan dengan label " +
  "sub per soal pada Soal Latihan Gabungan Persiapan ASAS (hal. 1–6). " +
  "Baris terakhir merupakan transkripsi sementara dari foto yang terpotong — " +
  "wording lengkapnya menunggu sumber utuh.";

export const MTK_KISI_ROWS: MtkKisiRow[] = [
  // ——— Mtk Keuangan (foto WA) ———
  {
    id: "bunga-tunggal",
    materi: "Mtk Keuangan",
    sub: "Bunga Tunggal",
    allowedTopics: ["Bunga Tunggal", "Konsep Bunga Tunggal", "Perbandingan Bunga Tunggal vs Majemuk"],
  },
  {
    id: "bunga-majemuk",
    materi: "Mtk Keuangan",
    sub: "Bunga Majemuk",
    allowedTopics: ["Bunga Majemuk", "Konsep Bunga Majemuk", "Perbandingan Bunga Tunggal vs Majemuk"],
  },
  {
    id: "anuitas",
    materi: "Mtk Keuangan",
    sub: "Anuitas",
    allowedTopics: ["Anuitas", "Konsep Anuitas"],
  },
  // ——— Kaidah Pencacahan (foto WA) ———
  { id: "faktorial", materi: "Kaidah Pencacahan", sub: "Faktorial", allowedTopics: ["Faktorial"] },
  {
    id: "aturan-penjumlahan",
    materi: "Kaidah Pencacahan",
    sub: "Aturan Penjumlahan",
    allowedTopics: [
      "Aturan Penjumlahan",
      "Aturan Penjumlahan (Bilingual)",
      "Aturan Penjumlahan & Perkalian",
      "Aturan Perkalian & Penjumlahan",
    ],
  },
  {
    id: "aturan-perkalian",
    materi: "Kaidah Pencacahan",
    sub: "Aturan Perkalian",
    allowedTopics: [
      "Aturan Perkalian",
      "Aturan Perkalian (Bilingual)",
      "Aturan Perkalian (Penyusunan Angka)",
      "Aturan Perkalian (Susun Angka)",
      "Aturan Penjumlahan & Perkalian",
      "Aturan Perkalian & Penjumlahan",
      // Konten = penerapan aturan perkalian (bukan peluang bersyarat):
      "Aturan Perkalian Bersyarat",
      "Aturan Pencacahan Rute Bertingkat",
      "Kombinasi & Aturan Perkalian",
      "Permutasi / Aturan Perkalian",
    ],
  },
  {
    id: "permutasi-unsur-berbeda",
    materi: "Kaidah Pencacahan",
    sub: "Permutasi unsur berbeda",
    // Susunan SELURUH unsur berbeda (bukan P(n,r)) — sesuai soal resmi17–18.
    allowedTopics: [
      "Permutasi Unsur Berbeda",
      "Permutasi Pembatasan (Berkelompok)",
      "Permutasi dengan Syarat (English)",
      "Permutasi Bersyarat",
      // teknik blok/susunan berdekatan sama dengan soal resmi no.18:
      "Peluang dengan Permutasi Blok",
    ],
  },
  {
    id: "permutasi-r-dari-n",
    materi: "Kaidah Pencacahan",
    sub: "permutasi r dari n unsur",
    // Dipisahkan tegas dari "Permutasi unsur berbeda" (dua baris kisi berbeda).
    allowedTopics: [
      "Permutasi r dari n Unsur",
      "Permutasi",
      "Persamaan Permutasi",
      "Permutasi Dasar",
      "Permutasi Elemen Berbeda",
      "Permutasi / Aturan Perkalian",
    ],
  },
  {
    id: "permutasi-unsur-sama",
    materi: "Kaidah Pencacahan",
    sub: "permutasi unsur yang sama",
    allowedTopics: [
      "Permutasi Unsur Sama",
      "Permutasi Unsur Sama (Grid Koordinat)",
      "Permutasi Unsur Sama & Siklis",
    ],
  },
  {
    id: "permutasi-siklis",
    materi: "Kaidah Pencacahan",
    sub: "permutasi siklis",
    // "Permutasi Siklis Bersyarat" HANYA di sini — bukan sub peluang bersyarat.
    allowedTopics: [
      "Permutasi Siklis",
      "Permutasi Siklis (Bilingual)",
      "Permutasi Siklis Bersyarat",
      "Permutasi Unsur Sama & Siklis",
    ],
  },
  {
    id: "kombinasi",
    materi: "Kaidah Pencacahan",
    sub: "Kombinasi",
    allowedTopics: [
      "Kombinasi",
      "Kombinasi (Benar/Salah)",
      "Kombinasi (Bilingual)",
      "Kombinasi (English)",
      "Kombinasi Benda Identik (Stars and Bars)",
      "Kombinasi Dasar",
      "Kombinasi Geometri",
      "Kombinasi Kasus (English)",
      "Kombinasi Kompleks",
      "Pemodelan Kombinasi",
      "Persamaan Kombinasi",
      "Kombinasi dengan Syarat Wajib",
      "Kombinasi Bersyarat",
      "Kombinasi & Aturan Perkalian",
      // Soal peluang yang inti hitungannya teknik kombinasi C(n,r):
      "Peluang dengan Kombinasi",
      "Peluang Kombinasi",
      "Peluang Kombinasi (Bilingual)",
      "Peluang Komplemen & Kombinasi",
      "Peluang Komplemen & Kombinasi (Bilingual)",
      "Peluang Bersyarat & Kombinasi",
      "Frekuensi Harapan & Kombinasi",
      "Peluang Kombinasi & Saling Lepas",
      "Peluang Kombinasi & Komplemen (Bilingual)",
    ],
  },
  // ——— Peluang (foto WA) ———
  {
    id: "peluang-kejadian-sederhana",
    materi: "Peluang",
    sub: "Peluang kejadian sederhana",
    allowedTopics: [
      "Peluang Kejadian Sederhana",
      "Peluang Kejadian Sederhana (Kartu Bridge)",
      "Peluang Sederhana",
      "Peluang Sederhana (2 Dadu)",
      "Peluang Dasar",
      "Ruang Sampel & Peluang Kejadian",
      // Dokumen resmi melabeli soal dadu sebagai "Peluang Sederhana";
      // koin/ dadu = kejadian klasik satu tahap.
      "Peluang 2 Dadu",
      "Peluang 2 Dadu (Bilingual)",
      "Peluang Pelemparan 2 Dadu",
      "Peluang Pelemparan Koin",
      "Peluang 3 Dadu",
    ],
  },
  {
    id: "frekuensi-harapan",
    materi: "Peluang",
    sub: "Frekuensi harapan",
    allowedTopics: ["Frekuensi Harapan", "Frekuensi Harapan & Kombinasi"],
  },
  {
    id: "peluang-komplement",
    materi: "Peluang",
    sub: "Peluang komplement",
    allowedTopics: [
      "Peluang Komplemen",
      "Peluang Komplemen (Kartu Bridge)",
      "Peluang Komplemen & Diagram Venn",
      "Peluang Komplemen & Himpunan",
      "Peluang Komplemen & Kartu Bridge",
      "Peluang Komplemen & Kombinasi",
      "Peluang Komplemen & Kombinasi (Bilingual)",
      "Peluang Komplemen 3 Kejadian Bebas (Bilingual)",
      "Distribusi Binomial & Komplemen (Bilingual)",
    ],
  },
  {
    id: "gabungan-dua-kejadian",
    materi: "Peluang",
    sub: "gabungan dua kejadian",
    // Semua topik di bawah ini berisi HITUNGAN GABUNGAN P(A∪B)
    // (union "atau" — termasuk kasus saling lepas/tidak saling lepas),
    // tetapi TIDAK termasuk "saling bebas" (kebebasan kejadian).
    allowedTopics: [
      "Aturan Gabungan Peluang",
      "Gabungan Dua Kejadian",
      "Gabungan Dua Kejadian & Himpunan",
      "Peluang Gabungan Dua Kejadian Saling Bebas",
      "Peluang Gabungan Tidak Saling Lepas",
      "Peluang Gabungan Tidak Saling Lepas (Bilingual)",
      "Peluang Gabungan Tidak Saling Lepas (Kartu Bridge)",
      "Peluang Gabungan & Himpunan (Bilingual)",
      "Peluang Gabungan & Bersyarat (Bilingual)",
      "Peluang Kejadian Saling Lepas",
      "Peluang Kejadian Tidak Saling Lepas",
      "Peluang Tidak Saling Lepas (Kartu Bridge)",
      "Peluang Kombinasi & Saling Lepas",
    ],
  },
  {
    id: "saling-bebas",
    materi: "Peluang",
    sub: "saling bebas",
    // HANYA topik kebebasan (independence). "Saling lepas"/"tidak saling
    // lepas" TIDAK masuk — konsepnya berbeda (mutually exclusive vs bebas).
    allowedTopics: [
      "Kejadian Saling Bebas",
      "Peluang Kejadian Saling Bebas",
      "Peluang Kejadian Saling Bebas (2 Dadu)",
      "Peluang Kejadian Saling Bebas (Bilingual)",
      "Peluang Saling Bebas (Dengan Pengembalian)",
      "Peluang Saling Bebas (Koin & Dadu)",
      "Peluang Gabungan Dua Kejadian Saling Bebas",
      "Peluang Komplemen 3 Kejadian Bebas (Bilingual)",
      // bagian (b) soal ini membuktikan kebebasan dua kejadian:
      "Peluang Bersyarat & Uji Kebebasan (Bilingual)",
    ],
  },
  {
    id: "bersyarat-tanpa-pengembalian",
    materi: "Peluang",
    sub: "bersyarat (tanpa pengembalian)",
    provisional: true, // foto terpotong — transkripsi sementara
    labelEvidence: ["tanpa pengembalian"],
    requireAnyOf: TANPA_EVIDENCE,
    // Label "Bersyarat" saja TIDAK cukup: prompt wajib membuktikan
    // tanpa pengembalian (lihat requireAnyOf). "Kombinasi Bersyarat",
    // "Permutasi Siklis Bersyarat", "Aturan Perkalian Bersyarat", dan
    // "Teorema Bayes" TIDAK ada di daftar ini.
    allowedTopics: [
      "Peluang Bersyarat",
      "Peluang Bersyarat (Aljabar)",
      "Peluang Bersyarat (Kartu Bridge)",
      "Peluang Bersyarat (Tanpa Pengembalian)",
      "Peluang Bersyarat Tanpa Pengembalian",
      "Peluang Bersyarat Tanpa Pengembalian (Bilingual)",
      "Peluang Bersyarat & Kombinasi",
      "Peluang Gabungan & Bersyarat (Bilingual)",
      "Peluang Tanpa Pengembalian",
      "Peluang Total & Simetri Tanpa Pengembalian",
    ],
  },
];

/**
 * Soal dengan label terbelah antar konsep — ditentukan per nomor soal
 * berdasarkan ISI (diperiksa langsung, lihat catatan per entri).
 * Jika sebuah id ada di sini, hasilnya menggantikan pencocokan label.
 */
export const QUESTION_OVERRIDES: Record<string, string[]> = {
  // SEKOLAH: huruf S berulang → permutasi unsur sama (bukan berbeda).
  "komb20-5": ["permutasi-unsur-sama"],
  // MIPA: 4 huruf BERBEDA disusun semua → unsur berbeda.
  "komb20-8": ["permutasi-unsur-berbeda"],
  // Digit1,3,5 masing-masing sekali → susunan seluruh unsur → unsur berbeda.
  "pc-22": ["permutasi-unsur-berbeda"],
  // 3 huruf dari A,B,C,D → P(4,3) → r dari n.
  "pc-25": ["permutasi-r-dari-n"],
  // Pilih3 berposisi dari6 orang → P(6,3) → r dari n.
  "mk-6": ["permutasi-r-dari-n"],
  // Pilih3 sebagai tim (tanpa posisi) → C(6,3) → kombinasi.
  "mk-7": ["kombinasi"],
};

/**
 * Satu-satunya label yang BOLEH terpetak ke >1 baris, beserta alasannya.
 * Tes otomatis menolak soal lintas-sub yang tidak tercatat di sini.
 */
export const DOCUMENTED_OVERLAPS: Record<
  string,
  { rows: string[]; reason: string }
> = {
  "Perbandingan Bunga Tunggal vs Majemuk": {
    rows: ["bunga-tunggal", "bunga-majemuk"],
    reason: "soal membandingkan langsung kedua sistem bunga",
  },
  "Aturan Penjumlahan & Perkalian": {
    rows: ["aturan-penjumlahan", "aturan-perkalian"],
    reason: "menerapkan kedua aturan dalam satu soal",
  },
  "Aturan Perkalian & Penjumlahan": {
    rows: ["aturan-penjumlahan", "aturan-perkalian"],
    reason: "menerapkan kedua aturan dalam satu soal",
  },
  "Kombinasi & Aturan Perkalian": {
    rows: ["kombinasi", "aturan-perkalian"],
    reason: "tahap penghitungan kombinasi memakai aturan perkalian",
  },
  "Permutasi / Aturan Perkalian": {
    rows: ["permutasi-r-dari-n", "aturan-perkalian"],
    reason: "nomor polisi = P(n,r) sekaligus penerapan aturan perkalian",
  },
  "Permutasi Unsur Sama & Siklis": {
    rows: ["permutasi-unsur-sama", "permutasi-siklis"],
    reason: "menguji kedua teknik dalam satu soal",
  },
  "Peluang Gabungan Dua Kejadian Saling Bebas": {
    rows: ["gabungan-dua-kejadian", "saling-bebas"],
    reason: "gabungan dua kejadian yang saling bebas",
  },
  "Frekuensi Harapan & Kombinasi": {
    rows: ["frekuensi-harapan", "kombinasi"],
    reason: "frekuensi harapan dihitung memakai kombinasi",
  },
  "Peluang Komplemen & Kombinasi": {
    rows: ["peluang-komplement", "kombinasi"],
    reason: "komplemen dihitung memakai kombinasi",
  },
  "Peluang Komplemen & Kombinasi (Bilingual)": {
    rows: ["peluang-komplement", "kombinasi"],
    reason: "komplemen dihitung memakai kombinasi",
  },
  "Peluang Kombinasi & Komplemen (Bilingual)": {
    rows: ["peluang-komplement", "kombinasi"],
    reason: "komplemen dihitung memakai kombinasi",
  },
  "Peluang Bersyarat & Kombinasi": {
    rows: ["kombinasi", "bersyarat-tanpa-pengembalian"],
    reason: "kombinasi + peluang bersyarat tanpa pengembalian (bukti frasa wajib)",
  },
  "Peluang Komplemen 3 Kejadian Bebas (Bilingual)": {
    rows: ["peluang-komplement", "saling-bebas"],
    reason: "komplemen pada kejadian-kejadian yang bebas",
  },
  "Peluang Gabungan & Bersyarat (Bilingual)": {
    rows: ["gabungan-dua-kejadian", "bersyarat-tanpa-pengembalian"],
    reason: "gabungan + bersyarat bila bukti tanpa pengembalian ada pada prompt",
  },
  "Peluang Kombinasi & Saling Lepas": {
    rows: ["gabungan-dua-kejadian", "kombinasi"],
    reason: "gabungan seri donat dihitung memakai kombinasi",
  },
};

type KisiProbe = Pick<QuestionItem, "id" | "topic" | "prompt">;

/** Cocokkan SATU soal terhadap SATU baris kisi (presisi, bukan substring). */
export function matchesKisiRow(row: MtkKisiRow, q: KisiProbe): boolean {
  // Override per soal bersifat menggantikan (bukan menambah) pencocokan label.
  const override = QUESTION_OVERRIDES[q.id];
  if (override) return override.includes(row.id);

  const topic = q.topic.toLowerCase();
  if (!row.allowedTopics.some((t) => t.toLowerCase() === topic)) return false;

  if (row.requireAnyOf) {
    // Label yang sudah memuat frasa bukti tidak perlu dicek ke prompt.
    const selfEvident =
      row.labelEvidence?.some((ev) => topic.includes(ev.toLowerCase())) ?? false;
    if (!selfEvident) {
      const prompt = q.prompt.toLowerCase();
      if (!row.requireAnyOf.some((f) => prompt.includes(f))) return false;
    }
  }
  return true;
}

/** Semua baris yang cocok untuk satu soal. */
export function rowsForQuestion(q: KisiProbe): MtkKisiRow[] {
  return MTK_KISI_ROWS.filter((row) => matchesKisiRow(row, q));
}

export function getKisiRow(id: string): MtkKisiRow | undefined {
  return MTK_KISI_ROWS.find((r) => r.id === id);
}

export const MTK_MATERI_GROUPS: MtkMateriGroup[] = [
  "Mtk Keuangan",
  "Kaidah Pencacahan",
  "Peluang",
];
