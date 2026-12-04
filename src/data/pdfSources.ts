/**
 * Pemetaan EKSPLISIT nama file PDF sumber (disk) ↔ pemakainya.
 *
 * Fakta: nama file di `public/assets/aistudio/` memuat suffix hash (mis.
 * `...__1__53fc4e01.pdf`), sedangkan `packets.ts` menyimpan nama tampilan
 * tanpa suffix. Pemetaan prefix otomatis pernah salah (ambiguitas dua file
 * "Latihan_Soal_Peluang*"), sehingga pemetaan dilakukan manual per paket
 * dan dijaga oleh `pdfSources.test.ts` (keberadaan file di disk).
 *
 * Tidak ada file yang yatim: 14 PDF = 14 paket, 1 PDF materi (Materi Anuitas)
 * dipetakan ke bagian Ringkasan Materi.
 */

export interface PdfSourceEntry {
  /** Nama file persis di disk (termasuk suffix hash). */
  file: string;
  /** Label tampilan untuk tombol/tautan. */
  label: string;
}

/** packetId → PDF sumbernya (14 paket). */
export const PDF_BY_PACKET: Record<string, PdfSourceEntry> = {
  "lkpd-keuangan-1": {
    file: "LKPD_Bunga_Tunggal__Bunga_Majemuk__dan_Anuitas__1__486f8be8.pdf",
    label: "LKPD Bunga Tunggal, Majemuk & Anuitas",
  },
  "lkpd-keuangan-2": {
    file: "LKPD_Matematika_Keuangan_2__1__f3838c92.pdf",
    label: "LKPD Matematika Keuangan 2",
  },
  "lks-terpadu": {
    file: "Lembar_Kerja_Matematika_Keuangan___Kaidah_Pencacahan-1-9__2__995b3c4a.pdf",
    label: "Lembar Kerja Keuangan & Kaidah Pencacahan",
  },
  "latihan-keuangan-10": {
    file: "Latihan_Soal_Matematika_Keuangan_517fe30c.pdf",
    label: "Latihan Soal Matematika Keuangan",
  },
  "modul-kombinasi": {
    file: "Modul_Kombinasi_Final__1__f119b2bd.pdf",
    label: "Modul Kombinasi Final",
  },
  "latihan-kombinatorik-20": {
    file: "Soal_Latihan_Kombinatorik__2__45c9cc52.pdf",
    label: "Soal Latihan Kombinatorik",
  },
  "pg-permutasi-kombinasi-23": {
    file: "Soal_Latihan_Matematika_-_Kombinatorika_dan_Peluang__1__1cc74c52.pdf",
    label: "Latihan PG Kombinatorika & Peluang",
  },
  "latihan-pencacahan-25": {
    file: "Latihan_Soal_Kaidah_Pencacahan__1__0ff87f95.pdf",
    label: "Latihan Soal Kaidah Pencacahan",
  },
  "kuis-peluang-10": {
    file: "Kuis_Peluang___Pembahasan_89a4f891.pdf",
    label: "Kuis Peluang & Pembahasan",
  },
  "latihan-peluang-uraian-10": {
    file: "Latihan_Soal_Peluang__1__6bb9e97b.pdf",
    label: "Latihan Soal Peluang (Uraian)",
  },
  "drill-peluang-41": {
    file: "Drill_soal_peluang_13c237d2.pdf",
    label: "Drill Soal Peluang",
  },
  "latihan-peluang-xii-20": {
    file: "Latihan_Soal_Peluang_Matematika_SMA_Kelas_XII_7f02b865.pdf",
    label: "Latihan Peluang SMA Kelas XII",
  },
  "asas-gabungan-44": {
    file: "Soal_Latihan_Persiapan_ASAS_Matematika_XII__1__8b46bb15.pdf",
    label: "Persiapan ASAS Ganjil 2026",
  },
  "ppkn-refleksi": {
    file: "FINAL_MATERI_DAN_KISI_ASAS_SM_1_KELAS_XII__1__53fc4e01.pdf",
    label: "Final Materi & Kisi-Kisi ASAS (PPKn)",
  },
};

/** PDF yang bukan sumber paket — dipakai langsung di halaman materi. */
export const PDF_BY_MATERI: Record<string, PdfSourceEntry> = {
  "materi-anuitas": {
    file: "Materi_Anuitas__1__8ebe7dc2.pdf",
    label: "Modul Materi Anuitas",
  },
};

export function pdfHref(file: string): string {
  const base = (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? "/";
  return `${base}assets/aistudio/${file}`;
}

/** Semua entri untuk pengujian cakupan. */
export function allPdfEntries(): PdfSourceEntry[] {
  return [...Object.values(PDF_BY_PACKET), ...Object.values(PDF_BY_MATERI)];
}
