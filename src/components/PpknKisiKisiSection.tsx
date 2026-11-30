import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, FileCheck2, Search, Sparkles } from "lucide-react";
import { PPKN_KISI_KISI, PPKN_REFLEKSI_QUESTIONS } from "../data/ppknData";
import { cn } from "../lib/design";

export function PpknKisiKisiSection() {
  const [sourceFilter, setSourceFilter] = useState<"ALL" | "Sumber 1 (Base Soal)" | "Sumber 2 (Analisis HOTS)">("ALL");
  const [difficultyFilter, setDifficultyFilter] = useState<"ALL" | "Mudah" | "Sedang" | "Sulit">("ALL");
  const [query, setQuery] = useState("");
  const [openRows, setOpenRows] = useState<Record<string, boolean>>({});
  const [expandAll, setExpandAll] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PPKN_KISI_KISI.filter((item) => {
      if (sourceFilter !== "ALL" && item.source !== sourceFilter) return false;
      if (difficultyFilter !== "ALL" && item.kesulitan !== difficultyFilter) return false;
      if (q) {
        const hay = `${item.materiPokok} ${item.indikator} ${item.konsepKunci} ${item.contohJawaban}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [sourceFilter, difficultyFilter, query]);

  const toggleRow = (key: string) => {
    setOpenRows((prev) => ({
      ...prev,
      [key]: prev[key] !== undefined ? !prev[key] : !expandAll,
    }));
  };

  return (
    <section className="space-y-6" aria-label="Kisi-Kisi PPKn dan Jawaban HOTS">
      {/* Section header + filters */}
      <div className="card p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-700">
              <FileCheck2 className="h-3.5 w-3.5" />
              Kisi-Kisi PPKn
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
              Indikator &amp; Kunci Konsep PPKn Kelas XII
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-500">
              15 indikator Sumber 1 (Base Soal C1–C4) dan 20 indikator Sumber 2 (Analisis HOTS
              C2–C5), lengkap dengan cara menjawab dan contoh jawaban.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setExpandAll((v) => !v);
              setOpenRows({});
            }}
            className="btn btn-soft shrink-0"
          >
            {expandAll ? "Tutup Semua Kunci" : "Buka Semua Kunci"}
          </button>
        </div>

        <div className="mt-5 grid gap-4 border-t border-navy-100 pt-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <label htmlFor="ppkn-search" className="label">
              Cari Indikator atau Pasal UUD
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-300" />
              <input
                id="ppkn-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari mis. Perppu, BPK, Pasal 28I, Bipatride..."
                className="field pl-9"
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="ppkn-source" className="label">
              Sumber Kisi-Kisi
            </label>
            <select
              id="ppkn-source"
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value as typeof sourceFilter)}
              className="field"
            >
              <option value="ALL">Semua Sumber (35 Indikator)</option>
              <option value="Sumber 1 (Base Soal)">Sumber 1: Base Soal (15 Indikator)</option>
              <option value="Sumber 2 (Analisis HOTS)">Sumber 2: Analisis HOTS (20 Indikator)</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="ppkn-diff" className="label">
              Tingkat Kesulitan
            </label>
            <select
              id="ppkn-diff"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as typeof difficultyFilter)}
              className="field"
            >
              <option value="ALL">Semua Tingkat</option>
              <option value="Mudah">Mudah</option>
              <option value="Sedang">Sedang</option>
              <option value="Sulit">Sulit</option>
            </select>
          </div>
        </div>
      </div>

      {/* Kisi-kisi List */}
      <div className="space-y-3">
        {filtered.map((item) => {
          const rowKey = `${item.source}-${item.no}`;
          const isOpen = openRows[rowKey] !== undefined ? openRows[rowKey] : expandAll;

          return (
            <article key={rowKey} className="card relative overflow-hidden p-4 sm:p-5">
              <span
                className={cn(
                  "absolute inset-y-0 left-0 w-1.5",
                  item.source === "Sumber 1 (Base Soal)" ? "bg-amber-500" : "bg-accent"
                )}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 pl-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-amber-700 tabular-nums">
                    {item.source} · No. {item.no}
                  </span>
                  <span aria-hidden="true" className="text-navy-300">•</span>
                  <span className="rounded-full bg-navy-50 px-2 py-0.5 font-medium text-navy-600">
                    Level {item.levelKognitif}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 font-medium ring-1 ring-inset",
                      item.kesulitan === "Mudah"
                        ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                        : item.kesulitan === "Sedang"
                        ? "bg-amber-50 text-amber-700 ring-amber-200"
                        : "bg-rose-50 text-rose-700 ring-rose-200"
                    )}
                  >
                    {item.kesulitan}
                  </span>
                </div>
                <span className="pl-1.5 text-[11px] font-medium text-navy-400">
                  {item.materiPokok}
                </span>
              </div>

              <p className="mt-2 pl-1.5 text-[15px] font-semibold leading-snug text-navy-900">
                {item.indikator}
              </p>

              <div className="mt-3 pl-1.5">
                <button
                  type="button"
                  onClick={() => toggleRow(rowKey)}
                  aria-expanded={isOpen}
                  className="btn btn-soft"
                >
                  {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  {isOpen ? "Tutup Cara & Jawaban" : "Lihat Konsep Kunci & Jawaban"}
                </button>
              </div>

              {isOpen && (
                <div className="mt-3 space-y-2.5 rounded-2xl border border-navy-100 bg-paper-50 p-4 pl-5">
                  <p className="font-semibold text-navy-900">
                    Konsep Kunci: <span className="text-accent-700">{item.konsepKunci}</span>
                  </p>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-navy-700">
                    {item.caraMenjawab.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900">
                    Contoh Jawaban Tepat: {item.contohJawaban}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Lembar Refleksi HOTS */}
      <div className="card space-y-4 p-6">
        <div className="border-b border-navy-100 pb-3">
          <h3 className="flex items-center gap-2 text-lg font-bold text-navy-900">
            <Sparkles className="h-5 w-5 text-accent-600" />
            Pembahasan Lengkap Lembar Refleksi HOTS PPKn (3 Studi Kasus)
          </h3>
          <p className="mt-1 text-sm text-navy-500">
            Jawaban lengkap untuk ketiga pertanyaan analitis di bagian akhir modul PPKn.
          </p>
        </div>

        <div className="space-y-4">
          {PPKN_REFLEKSI_QUESTIONS.map((q) => (
            <div key={q.id} className="rounded-2xl border border-navy-100 bg-paper-50 p-4 space-y-2.5">
              <p className="text-xs font-semibold text-amber-700">
                Kasus {q.number} · {q.topic}
              </p>
              <h4 className="text-base font-bold text-navy-900">{q.title}</h4>
              <p className="text-sm leading-relaxed text-navy-700">{q.prompt}</p>
              <div className="space-y-2 rounded-xl border border-navy-100 bg-white p-3.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-navy-500">
                  Langkah Analisis Konstitusional
                </p>
                <ol className="list-decimal space-y-1.5 pl-5 text-sm text-navy-800">
                  {q.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>
                <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900">
                  Kesimpulan Jawaban: {q.finalAnswer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
