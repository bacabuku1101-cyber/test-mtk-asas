import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardList,
  FileCheck2,
  GraduationCap,
  LayoutGrid,
  ListChecks,
  Menu,
  Sparkles,
  Timer,
  X,
} from "lucide-react";
import { QUESTION_PACKETS } from "./data/packets";
import { ALL_QUESTIONS } from "./data/allQuestions";
import { PPKN_KISI_KISI } from "./data/ppknData";
import { QuestionBankSection } from "./components/QuestionBankSection";
import { MateriRingkasanSection } from "./components/MateriRingkasanSection";
import { InteractiveCalculators } from "./components/InteractiveCalculators";
import { PpknKisiKisiSection } from "./components/PpknKisiKisiSection";
import { MtkKisiKisiSection } from "./components/MtkKisiKisiSection";
import { ExamSection } from "./components/exam/ExamSection";
import { cn } from "./lib/design";
import {
  loadPractice,
  loadPrefs,
  savePrefs,
  type PracticeMode,
} from "./lib/progressStorage";

type MainTab =
  | "bank-soal"
  | "materi"
  | "kalkulator"
  | "simulasi"
  | "kisi-mtk"
  | "kisi-ppkn";

const NAV_ITEMS: Array<{
  id: MainTab;
  label: string;
  shortLabel: string;
  icon: typeof BookOpen;
}> = [
  { id: "bank-soal", label: "Bank Soal", shortLabel: "Bank", icon: ClipboardList },
  { id: "simulasi", label: "Simulasi ASAS", shortLabel: "Simulasi", icon: Timer },
  { id: "kisi-mtk", label: "Kisi-Kisi MTK", shortLabel: "Kisi MTK", icon: ListChecks },
  { id: "kisi-ppkn", label: "Kisi-Kisi PPKn", shortLabel: "Kisi PPKn", icon: FileCheck2 },
  { id: "materi", label: "Ringkasan Materi", shortLabel: "Materi", icon: BookOpen },
  { id: "kalkulator", label: "Kalkulator", shortLabel: "Kalkulator", icon: Calculator },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>("bank-soal");
  const [selectedPacketId, setSelectedPacketId] = useState<string>(() => {
    const saved = loadPractice()?.filters.packet;
    return saved && QUESTION_PACKETS.some((p) => p.id === saved) ? saved : "all";
  });
  const [practiceMode, setPracticeMode] = useState<PracticeMode>(
    () => loadPrefs()?.practiceMode ?? "instant"
  );
  const [bankSearchSeed, setBankSearchSeed] = useState<string | undefined>(undefined);
  const [bankSubSeed, setBankSubSeed] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Persistensi preferensi mode latihan (key terpisah dari progres bank).
  useEffect(() => {
    savePrefs({ schemaVersion: 1, practiceMode });
  }, [practiceMode]);

  const switchMainTab = (tab: MainTab) => {
    setActiveTab(tab);
    setBankSearchSeed(undefined);
    setBankSubSeed(undefined);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleJumpToPacket = (packetId: string) => {
    setSelectedPacketId(packetId);
    setBankSearchSeed(undefined);
    setBankSubSeed(undefined);
    setActiveTab("bank-soal");
    document
      .getElementById("workspace-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /**
   * Tombol "Latih sub ini" dari halaman Kisi-Kisi MTK:
   * membuka bank soal dengan filter sub NYATA (id baris kisi), bukan
   * pencarian kata umum seperti "permutasi".
   */
  const handleLatihSub = (rowId: string) => {
    setBankSubSeed(rowId);
    setBankSearchSeed(undefined);
    setSelectedPacketId("all");
    setActiveTab("bank-soal");
    setMobileMenuOpen(false);
    document
      .getElementById("workspace-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePrimaryQuizAction = () => {
    if (practiceMode === "hidden") {
      setPracticeMode("instant");
      return;
    }
    setPracticeMode("hidden");
    setActiveTab("bank-soal");
    setBankSearchSeed(undefined);
    setBankSubSeed(undefined);
    document
      .getElementById("workspace-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      {/* ===================== HEADER ===================== */}
      <header className="sticky top-0 z-40 border-b border-navy-100/80 bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Brand */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              switchMainTab("bank-soal");
              setSelectedPacketId("all");
            }}
            className="flex shrink-0 items-center gap-2.5"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent-600 to-navy-800 text-white shadow-glow">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-base font-extrabold tracking-tight text-navy-900">
                ASAS XII Hub
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-navy-400">
                Matematika &amp; PPKn
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 rounded-full bg-navy-50/70 p-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchMainTab(item.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200",
                    isActive
                      ? "bg-white text-navy-900 shadow-soft"
                      : "text-navy-500 hover:text-navy-900"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop primary action + Mobile menu toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handlePrimaryQuizAction}
              className={cn(
                "btn hidden sm:inline-flex",
                practiceMode === "hidden" ? "btn-ink" : "btn-primary"
              )}
            >
              <Sparkles className="h-4 w-4" />
              {practiceMode === "hidden" ? "Mode Latihan Aktif" : "Mulai Latihan"}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileMenuOpen}
              className="btn btn-ghost px-3 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-navy-100 bg-paper px-4 py-3 lg:hidden">
            <nav aria-label="Navigasi mobile" className="grid gap-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => switchMainTab(item.id)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                      isActive
                        ? "bg-accent-50 text-accent-700"
                        : "text-navy-700 hover:bg-navy-50"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={handlePrimaryQuizAction}
                className={cn(
                  "btn mt-1 w-full",
                  practiceMode === "hidden" ? "btn-ink" : "btn-primary"
                )}
              >
                <Sparkles className="h-4 w-4" />
                {practiceMode === "hidden" ? "Mode Latihan Aktif" : "Mulai Latihan"}
              </button>
            </nav>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* ===================== EDITORIAL HERO (Bank Soal home) ===================== */}
        {activeTab === "bank-soal" && (
          <section className="relative overflow-hidden bg-navy-950">
            {/* Ambient decoration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-90"
            >
              <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-accent-600/30 blur-3xl animate-float" />
              <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
              <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
                  backgroundSize: "44px 44px",
                }}
              />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20">
              <span className="kicker">
                <Sparkles className="h-3.5 w-3.5" />
                Portal Belajar Terpadu · Kelas XII
              </span>

              <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-[1.08] tracking-tight text-white [text-wrap:balance] sm:text-5xl">
                Kuasai Matematika &amp; PPKn Kelas XII, dari{" "}
                <span className="bg-gradient-to-r from-accent-300 via-accent-200 to-emerald-300 bg-clip-text text-transparent">
                  Modul hingga Pembahasan
                </span>
                .
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-navy-200 sm:text-base">
                Seluruh 15 dokumen pembelajaran — Bunga Tunggal, Majemuk, Anuitas,
                Kaidah Pencacahan, Permutasi, Kombinasi, Peluang, hingga Kisi-Kisi
                PPKn — dirangkum dalam satu tempat dengan langkah penyelesaian
                terverifikasi dan simulator interaktif.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrimaryQuizAction}
                  className="btn btn-primary px-5 py-3"
                >
                  <Sparkles className="h-4 w-4" />
                  {practiceMode === "hidden"
                    ? "Mode Latihan Aktif"
                    : "Mulai Latihan"}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => switchMainTab("simulasi")}
                  className="btn border border-white/20 bg-white/5 px-5 py-3 text-white backdrop-blur hover:bg-white/10"
                >
                  <Timer className="h-4 w-4" />
                  Mulai Simulasi
                </button>
                <button
                  type="button"
                  onClick={() => switchMainTab("materi")}
                  className="btn border border-white/20 bg-white/5 px-5 py-3 text-white backdrop-blur hover:bg-white/10"
                >
                  <BookOpen className="h-4 w-4" />
                  Jelajahi Materi
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ===================== PROGRESS SUMMARY + QUICK JUMP ===================== */}
        {activeTab === "bank-soal" && (
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            {/* Overlapping stat strip */}
            <div className="-mt-14 grid grid-cols-2 gap-3 sm:-mt-16 lg:grid-cols-4">
              <StatCard
                icon={ClipboardList}
                tint="bg-accent-50"
                iconColor="text-accent-700"
                value={ALL_QUESTIONS.length}
                label="Soal & Studi Kasus"
                delay="0ms"
                onClick={() => handleJumpToPacket("all")}
              />
              <StatCard
                icon={FileCheck2}
                tint="bg-amber-50"
                iconColor="text-amber-700"
                value={PPKN_KISI_KISI.length}
                label="Indikator Kisi-Kisi PPKn"
                delay="80ms"
                onClick={() => switchMainTab("kisi-ppkn")}
              />
              <StatCard
                icon={BookOpen}
                tint="bg-emerald-50"
                iconColor="text-emerald-700"
                value="4 Modul"
                label="Ringkasan Rumus & Konsep"
                delay="160ms"
                onClick={() => switchMainTab("materi")}
              />
              <StatCard
                icon={Calculator}
                tint="bg-indigo-50"
                iconColor="text-indigo-700"
                value="Live"
                label="Simulator Anuitas & Pencacahan"
                delay="240ms"
                onClick={() => switchMainTab("kalkulator")}
              />
            </div>

            {/* Quick packet jump */}
            <div className="mt-6 card p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-navy-500">
                <LayoutGrid className="h-4 w-4" />
                Akses Cepat Per Dokumen / Paket Soal
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleJumpToPacket("all")}
                  className={cn(
                    "chip",
                    selectedPacketId === "all" && "chip-active"
                  )}
                >
                  Semua Paket ({ALL_QUESTIONS.length})
                </button>
                {QUESTION_PACKETS.map((pkt) => (
                  <button
                    key={pkt.id}
                    type="button"
                    onClick={() => handleJumpToPacket(pkt.id)}
                    className={cn(
                      "chip",
                      selectedPacketId === pkt.id && "chip-active"
                    )}
                  >
                    {pkt.shortTitle}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===================== WORKSPACE ===================== */}
        <div
          id="workspace-section"
          className={cn(
            "mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-8 sm:px-6 sm:py-10",
            "pb-28 lg:pb-14"
          )}
        >
          {activeTab === "bank-soal" && (
            <QuestionBankSection
              selectedPacketId={selectedPacketId}
              onSelectPacket={setSelectedPacketId}
              practiceMode={practiceMode}
              onSetPracticeMode={setPracticeMode}
              initialSearch={bankSearchSeed}
              initialSubId={bankSubSeed}
            />
          )}

          {activeTab === "materi" && <MateriRingkasanSection />}

          {activeTab === "kalkulator" && <InteractiveCalculators />}

          {activeTab === "simulasi" && <ExamSection />}

          {activeTab === "kisi-mtk" && (
            <MtkKisiKisiSection onLatihSub={handleLatihSub} />
          )}

          {activeTab === "kisi-ppkn" && <PpknKisiKisiSection />}
        </div>
      </main>

      {/* ===================== MOBILE BOTTOM NAV ===================== */}
      <nav
        aria-label="Navigasi bawah"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-100 bg-paper/95 backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-6">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchMainTab(item.id)}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 px-0.5 py-2.5 text-[10px] font-semibold transition-colors",
                  isActive ? "text-accent-700" : "text-navy-400"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 transition-transform",
                    isActive && "scale-110"
                  )}
                />
                <span className="px-0.5 text-center leading-tight">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <footer className="border-t border-navy-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-navy-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-medium text-navy-700">
            ASAS XII Hub — Materi, LKPD, Bank Soal &amp; Pembahasan Terpadu
          </p>
          <p>
            Matematika Keuangan · Kaidah Pencacahan &amp; Kombinasi · Peluang · PPKn
            Kelas XII
          </p>
        </div>
      </footer>
    </div>
  );
}

function StatCard({
  icon: Icon,
  tint,
  iconColor,
  value,
  label,
  delay,
  onClick,
}: {
  icon: typeof BookOpen;
  tint: string;
  iconColor: string;
  value: number | string;
  label: string;
  delay: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ animationDelay: delay }}
      className="card card-hover group flex flex-col gap-3 p-4 text-left animate-fade-up sm:p-5"
    >
      <span
        className={cn(
          "grid h-10 w-10 place-items-center rounded-xl",
          tint,
          iconColor
        )}
      >
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="font-mono text-2xl font-bold tabular-nums text-navy-900">
          {value}
        </p>
        <p className="mt-0.5 text-xs font-medium text-navy-500">{label}</p>
      </div>
    </button>
  );
}
