/**
 * Mesin simulasi ujian ASAS — SEMUA FUNGSI MURNI (tanpa React, tanpa I/O).
 *
 * Prinsip penilaian:
 * - Pilihan ganda dinilai otomatis dari `correctOption`.
 * - Soal uraian TIDAK PERNAH dinilai otomatis — selalu masuk bucket
 *   "belum dinilai" dan hanya dibandingkan manual oleh siswa setelah ujian.
 */

import type { DifficultyLevel, QuestionItem } from "../types/study";

export type ExamSourceKind = "packet" | "topic";
export type ExamStatus = "running" | "submitted" | "expired";

export interface TopicGroup {
  include: string[];
  exclude?: string[];
}

export interface ExamConfig {
  sourceKind: ExamSourceKind;
  /** id paket — dipakai saat sourceKind = "packet" */
  packetIds: string[];
  /**
   * Kelompok sub-topik kisi — dipakai saat sourceKind = "topic".
   * Satu kelompok cocok bila ada minimal satu kunci `include` yang cocok
   * DAN tidak ada kunci `exclude` yang cocok (untuk memisahkan, mis.
   * "permutasi" biasa dari "permutasi siklis").
   */
  topicGroups: TopicGroup[];
  /** kosong = semua tingkat */
  difficulties: DifficultyLevel[];
  /** jumlah soal; 0 = semua isi pool */
  count: number;
  durationMin: number;
  includeMcq: boolean;
  includeUraian: boolean;
}

export interface ExamAnswer {
  option?: string;
  text?: string;
}

export interface ExamState {
  schemaVersion: 1;
  config: ExamConfig;
  questionIds: string[];
  answers: Record<string, ExamAnswer>;
  marked: string[];
  current: number;
  status: ExamStatus;
  startedAt: number;
  deadline: number;
  submittedAt?: number;
}

export interface ExamTally {
  total: number;
  answered: number;
  marked: number;
  mcqTotal: number;
  mcqAnswered: number;
  uraianTotal: number;
  uraianAnswered: number;
}

export interface ExamTopicStat {
  topic: string;
  total: number;
  mcqTotal: number;
  mcqAnswered: number;
  mcqCorrect: number;
  uraianTotal: number;
  uraianAnswered: number;
}

export interface ExamResult {
  status: "submitted" | "expired";
  score: {
    correct: number;
    totalMcq: number;
    wrongMcq: number;
    unansweredMcq: number;
  };
  uraian: {
    total: number;
    answered: number;
    /** selalu === total: uraian tidak pernah di-auto-nilai */
    ungraded: number;
  };
  byTopic: ExamTopicStat[];
  finishedAt: number;
}

export function isMcq(q: QuestionItem): boolean {
  return Boolean(q.options && q.options.length > 0 && q.correctOption);
}

function groupMatches(q: QuestionItem, g: TopicGroup): boolean {
  const t = q.topic.toLowerCase();
  const hit = g.include.some((k) => t.includes(k.toLowerCase()));
  if (!hit) return false;
  if (g.exclude?.some((k) => t.includes(k.toLowerCase()))) return false;
  return true;
}

/** Saring pool sesuai konfigurasi ujian. */
export function filterQuestions(
  questions: QuestionItem[],
  config: ExamConfig
): QuestionItem[] {
  const usePacket = config.sourceKind === "packet";
  return questions.filter((q) => {
    if (usePacket) {
      if (!config.packetIds.includes(q.packetId)) return false;
    } else {
      if (config.topicGroups.length === 0 || !config.topicGroups.some((g) => groupMatches(q, g))) {
        return false;
      }
    }
    if (config.difficulties.length > 0 && !config.difficulties.includes(q.difficulty)) {
      return false;
    }
    const mcq = isMcq(q);
    if (mcq && !config.includeMcq) return false;
    if (!mcq && !config.includeUraian) return false;
    return true;
  });
}

/** Acak Fisher–Yates. `rng` bisa disuntik untuk tes deterministik. */
export function shuffle<T>(items: T[], rng: () => number = Math.random): T[] {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Pilih `count` soal dari pool.
 * count <= 0 atau >= pool.length → seluruh pool (urutan asli, tanpa acak).
 */
export function pickQuestions(
  pool: QuestionItem[],
  count: number,
  rng: () => number = Math.random
): QuestionItem[] {
  if (count <= 0 || count >= pool.length) return pool.slice();
  return shuffle(pool, rng).slice(0, count);
}

export function createExam(
  config: ExamConfig,
  questions: QuestionItem[],
  now: number = Date.now()
): ExamState {
  const pool = filterQuestions(questions, config);
  const picked = pickQuestions(pool, config.count);
  return {
    schemaVersion: 1,
    config,
    questionIds: picked.map((q) => q.id),
    answers: {},
    marked: [],
    current: 0,
    status: "running",
    startedAt: now,
    deadline: now + Math.max(1, config.durationMin) * 60_000,
  };
}

export function remainingMs(state: ExamState, now: number): number {
  return Math.max(0, state.deadline - now);
}

export function isExpired(state: ExamState, now: number): boolean {
  return state.status === "running" && now >= state.deadline;
}

export function answerIsEmpty(a: ExamAnswer | undefined): boolean {
  if (!a) return true;
  const hasOption = typeof a.option === "string" && a.option.length > 0;
  const hasText = typeof a.text === "string" && a.text.trim().length > 0;
  return !hasOption && !hasText;
}

export function tally(state: ExamState, questions: QuestionItem[]): ExamTally {
  const byId = new Map(questions.map((q) => [q.id, q]));
  let answered = 0;
  let mcqTotal = 0;
  let mcqAnswered = 0;
  let uraianTotal = 0;
  let uraianAnswered = 0;
  for (const id of state.questionIds) {
    const q = byId.get(id);
    if (!q) continue;
    const filled = !answerIsEmpty(state.answers[id]);
    if (filled) answered++;
    if (isMcq(q)) {
      mcqTotal++;
      if (filled) mcqAnswered++;
    } else {
      uraianTotal++;
      if (filled) uraianAnswered++;
    }
  }
  return {
    total: state.questionIds.length,
    answered,
    marked: state.marked.length,
    mcqTotal,
    mcqAnswered,
    uraianTotal,
    uraianAnswered,
  };
}

/** Hitung hasil ujian. Uraian selalu "belum dinilai". */
export function gradeExam(state: ExamState, questions: QuestionItem[]): ExamResult {
  const byId = new Map(questions.map((q) => [q.id, q]));
  const topicMap = new Map<string, ExamTopicStat>();

  let correct = 0;
  let wrongMcq = 0;
  let unansweredMcq = 0;
  let totalMcq = 0;
  let uraianTotal = 0;
  let uraianAnswered = 0;

  for (const id of state.questionIds) {
    const q = byId.get(id);
    if (!q) continue;
    const stat = topicMap.get(q.topic) ?? {
      topic: q.topic,
      total: 0,
      mcqTotal: 0,
      mcqAnswered: 0,
      mcqCorrect: 0,
      uraianTotal: 0,
      uraianAnswered: 0,
    };
    stat.total++;
    const ans = state.answers[id];
    const filled = !answerIsEmpty(ans);

    if (isMcq(q)) {
      totalMcq++;
      stat.mcqTotal++;
      if (filled) stat.mcqAnswered++;
      if (ans?.option && ans.option === q.correctOption) {
        correct++;
        stat.mcqCorrect++;
      } else if (filled) {
        wrongMcq++;
      } else {
        unansweredMcq++;
      }
    } else {
      uraianTotal++;
      stat.uraianTotal++;
      if (filled) {
        uraianAnswered++;
        stat.uraianAnswered++;
      }
    }
    topicMap.set(q.topic, stat);
  }

  const byTopic = [...topicMap.values()].sort((a, b) => b.total - a.total);
  const status: "submitted" | "expired" =
    state.status === "expired" ? "expired" : "submitted";

  return {
    status,
    score: { correct, totalMcq, wrongMcq, unansweredMcq },
    uraian: { total: uraianTotal, answered: uraianAnswered, ungraded: uraianTotal },
    byTopic,
    finishedAt: state.submittedAt ?? Date.now(),
  };
}

/* ------------------------- VALIDASI STORAGE ------------------------- */

function isAnswerRecord(v: unknown): v is Record<string, ExamAnswer> {
  if (typeof v !== "object" || v === null || Array.isArray(v)) return false;
  return Object.values(v).every((a) => {
    if (typeof a !== "object" || a === null) return false;
    const rec = a as Record<string, unknown>;
    for (const [k, val] of Object.entries(rec)) {
      if (k !== "option" && k !== "text") return false;
      if (val !== undefined && typeof val !== "string") return false;
    }
    return true;
  });
}

function validConfig(v: unknown): v is ExamConfig {
  if (typeof v !== "object" || v === null) return false;
  const c = v as Record<string, unknown>;
  if (c.sourceKind !== "packet" && c.sourceKind !== "topic") return false;
  if (!Array.isArray(c.packetIds) || !c.packetIds.every((x) => typeof x === "string")) return false;
  if (!Array.isArray(c.topicGroups)) return false;
  for (const g of c.topicGroups) {
    if (typeof g !== "object" || g === null) return false;
    const grp = g as Record<string, unknown>;
    if (!Array.isArray(grp.include) || !grp.include.every((x) => typeof x === "string")) return false;
    if (
      grp.exclude !== undefined &&
      (!Array.isArray(grp.exclude) || !grp.exclude.every((x) => typeof x === "string"))
    ) {
      return false;
    }
  }
  if (!Array.isArray(c.difficulties)) return false;
  if (typeof c.count !== "number" || typeof c.durationMin !== "number") return false;
  if (typeof c.includeMcq !== "boolean" || typeof c.includeUraian !== "boolean") return false;
  return true;
}

export function parseExamState(v: unknown): ExamState | null {
  if (typeof v !== "object" || v === null) return null;
  const s = v as Record<string, unknown>;
  if (s.schemaVersion !== 1) return null;
  if (!validConfig(s.config)) return null;
  if (!Array.isArray(s.questionIds) || !s.questionIds.every((x) => typeof x === "string")) return null;
  if (!isAnswerRecord(s.answers)) return null;
  if (!Array.isArray(s.marked) || !s.marked.every((x) => typeof x === "string")) return null;
  if (typeof s.current !== "number") return null;
  if (s.status !== "running" && s.status !== "submitted" && s.status !== "expired") return null;
  if (typeof s.startedAt !== "number" || typeof s.deadline !== "number") return null;
  if (s.submittedAt !== undefined && typeof s.submittedAt !== "number") return null;
  return {
    schemaVersion: 1,
    config: s.config,
    questionIds: s.questionIds,
    answers: s.answers as Record<string, ExamAnswer>,
    marked: s.marked,
    current: s.current,
    status: s.status,
    startedAt: s.startedAt,
    deadline: s.deadline,
    submittedAt: s.submittedAt as number | undefined,
  };
}
