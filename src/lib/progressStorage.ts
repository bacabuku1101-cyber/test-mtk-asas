/**
 * Penyimpanan progres belajar & state simulasi ujian (localStorage).
 *
 * Aturan keamanan:
 * - Hanya membaca/menulis key milik aplikasi (namespace "asas-xii-hub.*").
 * - Semua data divalidasi saat dimuat; nilai korup → null (aplikasi pakai default).
 * - localStorage bisa tidak tersedia (private mode / test) → operasi no-op, tidak lempar.
 * - Tidak pernah menyentuh data soal/PDF/materi — murni state UI.
 */

export const PRACTICE_KEY = "asas-xii-hub.practice.v1";
export const PREFS_KEY = "asas-xii-hub.prefs.v1";
export const EXAM_KEY = "asas-xii-hub.exam.v1";

export type PracticeMode = "instant" | "hidden";

export interface PracticeProgress {
  schemaVersion: 1;
  updatedAt: number;
  selectedOptions: Record<string, string>;
  openSolutions: Record<string, boolean>;
  revealed: Record<string, boolean>;
  filters: {
    packet: string;
    category: string;
    difficulty: string;
    search: string;
    /** id baris kisi MTK yang sedang dilatih ("" = tanpa filter sub). */
    sub: string;
  };
}

export interface AppPrefs {
  schemaVersion: 1;
  practiceMode: PracticeMode;
}

interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function getStorage(): StorageLike | null {
  try {
    const s = (globalThis as { localStorage?: StorageLike }).localStorage;
    return s ?? null;
  } catch {
    return null;
  }
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function isStringRecord(v: unknown): v is Record<string, string> {
  if (!isRecord(v)) return false;
  return Object.values(v).every((x) => typeof x === "string");
}

function isBoolRecord(v: unknown): v is Record<string, boolean> {
  if (!isRecord(v)) return false;
  return Object.values(v).every((x) => typeof x === "boolean");
}

/** Parse + validasi ketat. Struktur tidak sesuai → null (bukan default diam-diam). */
export function parsePractice(raw: string | null): PracticeProgress | null {
  if (!raw) return null;
  try {
    const v: unknown = JSON.parse(raw);
    if (!isRecord(v)) return null;
    if (v.schemaVersion !== 1) return null;
    if (typeof v.updatedAt !== "number") return null;
    if (!isStringRecord(v.selectedOptions)) return null;
    if (!isBoolRecord(v.openSolutions)) return null;
    if (!isBoolRecord(v.revealed)) return null;
    const f = v.filters;
    if (
      !isRecord(f) ||
      typeof f.packet !== "string" ||
      typeof f.category !== "string" ||
      typeof f.difficulty !== "string" ||
      typeof f.search !== "string"
    ) {
      return null;
    }
    // `sub` opsional agar progres tersimpan sebelum fitur ini tetap sah.
    if (f.sub !== undefined && typeof f.sub !== "string") return null;
    return {
      schemaVersion: 1,
      updatedAt: v.updatedAt,
      selectedOptions: { ...v.selectedOptions },
      openSolutions: { ...v.openSolutions },
      revealed: { ...v.revealed },
      filters: {
        packet: f.packet,
        category: f.category,
        difficulty: f.difficulty,
        search: f.search,
        sub: typeof f.sub === "string" ? f.sub : "",
      },
    };
  } catch {
    return null;
  }
}

export function loadPractice(): PracticeProgress | null {
  const s = getStorage();
  if (!s) return null;
  try {
    return parsePractice(s.getItem(PRACTICE_KEY));
  } catch {
    return null;
  }
}

export function savePractice(p: PracticeProgress): void {
  const s = getStorage();
  if (!s) return;
  try {
    s.setItem(PRACTICE_KEY, JSON.stringify(p));
  } catch {
    /* quota / private mode — abaikan, jangan crash UI */
  }
}

export function clearPractice(): void {
  const s = getStorage();
  if (!s) return;
  try {
    s.removeItem(PRACTICE_KEY);
  } catch {
    /* noop */
  }
}

export function defaultPractice(): PracticeProgress {
  return {
    schemaVersion: 1,
    updatedAt: Date.now(),
    selectedOptions: {},
    openSolutions: {},
    revealed: {},
    filters: { packet: "all", category: "all", difficulty: "ALL", search: "", sub: "" },
  };
}

export function parsePrefs(raw: string | null): AppPrefs | null {
  if (!raw) return null;
  try {
    const v: unknown = JSON.parse(raw);
    if (!isRecord(v)) return null;
    if (v.schemaVersion !== 1) return null;
    if (v.practiceMode !== "instant" && v.practiceMode !== "hidden") return null;
    return { schemaVersion: 1, practiceMode: v.practiceMode };
  } catch {
    return null;
  }
}

export function loadPrefs(): AppPrefs | null {
  const s = getStorage();
  if (!s) return null;
  try {
    return parsePrefs(s.getItem(PREFS_KEY));
  } catch {
    return null;
  }
}

export function savePrefs(p: AppPrefs): void {
  const s = getStorage();
  if (!s) return;
  try {
    s.setItem(PREFS_KEY, JSON.stringify(p));
  } catch {
    /* noop */
  }
}

/* ============================ EXAM STATE ============================ */

/** Struktur state ujian didefinisikan di examEngine; disimpan apa adanya. */
export function parseExam<T>(raw: string | null, validate: (v: unknown) => T | null): T | null {
  if (!raw) return null;
  try {
    const v: unknown = JSON.parse(raw);
    return validate(v);
  } catch {
    return null;
  }
}

export function loadExamRaw(): string | null {
  const s = getStorage();
  if (!s) return null;
  try {
    return s.getItem(EXAM_KEY);
  } catch {
    return null;
  }
}

export function saveExamRaw(value: unknown): void {
  const s = getStorage();
  if (!s) return;
  try {
    s.setItem(EXAM_KEY, JSON.stringify(value));
  } catch {
    /* noop */
  }
}

export function clearExam(): void {
  const s = getStorage();
  if (!s) return;
  try {
    s.removeItem(EXAM_KEY);
  } catch {
    /* noop */
  }
}
