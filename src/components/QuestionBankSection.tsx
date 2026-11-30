import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  RotateCcw,
  Search,
  XCircle,
} from 'lucide-react';
import { QUESTION_PACKETS } from '../data/packets';
import { ALL_QUESTIONS } from '../data/allQuestions';
import { DifficultyLevel, PacketCategory, QuestionItem } from '../types/study';
import { RouteDiagramSvg } from './RouteDiagramSvg';

interface QuestionBankSectionProps {
  selectedPacketId: string;
  onSelectPacket: (packetId: string) => void;
  quizMode: boolean;
  onToggleQuizMode: () => void;
}

const CATEGORY_LABELS: Record<PacketCategory | 'all', string> = {
  all: 'Semua Topik',
  keuangan: 'Matematika Keuangan',
  kombinatorik: 'Kombinatorik & Kombinasi',
  peluang: 'Peluang',
  ppkn: 'PPKn Kelas XII',
};

const DIFFICULTY_FILTERS: Array<DifficultyLevel | 'ALL'> = [
  'ALL',
  'LOTS',
  'MOTS',
  'HOTS',
  'Konsep',
];

export function QuestionBankSection({
  selectedPacketId,
  onSelectPacket,
  quizMode,
  onToggleQuizMode,
}: QuestionBankSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<PacketCategory | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | 'ALL'>('ALL');
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [expandAll, setExpandAll] = useState(false);

  const visiblePackets = useMemo(() => {
    if (categoryFilter === 'all') return QUESTION_PACKETS;
    return QUESTION_PACKETS.filter((p) => p.category === categoryFilter);
  }, [categoryFilter]);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_QUESTIONS.filter((item) => {
      if (selectedPacketId !== 'all' && item.packetId !== selectedPacketId) {
        return false;
      }
      if (categoryFilter !== 'all' && item.category !== categoryFilter) {
        return false;
      }
      if (difficultyFilter !== 'ALL' && item.difficulty !== difficultyFilter) {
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
      {/* Toolbar */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Bank Soal &amp; Pembahasan Lengkap
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {filteredQuestions.length} soal ditampilkan dengan langkah penyelesaian dan jawaban akhir terverifikasi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExpandAllToggle}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              {expandAll ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {expandAll ? 'Tutup Semua Cara' : 'Buka Semua Cara'}
            </button>

            <button
              type="button"
              onClick={onToggleQuizMode}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                quizMode
                  ? 'bg-sky-800 text-white hover:bg-sky-900'
                  : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              {quizMode ? 'Mode Latihan: Aktif' : 'Aktifkan Mode Latihan'}
            </button>

            {Object.keys(selectedOptions).length > 0 && (
              <button
                type="button"
                onClick={resetProgress}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Pilihan
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-5 grid gap-3 border-t border-slate-100 pt-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <label htmlFor="search-questions" className="mb-1.5 block text-xs font-medium text-slate-600">
              Cari Soal, Kata Kunci, atau Topik
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="search-questions"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari mis. anuitas, bipatride, kartu bridge, CENDIKIA..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="category-filter" className="mb-1.5 block text-xs font-medium text-slate-600">
              Mata Pelajaran / Topik
            </label>
            <select
              id="category-filter"
              value={categoryFilter}
              onChange={(e) => {
                const nextCat = e.target.value as PacketCategory | 'all';
                setCategoryFilter(nextCat);
                if (nextCat !== 'all') {
                  onSelectPacket('all');
                }
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
            >
              {Object.entries(CATEGORY_LABELS).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="packet-filter" className="mb-1.5 block text-xs font-medium text-slate-600">
              Sumber Dokumen / Paket Soal
            </label>
            <select
              id="packet-filter"
              value={selectedPacketId}
              onChange={(e) => onSelectPacket(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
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

        {/* Difficulty segmented tabs */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
            role="group"
            aria-label="Filter tingkat kesulitan"
          >
            {DIFFICULTY_FILTERS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setDifficultyFilter(lvl)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  difficultyFilter === lvl
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lvl === 'ALL' ? 'Semua Tingkat' : lvl}
              </button>
            ))}
          </div>

          {mcqScore.total > 0 && (
            <div className="text-xs font-medium text-slate-600 tabular-nums">
              Skor Pilihan Ganda: {mcqScore.correct}/{mcqScore.total} benar ({mcqScore.answered} dijawab)
            </div>
          )}
        </div>
      </div>

      {/* Active Packet Context Note */}
      {activePacketMeta && (
        <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900">{activePacketMeta.title}</h3>
            <span className="text-xs text-slate-500">
              Sumber: {activePacketMeta.sourceFileName}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-600">{activePacketMeta.description}</p>
        </div>
      )}

      {/* Question List */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            Tidak ada soal yang cocok dengan filter saat ini.
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Ubah kata kunci pencarian atau pilih "Semua Dokumen" untuk melihat seluruh soal.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCategoryFilter('all');
              setDifficultyFilter('ALL');
              onSelectPacket('all');
            }}
            className="mt-4 rounded-lg bg-sky-800 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-900"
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

  const isCorrectSelected =
    selectedOption && item.correctOption && selectedOption === item.correctOption;

  return (
    <article
      className="rounded-xl border border-slate-200 bg-white p-5 transition-colors"
      aria-labelledby={`q-title-${item.id}`}
    >
      {/* Clean unboxed metadata header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-sky-900 tabular-nums">
            Soal {item.number}
          </span>
          <span aria-hidden="true">·</span>
          <span>{item.topic}</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-slate-700">Tingkat {item.difficulty}</span>
        </div>
        <span className="text-slate-500">{packetName}</span>
      </div>

      <h3
        id={`q-title-${item.id}`}
        className="mt-2 text-base font-bold text-slate-900 sm:text-lg"
      >
        {item.title}
      </h3>

      <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-slate-700">
        {item.prompt}
      </p>

      {item.diagramType === 'graph-aklc' && <RouteDiagramSvg />}

      {/* Interactive MCQ Options if present */}
      {item.options && item.options.length > 0 && (
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {item.options.map((opt) => {
            const isSelected = selectedOption === opt.label;
            const isCorrect = item.correctOption === opt.label;
            const showState = Boolean(selectedOption);

            let btnStyle =
              'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-sky-300 hover:bg-sky-50/50';
            if (showState && isSelected && isCorrect) {
              btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
            } else if (showState && isSelected && !isCorrect) {
              btnStyle = 'border-rose-500 bg-rose-50 text-rose-950';
            } else if (showState && isCorrect) {
              btnStyle = 'border-emerald-500 bg-emerald-50/60 text-emerald-950';
            }

            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => onSelectOption(opt.label)}
                className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${btnStyle}`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-slate-500">
                    {opt.label}.
                  </span>
                  <span>{opt.text}</span>
                </span>
                {showState && isCorrect && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-label="Benar" />
                )}
                {showState && isSelected && !isCorrect && (
                  <XCircle className="h-4 w-4 shrink-0 text-rose-600" aria-label="Salah" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {selectedOption && item.correctOption && (
        <p
          className={`mt-3 text-xs font-semibold ${
            isCorrectSelected ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          {isCorrectSelected
            ? `Benar — Jawaban tepat adalah ${item.correctOption}.`
            : `Belum tepat — Pilihan Anda ${selectedOption}, kunci jawaban yang benar adalah ${item.correctOption}.`}
        </p>
      )}

      {/* Toggle Button for Solution */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <button
          type="button"
          onClick={onToggleOpen}
          aria-expanded={isOpen}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-200 whitespace-nowrap shrink-0"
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
          <span className="text-xs text-slate-500">
            Klik untuk melihat langkah pengerjaan dan hasil akhir
          </span>
        )}
      </div>

      {/* Expandable Full Solution */}
      {isOpen && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
          {item.given && item.given.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-slate-500">Diketahui</h4>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
                {item.given.map((g, idx) => (
                  <li key={idx}>{g}</li>
                ))}
              </ul>
            </div>
          )}

          {item.asked && (
            <div>
              <h4 className="text-xs font-semibold text-slate-500">Ditanya</h4>
              <p className="mt-0.5 text-sm text-slate-800">{item.asked}</p>
            </div>
          )}

          <div>
            <h4 className="text-xs font-semibold text-slate-500">
              Cara &amp; Langkah Penyelesaian
            </h4>
            <ol className="mt-1.5 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-slate-800">
              {item.steps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
          </div>

          {item.subAnswers && item.subAnswers.length > 0 && (
            <div className="grid gap-2.5 pt-1 sm:grid-cols-2">
              {item.subAnswers.map((sub, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-white p-3"
                >
                  <p className="text-xs font-semibold text-slate-600">{sub.part}</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 tabular-nums">
                    {sub.finalAnswer}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5">
            <span className="text-xs font-semibold text-emerald-900">
              Jawaban Akhir Terverifikasi
            </span>
            <span className="font-mono text-sm font-bold text-emerald-900 tabular-nums">
              {item.finalAnswer}
            </span>
          </div>

          {item.note && (
            <p className="text-xs leading-relaxed text-slate-600">
              Catatan: {item.note}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
