/**
 * Halaman Kisi-Kisi Matematika ASAS.
 *
 * Baris sub: foto kisi-kisi resmi + label sub per soal dokumen Persiapan
 * ASAS (lihat mtkKisi.ts). Statistik "n soal" memakai pencocokan presisi
 * (label eksak + bukti isi + override per soal) atas data249 soal — tidak
 * ada indikator/materi baru yang dikarang.
 */

import { useMemo, useState } from "react";
import { FileText, ListChecks, Search, Target } from "lucide-react";
import {
  MTK_KISI_ROWS,
  MTK_KISI_SOURCE_NOTE,
  MTK_MATERI_GROUPS,
  matchesKisiRow,
  rowsForQuestion,
  type MtkKisiRow,
} from "../data/mtkKisi";
import { ALL_QUESTIONS } from "../data/allQuestions";
import { PDF_BY_PACKET, pdfHref } from "../data/pdfSources";
import { QUESTION_PACKETS } from "../data/packets";
import { cn } from "../lib/design";

interface MtkKisiKisiSectionProps {
  /** Buka bank soal pada sub ini persis (id baris kisi — bukan pencarian teks). */
  onLatihSub: (rowId: string) => void;
}

interface RowStats {
  total: number;
  lots: number;
  mots: number;
  hots: number;
  konsep: number;
}

function hitsOf(row: MtkKisiRow) {
  return ALL_QUESTIONS.filter((q) => matchesKisiRow(row, q));
}

function computeStats(row: MtkKisiRow): RowStats {
  const hits = hitsOf(row);
  return {
    total: hits.length,
    lots: hits.filter((q) => q.difficulty === "LOTS").length,
    mots: hits.filter((q) => q.difficulty === "MOTS").length,
    hots: hits.filter((q) => q.difficulty === "HOTS").length,
    konsep: hits.filter((q) => q.difficulty === "Konsep").length,
  };
}

const persiapanPdf = PDF_BY_PACKET["asas-gabungan-44"];

export function MtkKisiKisiSection({ onLatihSub }: MtkKisiKisiSectionProps) {
  const [query, setQuery] = useState("");

  const statsById = useMemo(() => {
    const m = new Map<string, RowStats>();
    for (const row of MTK_KISI_ROWS) m.set(row.id, computeStats(row));
    return m;
  }, []);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MTK_KISI_ROWS;
    return MTK_KISI_ROWS.filter(
      (r) => r.sub.toLowerCase().includes(q) || r.materi.toLowerCase().includes(q)
    );
  }, [query]);

  // Soal non-PPKn yang tidak cocok baris mana pun (varian tak punya baris kisi).
  const uncovered = useMemo(() => {
    const mtk = ALL_QUESTIONS.filter((q) => q.category !== "ppkn");
    return mtk.filter((q) => !MTK_KISI_ROWS.some((r) => matchesKisiRow(r, q)));
  }, []);

  // Deteksi soal yang masuk ke >1 sub (hanya yang terdokumentasi).
  const crossMapped = useMemo(
    () =>
      ALL_QUESTIONS.filter(
        (q) => q.category !== "ppkn" && rowsForQuestion(q).length > 1
      ),
    []
  );

  const totalMtk = ALL_QUESTIONS.filter((q) => q.category !== "ppkn").length;

  return (
    <section className="space-y-6" aria-label="Kisi-Kisi Matematika ASAS">
      {/* Header */}
      <div className="card p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-700">
              <ListChecks className="h-3.5 w-3.5" />
              Kisi-Kisi MTK
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
              Cakupan Matematika Keuangan, Kaidah Pencacahan &amp; Peluang
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-500">
              {MTK_KISI_SOURCE_NOTE} Setiap sub dipetakan ke soal yang benar-benar
              ada di bank soal — jumlahnya dihitung langsung dari data.
            </p>
          </div>
          {persiapanPdf && (
            <a
              href={pdfHref(persiapanPdf.file)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-soft shrink-0"
            >
              <FileText className="h-4 w-4" />
              Buka Dokumen {persiapanPdf.label}
            </a>
          )}
        </div>

        <div className="mt-5 grid gap-4 border-t border-navy-100 pt-4 sm:grid-cols-3">
          <div className="rounded-xl bg-navy-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-500">
              Sub topik pada kisi
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy-900">
              {MTK_KISI_ROWS.length}
            </p>
          </div>
          <div className="rounded-xl bg-navy-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-500">
              Soal MTK di bank
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy-900">
              {totalMtk}
            </p>
          </div>
          <div className="rounded-xl bg-navy-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-500">
              Sub tercakup (punya soal)
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-700">
              {MTK_KISI_ROWS.filter((r) => (statsById.get(r.id)?.total ?? 0) > 0).length}
              <span className="text-base text-navy-400">/{MTK_KISI_ROWS.length}</span>
            </p>
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="mtk-kisi-search" className="label">
            Cari sub topik
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-300" />
            <input
              id="mtk-kisi-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari mis. anuitas, siklis, frekuensi harapan..."
              className="field pl-9"
            />
          </div>
        </div>
      </div>

      {/* Daftar sub per kelompok materi */}
      {MTK_MATERI_GROUPS.map((group) => {
        const rows = filteredRows.filter((r) => r.materi === group);
        if (rows.length === 0) return null;
        // Total grup = jumlah ID SOAL UNIK (bukan jumlah angka baris).
        const groupIds = new Set<string>();
        for (const r of rows) for (const q of hitsOf(r)) groupIds.add(q.id);
        const groupTotal = groupIds.size;
        return (
          <div key={group} className="space-y-3">
            <div className="flex items-center gap-3">
              <h3 className="text-base font-bold text-navy-900">{group}</h3>
              <span className="rounded-full bg-navy-100 px-2.5 py-0.5 text-[11px] font-semibold text-navy-600">
                {rows.length} sub · {groupTotal} soal cocok
              </span>
            </div>

            {rows.map((row) => {
              const st = statsById.get(row.id)!;
              return (
                <article key={row.id} className="card relative overflow-hidden p-4 sm:p-5">
                  <span
                    className={cn(
                      "absolute inset-y-0 left-0 w-1.5",
                      group === "Mtk Keuangan"
                        ? "bg-accent"
                        : group === "Kaidah Pencacahan"
                          ? "bg-indigo-500"
                          : "bg-emerald-500"
                    )}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-3 pl-1.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <Target className="h-4 w-4 shrink-0 text-accent-600" />
                        <h4 className="text-base font-bold text-navy-900">{row.sub}</h4>
                        <span
                          className={cn(
                            "badge",
                            st.total > 0
                              ? "bg-emerald-100 text-emerald-800 ring-emerald-200"
                              : "bg-rose-100 text-rose-700 ring-rose-200"
                          )}
                        >
                          {st.total} soal
                        </span>
                        {row.provisional && (
                          <span className="badge bg-amber-100 text-amber-800 ring-amber-200">
                            transkripsi sementara (foto terpotong)
                          </span>
                        )}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold tabular-nums">
                        <span className="rounded-md bg-sky-50 px-2 py-0.5 text-sky-700">
                          LOTS {st.lots}
                        </span>
                        <span className="rounded-md bg-blue-50 px-2 py-0.5 text-blue-700">
                          MOTS {st.mots}
                        </span>
                        <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-indigo-700">
                          HOTS {st.hots}
                        </span>
                        {st.konsep > 0 && (
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-emerald-700">
                            Konsep {st.konsep}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onLatihSub(row.id)}
                      disabled={st.total === 0}
                      className="btn btn-soft shrink-0 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Latih sub ini
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        );
      })}

      {filteredRows.length === 0 && (
        <div className="card p-8 text-center">
          <p className="font-semibold text-navy-900">Sub topik tidak ditemukan.</p>
          <button type="button" onClick={() => setQuery("")} className="btn btn-soft mt-3">
            Tampilkan Semua Sub
          </button>
        </div>
      )}

      {/* Catatan cakupan jujur */}
      <div className="rounded-2xl border border-navy-100 bg-navy-50/60 p-4 text-sm text-navy-600">
        <p className="font-semibold text-navy-800">Catatan cakupan</p>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          <li>
            {uncovered.length} soal MTK tidak memiliki baris kisi yang cocok
            secara pasti (mis. binomial, peluang total, best-of-three, partisi,
            Teorema Bayes) — tidak dipaksakan ke sub mana pun; tetap tercakup
            lewat {QUESTION_PACKETS.length} paket soal dan Simulasi (sumber
            Paket). 3 soal PPKn di luar kisi MTK.
          </li>
          <li>
            {crossMapped.length} soal terpetak ke lebih dari satu sub — hanya
            bila menguji beberapa indikator sekaligus dan alasannya
            terdokumentasi di <code>mtkKisi.ts</code>; total per kelompok materi
            dihitung dari ID soal unik (tanpa duplikasi).
          </li>
          <li>
            Baris terakhir kisi berasal dari foto yang terpotong → ditandai
            transkripsi sementara, bukan verbatim.
          </li>
        </ul>
      </div>
    </section>
  );
}
