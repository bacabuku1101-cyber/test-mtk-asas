import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Eye,
  EyeOff,
  RotateCcw,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import { QUESTION_PACKETS } from "../data/packets";
import { ALL_QUESTIONS } from "../data/allQuestions";
import { DifficultyLevel, PacketCategory, QuestionItem } from "../types/study";
import { RouteDiagramSvg } from "./RouteDiagramSvg";
import { CATEGORY_META, DIFFICULTY_META, cn } from "../lib/design";

interface QuestionBankSectionProps {
  selectedPacketId: string;
  onSelectPacket: (packetId: string) => void;
  quizMode: boolean;
  onToggleQuizMode: () => void;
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
  quizMode,
  onToggleQuizMode,
}: QuestionBankSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<PacketCategory | "all">("all");
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | "ALL">("ALL");
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [expandAll, setExpandAll] = useState(false);

  const visiblePackets = useMemo(() => {
    if (categoryFilter === "all") return QUESTION_PACKETS;
    return QUESTION_PACKETS.filter((p) => p.category === categoryFilter);
  }, [categoryFilter]);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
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
      if (q) {
        const hay = `${item.title} ${item.prompt} ${item.topic} ${item.finalAnswer}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [selectedPacketId, categoryFilter, difficultyFilter, searchQuery]);

  const mcqItems = useMemo(
    () => filteredQuestions.filter((item) => item.options && item.correctOption),
    [filteredQuestions]
  );

  const mcqScore = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const item of mcqItems) {
      const chosen = selectedOptions[item.id];
      if (chosen) {
        answered++;
        if (chosen === item.correctOption) correct++;
      }
    }
    return { answered, correct, total: mcqItems.length };
  }, [mcqItems, selectedOptions]);

  const isSolutionOpen = (id: string) => {
    if (openSolutions[id] !== undefined) return openSolutions[id];
    return expandAll;
  };

  const toggleSolution = (id: string) => {
    setOpenSolutions((prev) => ({
      ...prev,
      [id]: !isSolutionOpen(id),
    }));
  };

  const handleExpandAllToggle = () => {
    const next = !expandAll;
    setExpandAll(next);
    setOpenSolutions({});
  };

  const handleSelectOption = (questionId: string, optionLabel: string) => {
    setSelectedOptions((prev) => ({ ...prev, [questionId]: optionLabel }));
    if (!quizMode) {
      setOpenSolutions((prev) => ({ ...prev, [questionId]: true }));
    }
  };

  const resetProgress = () => {
    setSelectedOptions({});
    setOpenSolutions({});
    setExpandAll(false);
  };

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

          <button
            type="button"
            onClick={onToggleQuizMode}
            className={cn("btn", quizMode ? "btn-ink" : "btn-primary")}
          >
            <Sparkles className="h-4 w-4" />
            {quizMode ? "Mode Latihan: Aktif" : "Aktifkan Mode Latihan"}
          </button>

          {Object.keys(selectedOptions).length > 0 && (
            <button
              type="button"
              onClick={resetProgress}
              className="btn btn-ghost"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Pilihan
            </button>
          )}
        </div>
      </div>

      {/* Quiz mode banner */}
      {quizMode && (
        <div className="flex items-start gap-3 rounded-2xl border border-accent-200 bg-gradient-to-r from-accent-50 to-accent-50/40 p-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="text-sm">
            <p className="font-semibold text-navy-900">Mode Latihan aktif</p>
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
              Skor Pilihan Ganda: {mcqScore.correct}/{mcqScore.total} benar
              <span className="text-navy-400">({mcqScore.answered} dijawab)</span>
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
          <span className="rounded-lg bg-white/70 px-2.5 py-1 text-[11px] font-medium text-navy-500">
            Sumber: {activePacketMeta.sourceFileName}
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
              isOpen={isSolutionOpen(item.id)}
              onToggleOpen={() => toggleSolution(item.id)}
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
  isOpen: boolean;
  onToggleOpen: () => void;
  selectedOption?: string;
  onSelectOption: (option: string) => void;
}

function QuestionCard({
  item,
  isOpen,
  onToggleOpen,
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
            const showState = Boolean(selectedOption);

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

      {selectedOption && item.correctOption && (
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
              <ChevronDown className="h-4 w-4" />
              Lihat Cara &amp; Jawaban Lengkap
            </>
          )}
        </button>

        {!isOpen && (
          <span className="text-xs text-navy-400">
            Klik untuk melihat langkah pengerjaan dan hasil akhir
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
