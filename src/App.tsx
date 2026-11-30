import { useState } from 'react';
import { BookOpen, Calculator, ClipboardList, FileCheck2 } from 'lucide-react';
import { QUESTION_PACKETS } from './data/packets';
import { ALL_QUESTIONS } from './data/allQuestions';
import { PPKN_KISI_KISI } from './data/ppknData';
import { QuestionBankSection } from './components/QuestionBankSection';
import { MateriRingkasanSection } from './components/MateriRingkasanSection';
import { InteractiveCalculators } from './components/InteractiveCalculators';
import { PpknKisiKisiSection } from './components/PpknKisiKisiSection';

type MainTab = 'bank-soal' | 'materi' | 'kalkulator' | 'kisi-ppkn';

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('bank-soal');
  const [selectedPacketId, setSelectedPacketId] = useState<string>('all');
  const [quizMode, setQuizMode] = useState<boolean>(false);

  const switchMainTab = (tab: MainTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToPacket = (packetId: string) => {
    setSelectedPacketId(packetId);
    setActiveTab('bank-soal');
    document.getElementById('workspace-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrimaryQuizAction = () => {
    setQuizMode((prev) => {
      const next = !prev;
      if (next) {
        setActiveTab('bank-soal');
        document.getElementById('workspace-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single-element Brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('bank-soal');
              setSelectedPacketId('all');
            }}
            className="font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            ASAS XII Hub
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => switchMainTab('bank-soal')}
              className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'bank-soal'
                  ? 'border-sky-800 text-slate-950 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Bank Soal
            </button>
            <button
              type="button"
              onClick={() => switchMainTab('materi')}
              className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'materi'
                  ? 'border-sky-800 text-slate-950 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Ringkasan Materi
            </button>
            <button
              type="button"
              onClick={() => switchMainTab('kalkulator')}
              className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'kalkulator'
                  ? 'border-sky-800 text-slate-950 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Kalkulator
            </button>
            <button
              type="button"
              onClick={() => switchMainTab('kisi-ppkn')}
              className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'kisi-ppkn'
                  ? 'border-sky-800 text-slate-950 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Kisi-Kisi PPKn
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handlePrimaryQuizAction}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                quizMode
                  ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-sky-800 text-white hover:bg-sky-900'
              }`}
            >
              {quizMode ? 'Mode Latihan Aktif' : 'Mulai Latihan'}
            </button>
          </div>
        </div>

        {/* Mobile Tab Strip */}
        <div className="flex items-center gap-1 overflow-x-auto border-t border-slate-100 px-4 py-1.5 md:hidden">
          {[
            { id: 'bank-soal' as MainTab, label: 'Bank Soal' },
            { id: 'materi' as MainTab, label: 'Materi' },
            { id: 'kalkulator' as MainTab, label: 'Kalkulator' },
            { id: 'kisi-ppkn' as MainTab, label: 'Kisi PPKn' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => switchMainTab(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-sky-800 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <main id="top" className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 space-y-8">
        {/* Hero Overview & 4-Column Summary Strip */}
        {activeTab === 'bank-soal' && (
          <section className="space-y-6" aria-label="Ringkasan portal pembelajaran">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold text-sky-900">
                    Portal Belajar Terpadu · Matematika &amp; PPKn Kelas XII
                  </p>
                  <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl [text-wrap:balance]">
                    Semua Modul, LKPD, dan Kisi-Kisi Lengkap dengan Cara &amp; Jawaban
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                    Seluruh 15 dokumen pembelajaran—mulai dari Bunga Tunggal, Majemuk, Anuitas, Kaidah Pencacahan, Permutasi, Kombinasi, Peluang, Drill Peluang, Latihan Peluang XII, Persiapan ASAS Gabungan, hingga Modul &amp; Kisi-Kisi PPKn—dirangkum dalam satu tempat beserta langkah penyelesaian terverifikasi.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                  <button
                    type="button"
                    onClick={() => handleJumpToPacket('all')}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition-colors hover:border-sky-300 hover:bg-sky-50/60"
                  >
                    <ClipboardList className="h-5 w-5 text-sky-800" />
                    <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {ALL_QUESTIONS.length}
                    </p>
                    <p className="text-xs font-medium text-slate-600">
                      Soal &amp; Studi Kasus Lengkap
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => switchMainTab('kisi-ppkn')}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition-colors hover:border-sky-300 hover:bg-sky-50/60"
                  >
                    <FileCheck2 className="h-5 w-5 text-sky-800" />
                    <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {PPKN_KISI_KISI.length}
                    </p>
                    <p className="text-xs font-medium text-slate-600">
                      Indikator Kisi-Kisi PPKn
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => switchMainTab('materi')}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition-colors hover:border-sky-300 hover:bg-sky-50/60"
                  >
                    <BookOpen className="h-5 w-5 text-sky-800" />
                    <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      4 Modul
                    </p>
                    <p className="text-xs font-medium text-slate-600">
                      Ringkasan Rumus &amp; Konsep
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => switchMainTab('kalkulator')}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition-colors hover:border-sky-300 hover:bg-sky-50/60"
                  >
                    <Calculator className="h-5 w-5 text-sky-800" />
                    <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      Live
                    </p>
                    <p className="text-xs font-medium text-slate-600">
                      Simulator Anuitas &amp; Pencacahan
                    </p>
                  </button>
                </div>
              </div>

              {/* Quick Packet Jump Strip */}
              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="mb-2.5 text-xs font-semibold text-slate-500">
                  Akses Cepat Per Dokumen / Paket Soal:
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleJumpToPacket('all')}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selectedPacketId === 'all'
                        ? 'border-sky-800 bg-sky-800 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Semua Paket ({ALL_QUESTIONS.length})
                  </button>
                  {QUESTION_PACKETS.map((pkt) => (
                    <button
                      key={pkt.id}
                      type="button"
                      onClick={() => handleJumpToPacket(pkt.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        selectedPacketId === pkt.id
                          ? 'border-sky-800 bg-sky-800 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {pkt.shortTitle}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Active Section */}
        <div id="workspace-section" className="scroll-mt-20">
          {activeTab === 'bank-soal' && (
            <QuestionBankSection
              selectedPacketId={selectedPacketId}
              onSelectPacket={setSelectedPacketId}
              quizMode={quizMode}
              onToggleQuizMode={() => setQuizMode((v) => !v)}
            />
          )}

          {activeTab === 'materi' && <MateriRingkasanSection />}

          {activeTab === 'kalkulator' && <InteractiveCalculators />}

          {activeTab === 'kisi-ppkn' && <PpknKisiKisiSection />}
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>ASAS XII Hub — Materi, LKPD, Bank Soal &amp; Pembahasan Terpadu</p>
          <p>Matematika Keuangan · Kaidah Pencacahan &amp; Kombinasi · Peluang · PPKn Kelas XII</p>
        </div>
      </footer>
    </div>
  );
}
