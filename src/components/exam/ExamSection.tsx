/**
 * Simulasi ASAS — orkestrasi tiga tampilan:
 * Setup (konfigurasi) → Runner (pengerjaan) → Result (hasil & analisis).
 *
 * State ujian dipersistensikan (localStorage) sehingga refresh di tengah
 * ujian tidak menghapus progres; sisa waktu dihitung dari timestamp absolut.
 */

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Flag,
  RotateCcw,
  Send,
  Timer,
  Trophy,
} from "lucide-react";
import { ALL_QUESTIONS } from "../../data/allQuestions";
import { QUESTION_PACKETS } from "../../data/packets";
import { MTK_KISI_ROWS } from "../../data/mtkKisi";
import {
  createExam,
  filterQuestions,
  gradeExam,
  isExpired,
  parseExamState,
  type ExamConfig,
  type ExamResult,
  type ExamSourceKind,
  type ExamState,
} from "../../lib/examEngine";
import {
  clearExam,
  loadExamRaw,
  parseExam,
  saveExamRaw,
} from "../../lib/progressStorage";
import { DIFFICULTY_META, cn } from "../../lib/design";
import type { DifficultyLevel } from "../../types/study";
import { ExamRunner } from "./ExamRunner";

const COUNT_OPTIONS = [10, 20, 30, 40, 0] as const; // 0 = semua
const DURATION_OPTIONS = [15, 30, 45, 60, 90] as const;
const DIFFICULTIES: DifficultyLevel[] = ["LOTS", "MOTS", "HOTS"];

function loadInitialExam(): ExamState | null {
  const parsed = parseExam(loadExamRaw(), parseExamState);
  if (!parsed) return null;
  if (parsed.questionIds.length === 0) {
    clearExam();
    return null;
  }
  if (parsed.status === "running") {
    if (isExpired(parsed, Date.now())) {
      const done: ExamState = {
        ...parsed,
        status: "expired",
        submittedAt: Date.now(),
      };
      saveExamRaw(done);
      return done;
    }
    return parsed;
  }
  return parsed;
}

export function ExamSection() {
  // Satu kali baca storage saat mount: konversi kedaluwarsa → expired tersimpan.
  const [initialExam] = useState<ExamState | null>(() => loadInitialExam());
  const [exam, setExam] = useState<ExamState | null>(initialExam);
  const [view, setView] = useState<"setup" | "running" | "result">(() =>
    initialExam
      ? initialExam.status === "running"
        ? "running"
        : "result"
      : "setup"
  );

  const updateExam = (next: ExamState) => {
    setExam(next);
    saveExamRaw(next);
  };

  const handleStart = (config: ExamConfig) => {
    const st = createExam(config, ALL_QUESTIONS);
    if (st.questionIds.length === 0) return;
    updateExam(st);
    setView("running");
  };

  const handleSubmit = (status: "submitted" | "expired") => {
    setExam((prev) => {
      if (!prev) return prev;
      const next: ExamState = { ...prev, status, submittedAt: Date.now() };
      saveExamRaw(next);
      return next;
    });
    setView("result");
  };

  const handleRetake = () => {
    clearExam();
    setExam(null);
    setView("setup");
  };

  if (view === "running" && exam && exam.status === "running") {
    return <ExamRunner exam={exam} onChange={updateExam} onSubmit={handleSubmit} />;
  }
  if (view === "result" && exam) {
    return <ExamResultView exam={exam} onRetake={handleRetake} />;
  }
  return <ExamSetup onStart={handleStart} />;
}

/* ============================== SETUP ============================== */

interface ExamSetupProps {
  onStart: (config: ExamConfig) => void;
}

function ExamSetup({ onStart }: ExamSetupProps) {
  const [sourceKind, setSourceKind] = useState<ExamSourceKind>("packet");
  const [packetIds, setPacketIds] = useState<Set<string>>(() => new Set());
  const [rowIds, setRowIds] = useState<Set<string>>(() => new Set());
  const [difficulties, setDifficulties] = useState<Set<DifficultyLevel>>(
    () => new Set()
  );
  const [count, setCount] = useState<number>(10);
  const [durationMin, setDurationMin] = useState<number>(30);
  const [includeMcq, setIncludeMcq] = useState(true);
  const [includeUraian, setIncludeUraian] = useState(true);

  const config: ExamConfig = useMemo(() => {
    const topicGroups =
      sourceKind === "topic"
        ? MTK_KISI_ROWS.filter((r) => rowIds.has(r.id)).map((r) => ({
            include: r.topicKeys,
            exclude: r.excludeKeys,
          }))
        : [];
    return {
      sourceKind,
      packetIds: sourceKind === "packet" ? [...packetIds] : [],
      topicGroups,
      difficulties: [...difficulties],
      count,
      durationMin,
      includeMcq,
      includeUraian,
    };
  }, [
    sourceKind,
    packetIds,
    rowIds,
    difficulties,
    count,
    durationMin,
    includeMcq,
    includeUraian,
  ]);

  const pool = useMemo(() => filterQuestions(ALL_QUESTIONS, config), [config]);
  const sourceCount = sourceKind === "packet" ? packetIds.size : rowIds.size;
  const noType = !includeMcq && !includeUraian;
  const canStart = sourceCount > 0 && !noType && pool.length > 0;

  // Functional update: aman terhadap beberapa klik dalam satu batch React.
  const toggle = <T,>(value: T, setter: (updater: (prev: Set<T>) => Set<T>) => void) => {
    setter((prev) => {
      const next = new Set(prev);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return next;
    });
  };

  return (
    <section className="space-y-6" aria-label="Konfigurasi Simulasi ASAS">
      <div className="card p-5">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-700">
          <Timer className="h-3.5 w-3.5" />
          Simulasi ASAS
        </span>
        <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          Ujian dengan Timer, Navigasi &amp; Analisis Hasil
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-500">
          Pilih sumber soal, jumlah, dan durasi. Pilihan ganda dinilai otomatis;
          soal uraian tampil sebagai <strong>belum dinilai</strong> — kamu
          membandingkannya dengan kunci setelah ujian selesai. Pembahasan terbuka
          hanya setelah pengumpulan.
        </p>
      </div>

      {/* Sumber soal */}
      <div className="card p-5">
        <div className="seg self-start" role="group" aria-label="Sumber soal">
          <button
            type="button"
            onClick={() => setSourceKind("packet")}
            className={cn("seg-btn", sourceKind === "packet" && "seg-active")}
          >
            Per Paket Dokumen
          </button>
          <button
            type="button"
            onClick={() => setSourceKind("topic")}
            className={cn("seg-btn", sourceKind === "topic" && "seg-active")}
          >
            Per Sub Topik Kisi-Kisi MTK
          </button>
        </div>

        {sourceKind === "packet" ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {QUESTION_PACKETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => toggle(p.id, setPacketIds)}
                aria-pressed={packetIds.has(p.id)}
                className={cn("chip", packetIds.has(p.id) && "chip-active")}
              >
                {p.shortTitle}
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {(["Mtk Keuangan", "Kaidah Pencacahan", "Peluang"] as const).map(
              (group) => (
                <div key={group}>
                  <p className="text-xs font-bold uppercase tracking-wide text-navy-500">
                    {group}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {MTK_KISI_ROWS.filter((r) => r.materi === group).map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => toggle(r.id, setRowIds)}
                        aria-pressed={rowIds.has(r.id)}
                        className={cn("chip", rowIds.has(r.id) && "chip-active")}
                      >
                        {r.sub}
                      </button>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>

      {/* Parameter ujian */}
      <div className="card grid gap-5 p-5 md:grid-cols-2">
        <div>
          <p className="label">Tingkat kesulitan (kosong = semua)</p>
          <div className="seg" role="group" aria-label="Filter tingkat kesulitan">
            <button
              type="button"
              onClick={() => setDifficulties(new Set())}
              className={cn("seg-btn", difficulties.size === 0 && "seg-active")}
            >
              Semua
            </button>
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => toggle(d, setDifficulties)}
                className={cn("seg-btn", difficulties.has(d) && "seg-active")}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="exam-count" className="label">
              Jumlah soal
            </label>
            <select
              id="exam-count"
              className="field"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
            >
              {COUNT_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c === 0 ? "Semua isi pool" : `${c} soal`}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="exam-duration" className="label">
              Durasi (menit)
            </label>
            <select
              id="exam-duration"
              className="field"
              value={durationMin}
              onChange={(e) => setDurationMin(Number(e.target.value))}
            >
              {DURATION_OPTIONS.map((d) => (
                <option key={d} value={d}>
                  {d} menit
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="md:col-span-2">
          <p className="label">Jenis soal</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setIncludeMcq((v) => !v)}
              aria-pressed={includeMcq}
              className={cn("chip", includeMcq && "chip-active")}
            >
              Pilihan Ganda ({ALL_QUESTIONS.filter((q) => q.options?.length).length})
            </button>
            <button
              type="button"
              onClick={() => setIncludeUraian((v) => !v)}
              aria-pressed={includeUraian}
              className={cn("chip", includeUraian && "chip-active")}
            >
              Uraian ({ALL_QUESTIONS.filter((q) => !q.options?.length).length} —
              belum dinilai otomatis)
            </button>
          </div>
        </div>
      </div>

      {/* Ringkasan & mulai */}
      <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-navy-900">
            Pool saat ini:{" "}
            <span className="font-mono text-lg tabular-nums text-accent-700">
              {pool.length}
            </span>{" "}
            soal
            {count > 0 && pool.length > 0 && (
              <span className="text-navy-500">
                {" "}
                → ujian memakai{" "}
                {Math.min(count, pool.length)} soal
              </span>
            )}
          </p>
          <p className="mt-1 text-xs text-navy-500">
            {sourceCount === 0
              ? "Pilih minimal satu sumber soal."
              : noType
                ? "Pilih minimal satu jenis soal."
                : pool.length === 0
                  ? "Kombinasi filter ini tidak menemukan soal — longgarkan filter."
                  : `Durasi ${durationMin} menit · ${
                      includeMcq && includeUraian
                        ? "PG dinilai + uraian belum dinilai"
                        : includeMcq
                          ? "hanya pilihan ganda"
                          : "hanya uraian (belum dinilai)"
                    }`}
          </p>
        </div>
        <button
          type="button"
          disabled={!canStart}
          onClick={() => onStart(config)}
          className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Send className="h-4 w-4" />
          Mulai Ujian
        </button>
      </div>
    </section>
  );
}

/* ============================== RESULT ============================== */

interface ExamResultViewProps {
  exam: ExamState;
  onRetake: () => void;
}

function ExamResultView({ exam, onRetake }: ExamResultViewProps) {
  const result: ExamResult = useMemo(
    () => gradeExam(exam, ALL_QUESTIONS),
    [exam]
  );
  const byId = useMemo(
    () => new Map(ALL_QUESTIONS.map((q) => [q.id, q])),
    []
  );
  const expired = result.status === "expired";
  const pct =
    result.score.totalMcq > 0
      ? Math.round((result.score.correct / result.score.totalMcq) * 100)
      : null;

  return (
    <section className="space-y-6" aria-label="Hasil Simulasi ASAS">
      {/* Hero skor */}
      <div className="card overflow-hidden p-0">
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-4 px-5 py-4",
            expired ? "bg-rose-50" : "bg-emerald-50"
          )}
        >
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "grid h-11 w-11 place-items-center rounded-xl text-white",
                expired ? "bg-rose-600" : "bg-emerald-600"
              )}
            >
              {expired ? <AlertTriangle className="h-5 w-5" /> : <Trophy className="h-5 w-5" />}
            </span>
            <div>
              <p
                className={cn(
                  "text-sm font-bold",
                  expired ? "text-rose-800" : "text-emerald-800"
                )}
              >
                {expired ? "Waktu habis — ujian terkumpul otomatis" : "Ujian berhasil dikumpulkan"}
              </p>
              <p className="text-xs text-navy-500">
                {new Date(result.finishedAt).toLocaleString("id-ID")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="font-mono text-3xl font-bold tabular-nums text-navy-900">
                {result.score.correct}
                <span className="text-lg text-navy-400">/{result.score.totalMcq}</span>
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-navy-500">
                Benar PG {pct !== null ? `· ${pct}%` : ""}
              </p>
            </div>
            <button type="button" onClick={onRetake} className="btn btn-soft">
              <RotateCcw className="h-4 w-4" />
              Ulangi Simulasi
            </button>
          </div>
        </div>

        <div className="grid gap-3 p-5 sm:grid-cols-3">
          <div className="rounded-xl bg-emerald-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              PG Benar
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-800">
              {result.score.correct}
            </p>
          </div>
          <div className="rounded-xl bg-rose-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-rose-700">
              PG Salah
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-rose-800">
              {result.score.wrongMcq}
            </p>
          </div>
          <div className="rounded-xl bg-navy-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-600">
              PG Kosong
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-navy-800">
              {result.score.unansweredMcq}
            </p>
          </div>
        </div>
      </div>

      {/* Status uraian — tidak pernah dipaksa jadi skor */}
      {result.uraian.total > 0 && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-500 text-white">
            <Flag className="h-4 w-4" />
          </span>
          <div className="text-sm">
            <p className="font-semibold text-amber-900">
              {result.uraian.total} soal uraian — BELUM DINILAI
            </p>
            <p className="text-amber-800">
              {result.uraian.answered} terjawab ({result.uraian.ungraded} belum
              dinilai). Uraian tidak dihitung otomatis; bandingkan jawabanmu dengan
              kunci pada bagian tinjauan di bawah.
            </p>
          </div>
        </div>
      )}

      {/* Analisis per topik */}
      <div className="card overflow-hidden p-0">
        <div className="border-b border-navy-100 bg-navy-50/70 px-5 py-3">
          <h3 className="text-sm font-bold text-navy-900">
            Analisis per Topik Soal
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-navy-100 text-xs text-navy-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Topik</th>
                <th className="px-5 py-3 font-semibold">PG Benar</th>
                <th className="px-5 py-3 font-semibold">PG Terjawab</th>
                <th className="px-5 py-3 font-semibold">PG Total</th>
                <th className="px-5 py-3 font-semibold">Uraian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {result.byTopic.map((t) => (
                <tr key={t.topic}>
                  <td className="px-5 py-3 font-medium text-navy-900">{t.topic}</td>
                  <td className="px-5 py-3 tabular-nums">
                    <span
                      className={cn(
                        "font-semibold",
                        t.mcqCorrect === t.mcqTotal && t.mcqTotal > 0
                          ? "text-emerald-700"
                          : t.mcqCorrect > 0
                            ? "text-navy-800"
                            : "text-rose-600"
                      )}
                    >
                      {t.mcqCorrect}
                    </span>
                  </td>
                  <td className="px-5 py-3 tabular-nums text-navy-600">
                    {t.mcqAnswered}
                  </td>
                  <td className="px-5 py-3 tabular-nums text-navy-600">{t.mcqTotal}</td>
                  <td className="px-5 py-3 text-xs text-navy-500">
                    {t.uraianTotal > 0
                      ? `${t.uraianAnswered} terjawab · ${t.uraianTotal} belum dinilai`
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tinjauan semua soal + pembahasan (baru setelah selesai) */}
      <div className="space-y-3">
        <h3 className="flex items-center gap-2 text-lg font-bold text-navy-900">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          Tinjauan Soal &amp; Pembahasan
        </h3>
        {exam.questionIds.map((qid, idx) => {
          const q = byId.get(qid);
          if (!q) return null;
          const ans = exam.answers[qid];
          const isMcq = Boolean(q.options?.length);
          const chosen = ans?.option;
          const isRight = isMcq && chosen && chosen === q.correctOption;
          const text = ans?.text?.trim();

          return (
            <article key={qid} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-bold text-navy-900">
                    Soal {idx + 1}
                  </span>
                  <span className="badge bg-navy-50 text-navy-600 ring-navy-100">
                    {q.topic}
                  </span>
                  <span className={cn("badge", DIFFICULTY_META[q.difficulty].badge)}>
                    {q.difficulty}
                  </span>
                  {exam.marked.includes(qid) && (
                    <span className="badge bg-amber-50 text-amber-700 ring-amber-200">
                      Ditandai
                    </span>
                  )}
                </div>
                {isMcq ? (
                  chosen ? (
                    <span
                      className={cn(
                        "badge",
                        isRight
                          ? "bg-emerald-100 text-emerald-800 ring-emerald-200"
                          : "bg-rose-100 text-rose-700 ring-rose-200"
                      )}
                    >
                      {isRight ? "Benar" : "Salah"} — jawabanmu {chosen}
                    </span>
                  ) : (
                    <span className="badge bg-navy-100 text-navy-600 ring-navy-200">
                      Tidak dijawab
                    </span>
                  )
                ) : (
                  <span className="badge bg-amber-100 text-amber-800 ring-amber-200">
                    Belum Dinilai
                  </span>
                )}
              </div>

              <h4 className="mt-2.5 text-base font-bold text-navy-900">{q.title}</h4>
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-navy-700">
                {q.prompt}
              </p>

              {!isMcq && (
                <div className="mt-3 rounded-xl border border-navy-100 bg-navy-50/60 p-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-navy-500">
                    Jawabanmu
                  </p>
                  <p className="mt-1 whitespace-pre-line text-sm text-navy-800">
                    {text || <em className="text-navy-400">(tidak dijawab)</em>}
                  </p>
                </div>
              )}

              {isMcq && q.options && (
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  {q.options.map((o) => (
                    <span
                      key={o.label}
                      className={cn(
                        "rounded-lg border px-2.5 py-1.5 font-medium",
                        o.label === q.correctOption
                          ? "border-emerald-400 bg-emerald-50 text-emerald-800"
                          : o.label === chosen
                            ? "border-rose-400 bg-rose-50 text-rose-700"
                            : "border-navy-200 bg-white text-navy-600"
                      )}
                    >
                      {o.label}. {o.text}
                      {o.label === q.correctOption && " ✓"}
                    </span>
                  ))}
                </div>
              )}

              {/* Pembahasan terbuka setelah ujian selesai */}
              <div className="mt-4 space-y-3 rounded-2xl border border-navy-100 bg-paper-50 p-4">
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wide text-navy-500">
                    Cara &amp; Langkah Penyelesaian
                  </h5>
                  <ol className="mt-1.5 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-navy-800">
                    {q.steps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                </div>
                {q.subAnswers?.map((sub, i) => (
                  <div key={i} className="rounded-xl border border-navy-100 bg-white p-3">
                    <p className="text-xs font-semibold text-navy-600">{sub.part}</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-emerald-700">
                      {sub.finalAnswer}
                    </p>
                  </div>
                ))}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5">
                  <span className="text-xs font-semibold text-emerald-900">
                    {isMcq
                      ? "Kunci Jawaban"
                      : "Kunci Jawaban (perbandingan manual)"}
                  </span>
                  <span className="font-mono text-sm font-bold text-emerald-900">
                    {q.finalAnswer}
                  </span>
                </div>
                {q.note && (
                  <p className="text-xs leading-relaxed text-navy-500">
                    Catatan: {q.note}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex justify-center pb-4">
        <button type="button" onClick={onRetake} className="btn btn-primary px-6">
          <RotateCcw className="h-4 w-4" />
          Ulangi Simulasi
        </button>
      </div>
    </section>
  );
}
