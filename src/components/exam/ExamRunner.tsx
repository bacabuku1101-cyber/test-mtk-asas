/**
 * Layar pengerjaan ujian: timer hitung mundur, navigasi nomor soal,
 * penanda "tandai untuk ditinjau", pemilihan jawaban MCQ tanpa umpan balik,
 * input uraian, dan konfirmasi sebelum mengumpulkan.
 *
 * Kunci jawaban & pembahasan TIDAK dirender di layar ini.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Flag,
  LayoutGrid,
  Send,
  X,
} from "lucide-react";
import type { QuestionItem } from "../../types/study";
import { ALL_QUESTIONS } from "../../data/allQuestions";
import {
  isExpired,
  remainingMs,
  tally,
  type ExamState,
  type ExamStatus,
} from "../../lib/examEngine";
import { DIFFICULTY_META, cn } from "../../lib/design";
import { RouteDiagramSvg } from "../RouteDiagramSvg";

interface ExamRunnerProps {
  exam: ExamState;
  onChange: (next: ExamState) => void;
  onSubmit: (status: Extract<ExamStatus, "submitted" | "expired">) => void;
}

function formatClock(ms: number): string {
  const totalSec = Math.ceil(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function ExamRunner({ exam, onChange, onSubmit }: ExamRunnerProps) {
  const [now, setNow] = useState(() => Date.now());
  const [showNav, setShowNav] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const submittedRef = useRef(false);

  const byId = useMemo(
    () => new Map(ALL_QUESTIONS.map((q) => [q.id, q])),
    []
  );
  const questions = useMemo(
    () =>
      exam.questionIds
        .map((id) => byId.get(id))
        .filter((q): q is QuestionItem => Boolean(q)),
    [exam.questionIds, byId]
  );

  const totalMs = exam.deadline - exam.startedAt;
  const remaining = remainingMs(exam, now);
  const warn =
    remaining <= Math.min(60_000, Math.max(10_000, Math.floor(totalMs * 0.1)));
  const counts = tally(exam, questions);
  const currentQ = questions[exam.current];
  const isMarked = currentQ ? exam.marked.includes(currentQ.id) : false;

  // Tick 1 detik + auto-submit saat waktu habis.
  useEffect(() => {
    const t = setInterval(() => {
      const n = Date.now();
      setNow(n);
      if (!submittedRef.current && isExpired(exam, n)) {
        submittedRef.current = true;
        onSubmit("expired");
      }
    }, 1000);
    return () => clearInterval(t);
  }, [exam, onSubmit]);

  const setAnswer = (qid: string, patch: { option?: string; text?: string }) => {
    onChange({
      ...exam,
      answers: {
        ...exam.answers,
        [qid]: { ...exam.answers[qid], ...patch },
      },
    });
  };

  const goto = (idx: number) => {
    if (idx < 0 || idx >= exam.questionIds.length) return;
    onChange({ ...exam, current: idx });
    setShowNav(false);
  };

  const toggleMark = () => {
    if (!currentQ) return;
    const has = exam.marked.includes(currentQ.id);
    onChange({
      ...exam,
      marked: has
        ? exam.marked.filter((id) => id !== currentQ.id)
        : [...exam.marked, currentQ.id],
    });
  };

  const confirmSubmit = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setConfirmOpen(false);
    onSubmit("submitted");
  };

  if (!currentQ) {
    return (
      <section className="card p-8 text-center" aria-label="Simulasi ASAS">
        <p className="font-semibold text-navy-900">Tidak ada soal dalam ujian ini.</p>
        <button type="button" className="btn btn-primary mt-4" onClick={() => onSubmit("submitted")}>
          Kumpulkan
        </button>
      </section>
    );
  }

  const answer = exam.answers[currentQ.id] ?? {};
  const isMcq = Boolean(currentQ.options?.length);

  return (
    <section className="space-y-4" aria-label="Pengerjaan Simulasi ASAS">
      {/* Bar atas: timer + progres + aksi */}
      <div className="card sticky top-16 z-30 flex flex-wrap items-center justify-between gap-3 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-lg font-bold tabular-nums",
              warn
                ? "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200"
                : "bg-navy-50 text-navy-900"
            )}
            role="timer"
            aria-label="Sisa waktu ujian"
            aria-live={warn ? "assertive" : "off"}
          >
            {formatClock(remaining)}
          </span>
          <span className="rounded-xl bg-accent-50 px-3 py-2 text-xs font-semibold text-accent-700">
            Soal {exam.current + 1}/{exam.questionIds.length}
          </span>
          <span className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
            Terjawab {counts.answered}/{counts.total}
          </span>
          {counts.marked > 0 && (
            <span className="rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700">
              Ditandai {counts.marked}
            </span>
          )}
          {warn && (
            <span className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-2.5 py-2 text-[11px] font-bold text-rose-700">
              <AlertTriangle className="h-3.5 w-3.5" />
              Sisa waktu menipis
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowNav((v) => !v)}
            className="btn btn-soft"
            aria-expanded={showNav}
          >
            <LayoutGrid className="h-4 w-4" />
            Daftar Soal
          </button>
          <button
            type="button"
            onClick={toggleMark}
            className={cn("btn", isMarked ? "btn-ink" : "btn-soft")}
            aria-pressed={isMarked}
          >
            <Flag className="h-4 w-4" />
            {isMarked ? "Ditandai" : "Tandai"}
          </button>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="btn btn-primary"
          >
            <Send className="h-4 w-4" />
            Kumpulkan
          </button>
        </div>
      </div>

      {/* Panel navigasi nomor soal */}
      {showNav && (
        <div className="card p-4">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-navy-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border border-navy-200 bg-white" />
              Belum dijawab
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border border-accent-300 bg-accent-100" />
              Sudah dijawab
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border-2 border-amber-500 bg-amber-50" />
              Ditandai
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {exam.questionIds.map((qid, idx) => {
              const a = exam.answers[qid];
              const filled = Boolean(a?.option || a?.text?.trim());
              const marked = exam.marked.includes(qid);
              return (
                <button
                  key={qid}
                  type="button"
                  onClick={() => goto(idx)}
                  aria-label={`Loncat ke soal ${idx + 1}`}
                  aria-current={idx === exam.current}
                  className={cn(
                    "grid h-9 w-9 place-items-center rounded-lg text-xs font-bold tabular-nums transition-colors",
                    idx === exam.current
                      ? "bg-navy-900 text-white"
                      : marked
                        ? "border-2 border-amber-500 bg-amber-50 text-amber-800"
                        : filled
                          ? "border border-accent-300 bg-accent-100 text-accent-800"
                          : "border border-navy-200 bg-white text-navy-600 hover:border-accent"
                  )}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Kartu soal */}
      <article className="card relative overflow-hidden p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono text-sm font-bold text-navy-900">
              Soal {exam.current + 1}
            </span>
            <span className="text-navy-300" aria-hidden="true">
              •
            </span>
            <span className="badge bg-navy-50 text-navy-600 ring-navy-100">
              {currentQ.topic}
            </span>
            <span className={cn("badge", DIFFICULTY_META[currentQ.difficulty].badge)}>
              Tingkat {currentQ.difficulty}
            </span>
            <span className="badge bg-navy-50 text-navy-500 ring-navy-100">
              {isMcq ? "Pilihan Ganda" : "Uraian"}
            </span>
          </div>
          {isMarked && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-[11px] font-bold text-amber-700 ring-1 ring-inset ring-amber-200">
              <Flag className="h-3 w-3" />
              Ditandai untuk ditinjau
            </span>
          )}
        </div>

        <h3 className="mt-3 text-base font-bold leading-snug text-navy-900 sm:text-lg">
          {currentQ.title}
        </h3>
        <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-navy-700">
          {currentQ.prompt}
        </p>
        {currentQ.diagramType === "graph-aklc" && <RouteDiagramSvg />}

        {isMcq ? (
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {currentQ.options!.map((opt) => {
              const selected = answer.option === opt.label;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setAnswer(currentQ.id, { option: opt.label })}
                  aria-pressed={selected}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors",
                    selected
                      ? "border-accent bg-accent-50 font-semibold text-accent-900 ring-1 ring-inset ring-accent-300"
                      : "border-navy-200 bg-white text-navy-800 hover:border-accent hover:bg-accent-50/60"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "grid h-5 w-5 shrink-0 place-items-center rounded-md font-mono text-[11px] font-bold",
                        selected
                          ? "bg-accent text-white"
                          : "bg-navy-50 text-navy-600"
                      )}
                    >
                      {opt.label}
                    </span>
                    <span>{opt.text}</span>
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-4">
            <label htmlFor={`uraian-${currentQ.id}`} className="label">
              Jawabanmu (soal uraian — dinilai manual setelah ujian)
            </label>
            <textarea
              id={`uraian-${currentQ.id}`}
              value={answer.text ?? ""}
              onChange={(e) => setAnswer(currentQ.id, { text: e.target.value })}
              rows={6}
              placeholder="Tulis langkah dan jawabanmu di sini..."
              className="field min-h-36 resize-y font-sans"
            />
          </div>
        )}
      </article>

      {/* Navigasi bawah */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goto(exam.current - 1)}
          disabled={exam.current === 0}
          className="btn btn-soft disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Sebelumnya
        </button>
        <span className="text-xs font-semibold tabular-nums text-navy-400">
          {exam.current + 1} / {exam.questionIds.length}
        </span>
        {exam.current === exam.questionIds.length - 1 ? (
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="btn btn-primary"
          >
            <Send className="h-4 w-4" />
            Selesai &amp; Kumpulkan
          </button>
        ) : (
          <button type="button" onClick={() => goto(exam.current + 1)} className="btn btn-soft">
            Berikutnya
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Modal konfirmasi pengumpulan */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-submit-title"
        >
          <div className="card w-full max-w-md p-6">
            <div className="flex items-start justify-between gap-3">
              <h3
                id="confirm-submit-title"
                className="text-lg font-bold text-navy-900"
              >
                Kumpulkan ujian sekarang?
              </h3>
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                aria-label="Tutup"
                className="btn btn-ghost px-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-navy-700">
              <li className="flex items-center justify-between rounded-xl bg-navy-50 px-3.5 py-2.5">
                <span>Sudah dijawab</span>
                <strong className="tabular-nums text-navy-900">
                  {counts.answered}/{counts.total}
                </strong>
              </li>
              <li className="flex items-center justify-between rounded-xl bg-navy-50 px-3.5 py-2.5">
                <span>Belum dijawab</span>
                <strong className="tabular-nums text-navy-900">
                  {counts.total - counts.answered}
                </strong>
              </li>
              <li className="flex items-center justify-between rounded-xl bg-navy-50 px-3.5 py-2.5">
                <span>Ditandai untuk ditinjau</span>
                <strong className="tabular-nums text-navy-900">
                  {counts.marked}
                </strong>
              </li>
              <li className="flex items-center justify-between rounded-xl bg-navy-50 px-3.5 py-2.5">
                <span>Sisa waktu</span>
                <strong className="font-mono tabular-nums text-navy-900">
                  {formatClock(remaining)}
                </strong>
              </li>
            </ul>
            {counts.total - counts.answered > 0 && (
              <p className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-800">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Masih ada soal yang belum dijawab. Soal yang kosong dihitung tidak
                benar untuk pilihan ganda.
              </p>
            )}
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="btn btn-soft"
              >
                Lanjut Mengerjakan
              </button>
              <button type="button" onClick={confirmSubmit} className="btn btn-primary">
                <Send className="h-4 w-4" />
                Ya, Kumpulkan
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
