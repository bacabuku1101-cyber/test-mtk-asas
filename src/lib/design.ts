import type { DifficultyLevel, PacketCategory } from "../types/study";

/** Tiny class-name joiner (no external dependency). */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/**
 * Semantic styling per content category. All class strings are written as
 * full literals so Tailwind's scanner can pick them up. The palette stays
 * restrained: blue family for math, emerald for probability, amber for PPKn.
 */
export interface CategoryMeta {
  label: string;
  /** Left accent spine on question cards */
  spine: string;
  /** Soft tinted panel background */
  tint: string;
  /** Solid dot / marker */
  dot: string;
  /** Badge classes (background + text + ring) */
  badge: string;
  /** Gradient used on editorial headers */
  gradient: string;
  /** Solid accent text */
  text: string;
}

export const CATEGORY_META: Record<PacketCategory | "all", CategoryMeta> = {
  all: {
    label: "Semua Topik",
    spine: "bg-navy-800",
    tint: "bg-navy-50",
    dot: "bg-navy-700",
    badge: "bg-navy-100 text-navy-800 ring-navy-200",
    gradient: "from-navy-800 to-navy-950",
    text: "text-navy-800",
  },
  keuangan: {
    label: "Matematika Keuangan",
    spine: "bg-accent",
    tint: "bg-accent-50",
    dot: "bg-accent",
    badge: "bg-accent-100 text-accent-700 ring-accent-200",
    gradient: "from-accent-600 to-navy-800",
    text: "text-accent-700",
  },
  kombinatorik: {
    label: "Kombinatorik & Kombinasi",
    spine: "bg-indigo-500",
    tint: "bg-indigo-50",
    dot: "bg-indigo-500",
    badge: "bg-indigo-100 text-indigo-800 ring-indigo-200",
    gradient: "from-indigo-600 to-navy-800",
    text: "text-indigo-700",
  },
  peluang: {
    label: "Peluang",
    spine: "bg-emerald-500",
    tint: "bg-emerald-50",
    dot: "bg-emerald-500",
    badge: "bg-emerald-100 text-emerald-800 ring-emerald-200",
    gradient: "from-emerald-600 to-navy-800",
    text: "text-emerald-700",
  },
  ppkn: {
    label: "PPKn Kelas XII",
    spine: "bg-amber-500",
    tint: "bg-amber-50",
    dot: "bg-amber-500",
    badge: "bg-amber-100 text-amber-800 ring-amber-200",
    gradient: "from-amber-500 to-navy-800",
    text: "text-amber-700",
  },
};

/**
 * Difficulty / cognitive-level badge styling. Kept within the blue→indigo→
 * emerald family so it reads as one coherent system.
 */
export const DIFFICULTY_META: Record<
  DifficultyLevel,
  { label: string; badge: string }
> = {
  LOTS: { label: "LOTS", badge: "bg-sky-100 text-sky-800 ring-sky-200" },
  MOTS: { label: "MOTS", badge: "bg-blue-100 text-blue-800 ring-blue-200" },
  HOTS: { label: "HOTS", badge: "bg-indigo-100 text-indigo-800 ring-indigo-200" },
  Konsep: { label: "Konsep", badge: "bg-emerald-100 text-emerald-800 ring-emerald-200" },
};
