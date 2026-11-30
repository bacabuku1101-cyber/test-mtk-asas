/**
 * Kisi-Kisi Matematika ASAS Kelas XII.
 *
 * SUMBER (bukan karangan):
 * - Foto kisi-kisi resmi "Materi | Sub" yang dilampirkan pengguna
 *   (WhatsApp Image 2026-11-19 at 13.10.05.jpeg): 3 kelompok materi,
 *   17 baris sub (baris terakhir "bersyarat (tanpa pengembalian)" terbaca
 *   sebagian di foto dan dipadukan dengan tag topik data soal).
 * - Struktur cakupan dokumen resmi
 *   `Soal_Latihan_Persiapan_ASAS_Matematika_XII__1__8b46bb15.pdf`
 *   (hal. 1: I. MATEMATIKA KEUANGAN; hal. 2: II. KAIDAH PENCACAHAN;
 *   hal. 5: III. PELUANG) beserta label sub per soalnya.
 *
 * ATURAN: baris, urutan, dan wording sub TIDAK boleh ditambah/diubah tanpa
 * dokumen sumber baru. `topicKeys` hanyalah kunci pencocokan tag topik yang
 * SUDAH ADA di `allQuestions.ts` (untuk statistik cakupan & filter ujian) —
 * bukan indikator baru.
 */

export type MtkMateriGroup = "Mtk Keuangan" | "Kaidah Pencacahan" | "Peluang";

export interface MtkKisiRow {
  id: string;
  materi: MtkMateriGroup;
  /** Teks sub persis seperti pada dokumen kisi. */
  sub: string;
  /** Substring tag `topic` pada soal yang mewakili sub ini. */
  topicKeys: string[];
  /** Kecualikan tag yang mengandung kunci ini (mis. "siklis" di luar permutasi biasa). */
  excludeKeys?: string[];
}

export const MTK_KISI_SOURCE_NOTE =
  "Sumber: foto kisi-kisi resmi (WhatsApp, 19 Nov 2026) dipadukan dengan struktur " +
  "cakupan Soal Latihan Gabungan Persiapan ASAS (hal. 1–6).";

export const MTK_KISI_ROWS: MtkKisiRow[] = [
  // ——— Mtk Keuangan (foto WA) ———
  { id: "bunga-tunggal", materi: "Mtk Keuangan", sub: "Bunga Tunggal", topicKeys: ["bunga tunggal"] },
  { id: "bunga-majemuk", materi: "Mtk Keuangan", sub: "Bunga Majemuk", topicKeys: ["majemuk"] },
  { id: "anuitas", materi: "Mtk Keuangan", sub: "Anuitas", topicKeys: ["anuitas"] },
  // ——— Kaidah Pencacahan (foto WA) ———
  { id: "faktorial", materi: "Kaidah Pencacahan", sub: "Faktorial", topicKeys: ["faktorial"] },
  {
    id: "aturan-penjumlahan",
    materi: "Kaidah Pencacahan",
    sub: "Aturan Penjumlahan",
    topicKeys: ["penjumlahan"],
  },
  {
    id: "aturan-perkalian",
    materi: "Kaidah Pencacahan",
    sub: "Aturan Perkalian",
    topicKeys: ["perkalian"],
  },
  {
    id: "permutasi-unsur-berbeda",
    materi: "Kaidah Pencacahan",
    sub: "Permutasi unsur berbeda",
    topicKeys: ["permutasi"],
    excludeKeys: ["siklis", "unsur sama"],
  },
  {
    id: "permutasi-r-dari-n",
    materi: "Kaidah Pencacahan",
    sub: "permutasi r dari n unsur",
    topicKeys: ["permutasi r dari n", "permutasi dasar", "permutasi elemen berbeda"],
  },
  {
    id: "permutasi-unsur-sama",
    materi: "Kaidah Pencacahan",
    sub: "permutasi unsur yang sama",
    topicKeys: ["unsur sama"],
  },
  {
    id: "permutasi-siklis",
    materi: "Kaidah Pencacahan",
    sub: "permutasi siklis",
    topicKeys: ["siklis"],
  },
  { id: "kombinasi", materi: "Kaidah Pencacahan", sub: "Kombinasi", topicKeys: ["kombinasi"] },
  // ——— Peluang (foto WA) ———
  {
    id: "peluang-kejadian-sederhana",
    materi: "Peluang",
    sub: "Peluang kejadian sederhana",
    topicKeys: ["peluang sederhana", "peluang dasar", "kejadian sederhana", "ruang sampel"],
  },
  {
    id: "frekuensi-harapan",
    materi: "Peluang",
    sub: "Frekuensi harapan",
    topicKeys: ["frekuensi harapan"],
  },
  {
    id: "peluang-komplement",
    materi: "Peluang",
    sub: "Peluang komplement",
    topicKeys: ["komplement", "komplemen"],
  },
  {
    id: "gabungan-dua-kejadian",
    materi: "Peluang",
    sub: "gabungan dua kejadian",
    topicKeys: ["gabungan"],
    excludeKeys: ["penjumlahan"],
  },
  {
    id: "saling-bebas",
    materi: "Peluang",
    sub: "saling bebas",
    topicKeys: ["saling bebas", "saling lepas"],
    excludeKeys: ["bersyarat"],
  },
  {
    id: "bersyarat-tanpa-pengembalian",
    materi: "Peluang",
    sub: "bersyarat (tanpa pengembalian)",
    topicKeys: ["bersyarat", "tanpa pengembalian", "bayes"],
  },
];

/** Cocokkan tag topik soal dengan satu baris kisi (substring + exclude). */
export function matchesKisiRow(row: MtkKisiRow, topic: string): boolean {
  const t = topic.toLowerCase();
  const hit = row.topicKeys.some((k) => t.includes(k.toLowerCase()));
  if (!hit) return false;
  if (row.excludeKeys?.some((k) => t.includes(k.toLowerCase()))) return false;
  return true;
}

export const MTK_MATERI_GROUPS: MtkMateriGroup[] = [
  "Mtk Keuangan",
  "Kaidah Pencacahan",
  "Peluang",
];
