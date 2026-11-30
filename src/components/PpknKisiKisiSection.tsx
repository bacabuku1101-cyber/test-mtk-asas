import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { PPKN_KISI_KISI, PPKN_REFLEKSI_QUESTIONS } from '../data/ppknData';

export function PpknKisiKisiSection() {
  const [sourceFilter, setSourceFilter] = useState<'ALL' | 'Sumber 1 (Base Soal)' | 'Sumber 2 (Analisis HOTS)'>('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | 'Mudah' | 'Sedang' | 'Sulit'>('ALL');
  const [query, setQuery] = useState('');
  const [openRows, setOpenRows] = useState<Record<string, boolean>>({});
  const [expandAll, setExpandAll] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PPKN_KISI_KISI.filter((item) => {
      if (sourceFilter !== 'ALL' && item.source !== sourceFilter) return false;
      if (difficultyFilter !== 'ALL' && item.kesulitan !== difficultyFilter) return false;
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
      {/* Header & Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Kisi-Kisi PPKn Kelas XII (35 Indikator + Kunci Konsep)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              15 indikator Sumber 1 (Base Soal C1–C4) dan 20 indikator Sumber 2 (Analisis HOTS C2–C5), lengkap dengan cara menjawab dan contoh jawaban.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setExpandAll((v) => !v);
              setOpenRows({});
            }}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {expandAll ? 'Tutup Semua Kunci' : 'Buka Semua Kunci'}
          </button>
        </div>

        <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <label htmlFor="ppkn-search" className="mb-1 block text-xs font-medium text-slate-600">
              Cari Indikator atau Pasal UUD
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="ppkn-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari mis. Perppu, BPK, Pasal 28I, Bipatride..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="ppkn-source" className="mb-1 block text-xs font-medium text-slate-600">
              Sumber Kisi-Kisi
            </label>
            <select
              id="ppkn-source"
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value as typeof sourceFilter)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            >
              <option value="ALL">Semua Sumber (35 Indikator)</option>
              <option value="Sumber 1 (Base Soal)">Sumber 1: Base Soal (15 Indikator)</option>
              <option value="Sumber 2 (Analisis HOTS)">Sumber 2: Analisis HOTS (20 Indikator)</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="ppkn-diff" className="mb-1 block text-xs font-medium text-slate-600">
              Tingkat Kesulitan
            </label>
            <select
              id="ppkn-diff"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as typeof difficultyFilter)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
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
            <article
              key={rowKey}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-sky-900 tabular-nums">
                    {item.source} · No. {item.no}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Level {item.levelKognitif}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-slate-700">{item.kesulitan}</span>
                </div>
                <span>{item.materiPokok}</span>
              </div>

              <p className="mt-2 text-[15px] font-semibold leading-snug text-slate-900">
                {item.indikator}
              </p>

              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => toggleRow(rowKey)}
                  aria-expanded={isOpen}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200 whitespace-nowrap shrink-0"
                >
                  {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  {isOpen ? 'Tutup Cara & Jawaban' : 'Lihat Konsep Kunci & Jawaban'}
                </button>
              </div>

              {isOpen && (
                <div className="mt-3 space-y-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm">
                  <p className="font-semibold text-sky-950">
                    Konsep Kunci: {item.konsepKunci}
                  </p>
                  <ul className="list-disc space-y-1 pl-5 text-slate-700">
                    {item.caraMenjawab.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                  <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900">
                    Contoh Jawaban Tepat: {item.contohJawaban}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Lembar Refleksi HOTS (3 Kasus) */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="text-lg font-bold text-slate-900">
            Pembahasan Lengkap Lembar Refleksi HOTS PPKn (3 Studi Kasus)
          </h3>
          <p className="mt-0.5 text-sm text-slate-600">
            Jawaban lengkap untuk ketiga pertanyaan analitis di bagian akhir modul PPKn.
          </p>
        </div>

        <div className="space-y-4">
          {PPKN_REFLEKSI_QUESTIONS.map((q) => (
            <div key={q.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
              <p className="text-xs font-semibold text-sky-900">
                Kasus {q.number} · {q.topic}
              </p>
              <h4 className="text-base font-bold text-slate-900">{q.title}</h4>
              <p className="text-sm leading-relaxed text-slate-700">{q.prompt}</p>
              <div className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-2">
                <p className="text-xs font-semibold text-slate-500">Langkah Analisis Konstitusional</p>
                <ol className="list-decimal space-y-1.5 pl-5 text-sm text-slate-800">
                  {q.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>
                <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900">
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
