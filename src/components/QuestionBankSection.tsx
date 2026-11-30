import { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Eye,
  EyeOff,
  Lock,
  RotateCcw,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import { QUESTION_PACKETS } from "../data/packets";
import { ALL_QUESTIONS } from "../data/allQuestions";
import { getKisiRow, matchesKisiRow } from "../data/mtkKisi";
import { DifficultyLevel, PacketCategory, QuestionItem } from "../types/study";
import { RouteDiagramSvg } from "./RouteDiagramSvg";
import { CATEGORY_META, DIFFICULTY_META, cn } from "../lib/design";
import {
  clearPractice,
  defaultPractice,
  loadPractice,
  savePractice,
  type PracticeMode,
} from "../lib/progressStorage";
import { PDF_BY_PACKET, pdfHref } from "../data/pdfSources";

interface QuestionBankSectionProps {
  selectedPacketId: string;
  onSelectPacket: (packetId: string) => void;
  practiceMode: PracticeMode;
  onSetPracticeMode: (mode: PracticeMode) => void;
  /** Benih pencarian dari luar (mis. tombol "Latih sub" di Kisi MTK). */
  initialSearch?: string;
  /** id baris kisi MTK — filter sub NYATA, bukan pencarian teks umum. */
  initialSubId?: string;
}

const CATEGORY_LABELS: Record<PacketCategory | "all", string> = {
  all: "Semua Topik",
  keuangan: "Matematika Keuangan",
  kombinatorik: "Kombinatorik & Kombinasi",
  peluang: "Peluang",
  ppkn: "PPKn Kelas XII",
};

const DIFFICULTY_FILTERS: Array<DifficultyLevel | "ALL"> = [
  "ALL",
  "LOTS",
  "MOTS",
  "HOTS",
  "Konsep",
];

export function QuestionBankSection({
  selectedPacketId,
  onSelectPacket,
  practiceMode,
  onSetPracticeMode,
  initialSearch,
  initialSubId,
}: QuestionBankSectionProps) {
  // Muat progres tersimpan sekali saat mount (null → default).
  const [boot] = useState(() => loadPractice());
  const [searchQuery, setSearchQuery] = useState(
    () => initialSearch ?? boot?.filters.search ?? ""
  );
  // Filter sub kisi: id divalidasi ada di mtkKisi sebelum dipakai.
  const [subFilter, setSubFilter] = useState<string | null>(() => {
    const seed = initialSubId ?? boot?.filters.sub ?? "";
    return seed && getKisiRow(seed) ? seed : null;
  });
  const [categoryFilter, setCategoryFilter] = useState<PacketCategory | "all">(
    () => (boot?.filters.category as PacketCategory | "all" | undefined) ?? "all"
  );
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | "ALL">(
    () => (boot?.filters.difficulty as DifficultyLevel | "ALL" | undefined) ?? "ALL"
  );
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>(
    () => boot?.openSolutions ?? {}
  );
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    () => boot?.selectedOptions ?? {}
  );
  const [revealed, setRevealed] = useState<Record<string, boolean>>(
    () => boot?.revealed ?? {}
  );
  const [expandAll, setExpandAll] = useState(false);
  const [resetArmed, setResetArmed] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hiddenMode = practiceMode === "hidden";

  // Simpan progres (debounce) — hanya key milik aplikasi.
  useEffect(() => {
    const t = setTimeout(() => {
      const payload = defaultPractice();
      payload.updatedAt = Date.now();
      payload.selectedOptions = selectedOptions;
      payload.openSolutions = openSolutions;
      payload.revealed = revealed;
      payload.filters = {
        packet: selectedPacketId,
        category: categoryFilter,
        difficulty: difficultyFilter,
        search: searchQuery,
        sub: subFilter ?? "",
      };
      savePractice(payload);
    }, 250);
    return () => clearTimeout(t);
  }, [
    selectedOptions,
    openSolutions,
    revealed,
    selectedPacketId,
    categoryFilter,
    difficultyFilter,
    searchQuery,
    subFilter,
  ]);

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    []
  );

  const visiblePackets = useMemo(() => {
    if (categoryFilter === "all") return QUESTION_PACKETS;
    return QUESTION_PACKETS.filter((p) => p.category === categoryFilter);
  }, [categoryFilter]);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const subRow = subFilter ? getKisiRow(subFilter) : undefined;
    return ALL_QUESTIONS.filter((item) => {
      if (selectedPacketId !== "all" && item.packetId !== selectedPacketId) {
        return false;
      }
      if (categoryFilter !== "all" && item.category !== categoryFilter) {
        return false;
      }
      if (difficultyFilter !== "ALL" && item.difficulty !== difficultyFilter) {
        return false;
      }
      // Filter sub kisi = pemetaan presisi (bukan pencarian kata umum).
      if (subRow && !matchesKisiRow(subRow, item)) {
        return false;
      }
      if (q) {
        const hay = `${item.title} ${item.prompt} ${item.topic} ${item.finalAnswer}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [selectedPacketId, categoryFilter, difficultyFilter, searchQuery, subFilter]);

  const mcqItems = useMemo(
    () => filteredQuestions.filter((item) => item.options && item.correctOption),
    [filteredQuestions]
  );

  const mcqScore = useMemo(() => {
    let answered = 0;
    let correct = 0;
    let revealedCount = 0;
    for (const item of mcqItems) {
      const chosen = selectedOptions[item.id];
      if (chosen) {
        answered++;
        const isRevealed = !hiddenMode || revealed[item.id] === true;
        if (isRevealed) {
          revealedCount++;
          if (chosen === item.correctOption) correct++;
        }
      }
    }
    return {
      answered,
      correct,
      revealed: revealedCount,
      total: mcqItems.length,
    };
  }, [mcqItems, selectedOptions, revealed, hiddenMode]);

  const isSolutionOpen = (id: string) => {
    // Mode kunci tersembunyi: pembahasan tertutup sampai diungkap.
    if (hiddenMode && revealed[id] !== true) return false;
    if (openSolutions[id] !== undefined) return openSolutions[id];
    return expandAll;
  };

  const toggleSolution = (id: string) => {
    if (hiddenMode && revealed[id] !== true) {
      // Mengklik "Lihat Cara" = tindakan eksplisit membuka kunci soal itu.
      setRevealed((prev) => ({ ...prev, [id]: true }));
      setOpenSolutions((prev) => ({ ...prev, [id]: true }));
      return;
    }
    setOpenSolutions((prev) => ({
      ...prev,
      [id]: !isSolutionOpen(id),
    }));
  };

  const revealSolution = (id: string) => {
    setRevealed((prev) => ({ ...prev, [id]: true }));
    setOpenSolutions((prev) => ({ ...prev, [id]: true }));
  };

  const handleExpandAllToggle = () => {
    if (hiddenMode) {
      // Mode tersembunyi: "Ungkap Semua Kunci" hanya untuk soal terjawab.
      const nextRevealed: Record<string, boolean> = { ...revealed };
      const nextOpen: Record<string, boolean> = { ...openSolutions };
      for (const item of mcqItems) {
        if (selectedOptions[item.id]) {
          nextRevealed[item.id] = true;
          nextOpen[item.id] = true;
        }
      }
      setRevealed(nextRevealed);
      setOpenSolutions(nextOpen);
      return;
    }
    const next = !expandAll;
    setExpandAll(next);
    setOpenSolutions({});
  };

  const handleSelectOption = (questionId: string, optionLabel: string) => {
    setSelectedOptions((prev) => ({ ...prev, [questionId]: optionLabel }));
    if (!hiddenMode) {
      setOpenSolutions((prev) => ({ ...prev, [questionId]: true }));
    }
  };

  const resetProgress = () => {
    if (!resetArmed) {
      // Reset aman: butuh konfirmasi dua langkah.
      setResetArmed(true);
      resetTimer.current = setTimeout(() => setResetArmed(false), 4000);
      return;
    }
    if (resetTimer.current) clearTimeout(resetTimer.current);
    setResetArmed(false);
    clearPractice();
    setSelectedOptions({});
    setOpenSolutions({});
    setRevealed({});
    setExpandAll(false);
    setSearchQuery("");
    setCategoryFilter("all");
    setDifficultyFilter("ALL");
    setSubFilter(null);
    onSelectPacket("all");
  };

  const activeSubRow = subFilter ? getKisiRow(subFilter) : undefined;

  const activePacketMeta = QUESTION_PACKETS.find((p) => p.id === selectedPacketId);

  return (
    <section className="space-y-6" aria-label="Bank Soal dan Pembahasan Lengkap">
      {/* Section header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-700">
            <ClipboardListMini />
            Bank Soal &amp; Pembahasan
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Latih Pemahamanmu, Langkah demi Langkah
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-500">
            {filteredQuestions.length} soal ditampilkan dengan pembahasan dan jawaban
            akhir terverifikasi. Gunakan filter untuk fokus per topik, dokumen, atau
            tingkat kesulitan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExpandAllToggle}
            className="btn btn-soft"
          >
            {expandAll ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {expandAll ? "Tutup Semua Cara" : "Buka Semua Cara"}
          </button>

          <div className="seg" role="group" aria-label="Mode latihan">
            <button
              type="button"
              onClick={() => onSetPracticeMode("instant")}
              className={cn("seg-btn", !hiddenMode && "seg-active")}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Instan
            </button>
            <button
              type="button"
              onClick={() => onSetPracticeMode("hidden")}
              className={cn("seg-btn", hiddenMode && "seg-active")}
            >
              <Lock className="h-3.5 w-3.5" />
              Kunci Tersembunyi
            </button>
          </div>

          {(Object.keys(selectedOptions).length > 0 || searchQuery) && (
            <button
              type="button"
              onClick={resetProgress}
              className={cn("btn", resetArmed ? "btn-ink" : "btn-ghost")}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {resetArmed ? "Yakin? Klik lagi untuk hapus" : "Reset Progres"}
            </button>
          )}
        </div>
      </div>

      {/* Mode banner */}
      {hiddenMode ? (
        <div className="flex items-start gap-3 rounded-2xl border border-accent-200 bg-gradient-to-r from-accent-50 to-accent-50/40 p-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent text-white">
            <Lock className="h-4 w-4" />
          </span>
          <div className="text-sm">
            <p className="font-semibold text-navy-900">
              Mode Latihan — Kunci Tersembunyi aktif
            </p>
            <p className="text-navy-600">
              Pilih jawaban dulu; benar/salah dan pembahasan tetap terkunci sampai
              kamu menekan &quot;Ungkap Kunci&quot;. Progres tersimpan otomatis —
              aman dilanjutkan setelah halaman dimuat ulang.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-navy-50/60 p-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-navy-900 text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="text-sm">
            <p className="font-semibold text-navy-900">Umpan Balik Instan aktif</p>
            <p className="text-navy-600">
              Pilih jawaban pada soal pilihan ganda untuk melihat langsung benar atau
              salah. Kunci jawaban &amp; pembahasan terbuka setelah kamu menjawab.
            </p>
          </div>
        </div>
      )}

      {/* Toolbar / filters */}
      <div className="card p-5">
        <div className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <label htmlFor="search-questions" className="label">
              Cari Soal, Kata Kunci, atau Topik
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-300" />
              <input
                id="search-questions"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari mis. anuitas, bipatride, kartu bridge, CENDIKIA..."
                className="field pl-9"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="category-filter" className="label">
              Mata Pelajaran / Topik
            </label>
            <select
              id="category-filter"
              value={categoryFilter}
              onChange={(e) => {
                const nextCat = e.target.value as PacketCategory | "all";
                setCategoryFilter(nextCat);
                if (nextCat !== "all") {
                  onSelectPacket("all");
                }
              }}
              className="field"
            >
              {Object.entries(CATEGORY_LABELS).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="packet-filter" className="label">
              Sumber Dokumen / Paket Soal
            </label>
            <select
              id="packet-filter"
              value={selectedPacketId}
              onChange={(e) => onSelectPacket(e.target.value)}
              className="field"
            >
              <option value="all">Semua Dokumen ({ALL_QUESTIONS.length} Soal)</option>
              {visiblePackets.map((pkt) => (
                <option key={pkt.id} value={pkt.id}>
                  {pkt.shortTitle}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filter sub kisi aktif (hasil tombol "Latih sub ini") */}
        {activeSubRow && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-accent-200 bg-accent-50/60 px-4 py-2.5">
            <p className="text-xs font-semibold text-accent-800">
              Dilatih dari sub kisi:{" "}
              <span className="font-bold">“{activeSubRow.sub}”</span> —{" "}
              {filteredQuestions.length} soal sesuai pemetaan presisi baris ini
              {activeSubRow.provisional && (
                <span className="ml-1 font-normal">
                  (baris transkripsi sementara)
                </span>
              )}
            </p>
            <button
              type="button"
              onClick={() => setSubFilter(null)}
              className="btn btn-soft"
            >
              <XCircle className="h-3.5 w-3.5" />
              Keluarkan filter sub
            </button>
          </div>
        )}

        {/* Difficulty segmented + score */}
        <div className="mt-5 flex flex-col gap-3 border-t border-navy-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="seg" role="group" aria-label="Filter tingkat kesulitan">
            {DIFFICULTY_FILTERS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setDifficultyFilter(lvl)}
                className={cn("seg-btn", difficultyFilter === lvl && "seg-active")}
              >
                {lvl === "ALL" ? "Semua Tingkat" : lvl}
              </button>
            ))}
          </div>

          {mcqScore.total > 0 && (
            <div
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold tabular-nums",
                mcqScore.answered > 0
                  ? "bg-emerald-50 text-emerald-800"
                  : "bg-navy-50 text-navy-600"
              )}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {hiddenMode ? (
                <>
                  Terjawab: {mcqScore.answered}/{mcqScore.total}
                  {mcqScore.revealed > 0 && (
                    <span className="text-navy-400">
                      · Benar {mcqScore.correct} (dari {mcqScore.revealed} diungkap)
                    </span>
                  )}
                  {mcqScore.revealed === 0 && (
                    <span className="text-navy-400">· kunci belum diungkap</span>
                  )}
                </>
              ) : (
                <>
                  Skor Pilihan Ganda: {mcqScore.correct}/{mcqScore.total} benar
                  <span className="text-navy-400">({mcqScore.answered} dijawab)</span>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Active Packet Context Note */}
      {activePacketMeta && (
        <div
          className={cn(
            "flex flex-wrap items-baseline justify-between gap-2 rounded-2xl border border-navy-100 p-4 sm:px-5",
            CATEGORY_META[activePacketMeta.category].tint
          )}
        >
          <div>
            <h3 className="text-base font-bold text-navy-900">
              {activePacketMeta.title}
            </h3>
            <p className="mt-0.5 text-sm text-navy-600">
              {activePacketMeta.description}
            </p>
          </div>
          <span className="flex items-center gap-2">
            <span className="rounded-lg bg-white/70 px-2.5 py-1 text-[11px] font-medium text-navy-500">
              Sumber: {activePacketMeta.sourceFileName}
            </span>
            {PDF_BY_PACKET[activePacketMeta.id] && (
              <a
                href={pdfHref(PDF_BY_PACKET[activePacketMeta.id].file)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-soft"
                aria-label={`Buka PDF ${PDF_BY_PACKET[activePacketMeta.id].label}`}
              >
                Buka PDF Sumber
              </a>
            )}
          </span>
        </div>
      )}

      {/* Question List */}
      {filteredQuestions.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="text-base font-semibold text-navy-900">
            Tidak ada soal yang cocok dengan filter saat ini.
          </p>
          <p className="mt-1 text-sm text-navy-500">
            Ubah kata kunci pencarian atau pilih "Semua Dokumen" untuk melihat seluruh
            soal.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setCategoryFilter("all");
              setDifficultyFilter("ALL");
              setSubFilter(null);
              onSelectPacket("all");
            }}
            className="btn btn-primary mt-4"
          >
            Tampilkan Semua Soal
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((item) => (
            <QuestionCard
              key={item.id}
              item={item}
              hiddenMode={hiddenMode}
              revealed={revealed[item.id] === true}
              isOpen={isSolutionOpen(item.id)}
              onToggleOpen={() => toggleSolution(item.id)}
              onReveal={() => revealSolution(item.id)}
              selectedOption={selectedOptions[item.id]}
              onSelectOption={(opt) => handleSelectOption(item.id, opt)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function ClipboardListMini() {
  return <ClipboardList className="h-3.5 w-3.5" />;
}

interface QuestionCardProps {
  item: QuestionItem;
  hiddenMode: boolean;
  revealed: boolean;
  isOpen: boolean;
  onToggleOpen: () => void;
  onReveal: () => void;
  selectedOption?: string;
  onSelectOption: (option: string) => void;
}

function QuestionCard({
  item,
  hiddenMode,
  revealed,
  isOpen,
  onToggleOpen,
  onReveal,
  selectedOption,
  onSelectOption,
}: QuestionCardProps) {
  const packetName =
    QUESTION_PACKETS.find((p) => p.id === item.packetId)?.shortTitle ?? item.packetId;
  const meta = CATEGORY_META[item.category];
  const diff = DIFFICULTY_META[item.difficulty];

  const isCorrectSelected =
    selectedOption && item.correctOption && selectedOption === item.correctOption;

  return (
    <article
      className="card relative overflow-hidden p-5 transition-colors sm:p-6"
      aria-labelledby={`q-title-${item.id}`}
    >
      {/* Category accent spine */}
      <span className={cn("absolute inset-y-0 left-0 w-1.5", meta.spine)} aria-hidden="true" />

      {/* Meta header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pl-1.5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono text-sm font-bold text-navy-900">
            Soal {item.number}
          </span>
          <span className="text-navy-300" aria-hidden="true">
            •
          </span>
          <span className="badge bg-navy-50 text-navy-600 ring-navy-100">
            {item.topic}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn("badge", diff.badge)}>Tingkat {item.difficulty}</span>
          <span className="hidden text-[11px] font-medium text-navy-400 sm:inline">
            {packetName}
          </span>
        </div>
      </div>

      <h3
        id={`q-title-${item.id}`}
        className="mt-3 pl-1.5 text-base font-bold leading-snug text-navy-900 sm:text-lg"
      >
        {item.title}
      </h3>

      <p className="mt-2 whitespace-pre-line pl-1.5 text-[15px] leading-relaxed text-navy-700">
        {item.prompt}
      </p>

      {item.diagramType === "graph-aklc" && <RouteDiagramSvg />}

      {/* Interactive MCQ Options */}
      {item.options && item.options.length > 0 && (
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {item.options.map((opt) => {
            const isSelected = selectedOption === opt.label;
            const isCorrect = item.correctOption === opt.label;
            // Mode tersembunyi: warna benar/salah hanya setelah kunci diungkap.
            const showState = Boolean(selectedOption) && (!hiddenMode || revealed);

            let btnStyle =
              "border-navy-200 bg-white text-navy-800 hover:border-accent hover:bg-accent-50/60";
            if (showState && isSelected && isCorrect) {
              btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
            } else if (showState && isSelected && !isCorrect) {
              btnStyle = "border-rose-400 bg-rose-50 text-rose-950";
            } else if (showState && isCorrect) {
              btnStyle = "border-emerald-400 bg-emerald-50/70 text-emerald-950";
            }

            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => onSelectOption(opt.label)}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors",
                  btnStyle
                )}
              >
                <span className="flex items-center gap-2.5">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-navy-50 font-mono text-[11px] font-bold text-navy-600">
                    {opt.label}
                  </span>
                  <span>{opt.text}</span>
                </span>
                {showState && isCorrect && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-label="Benar" />
                )}
                {showState && isSelected && !isCorrect && (
                  <XCircle className="h-4 w-4 shrink-0 text-rose-500" aria-label="Salah" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Mode kunci tersembunyi: jawaban tersimpan, kunci tetap tertutup */}
      {hiddenMode && selectedOption && !revealed && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-accent-200 bg-accent-50/70 px-3.5 py-2.5">
          <p className="text-xs font-semibold text-accent-800">
            Jawaban tersimpan: {selectedOption} — kunci &amp; pembahasan terkunci.
          </p>
          <button type="button" onClick={onReveal} className="btn btn-soft">
            <Eye className="h-3.5 w-3.5" />
            Ungkap Kunci
          </button>
        </div>
      )}

      {selectedOption && item.correctOption && (!hiddenMode || revealed) && (
        <p
          className={cn(
            "mt-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold",
            isCorrectSelected
              ? "bg-emerald-50 text-emerald-800"
              : "bg-rose-50 text-rose-700"
          )}
        >
          {isCorrectSelected
            ? `Benar — Jawaban tepat adalah ${item.correctOption}.`
            : `Belum tepat — Pilihan Anda ${selectedOption}, kunci jawaban yang benar adalah ${item.correctOption}.`}
        </p>
      )}

      {/* Toggle Button for Solution */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-navy-100 pt-3">
        <button
          type="button"
          onClick={onToggleOpen}
          aria-expanded={isOpen}
          className="btn btn-soft"
        >
          {isOpen ? (
            <>
              <ChevronUp className="h-4 w-4" />
              Sembunyikan Cara &amp; Jawaban
            </>
          ) : (
            <>
              {hiddenMode && !revealed ? (
                <Eye className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
              {hiddenMode && !revealed
                ? "Lihat Cara — buka kunci soal ini"
                : "Lihat Cara & Jawaban Lengkap"}
            </>
          )}
        </button>

        {!isOpen && (
          <span className="text-xs text-navy-400">
            {hiddenMode && !revealed
              ? "Membuka langkah berarti mengungkap kunci soal ini"
              : "Klik untuk melihat langkah pengerjaan dan hasil akhir"}
          </span>
        )}
      </div>

      {/* Expandable Full Solution */}
      {isOpen && (
        <div className="mt-4 space-y-4 rounded-2xl border border-navy-100 bg-paper-50 p-4 sm:p-5">
          {item.given && item.given.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wide text-navy-500">
                Diketahui
              </h4>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-navy-700">
                {item.given.map((g, idx) => (
                  <li key={idx}>{g}</li>
                ))}
              </ul>
            </div>
          )}

          {item.asked && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wide text-navy-500">
                Ditanya
              </h4>
              <p className="mt-0.5 text-sm font-medium text-navy-800">{item.asked}</p>
            </div>
          )}

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wide text-navy-500">
              Cara &amp; Langkah Penyelesaian
            </h4>
            <ol className="mt-1.5 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-navy-800">
              {item.steps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
          </div>

          {item.subAnswers && item.subAnswers.length > 0 && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {item.subAnswers.map((sub, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-navy-100 bg-white p-3"
                >
                  <p className="text-xs font-semibold text-navy-600">{sub.part}</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-emerald-700 tabular-nums">
                    {sub.finalAnswer}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5">
            <span className="text-xs font-semibold text-emerald-900">
              Jawaban Akhir Terverifikasi
            </span>
            <span className="font-mono text-sm font-bold text-emerald-900 tabular-nums">
              {item.finalAnswer}
            </span>
          </div>

          {item.note && (
            <p className="text-xs leading-relaxed text-navy-500">
              Catatan: {item.note}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
