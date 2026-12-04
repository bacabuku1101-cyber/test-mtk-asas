import { useState } from "react";
import { BookOpen, FileText, FlaskConical, Sigma, Target } from "lucide-react";
import {
  BUDI_ANUITAS_SCHEDULE,
  BUDI_FIVE_YEAR_SCHEDULE,
  KEUANGAN_COMPARISON_ROWS,
  KOMBINATORIK_FORMULAS,
  PELUANG_FORMULAS,
  PELUANG_KEY_TERMS,
  PELUANG_WORKED_EXAMPLES,
} from "../data/materiMatematika";
import {
  PPKN_DPD_TABLE,
  PPKN_LEMBAGA_TABLE,
  PPKN_URUSAN_ABSOLUT,
} from "../data/ppknData";
import { QUESTION_PACKETS } from "../data/packets";
import { PDF_BY_MATERI, PDF_BY_PACKET, pdfHref } from "../data/pdfSources";
import { cn } from "../lib/design";
import type { PacketCategory } from "../types/study";

type SubjectTab = "keuangan" | "kombinatorik" | "peluang" | "ppkn";

const SUBJECT_TABS: Array<{
  id: SubjectTab;
  label: string;
  icon: typeof BookOpen;
}> = [
  { id: "keuangan", label: "Matematika Keuangan", icon: FlaskConical },
  { id: "kombinatorik", label: "Kombinatorik & Kombinasi", icon: Sigma },
  { id: "peluang", label: "Peluang Kejadian", icon: Target },
  { id: "ppkn", label: "PPKn Kelas XII", icon: BookOpen },
];

export function MateriRingkasanSection() {
  const [activeSubject, setActiveSubject] = useState<SubjectTab>("keuangan");

  return (
    <section className="space-y-6" aria-label="Ringkasan Materi Lengkap">
      {/* Section header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
            <BookOpen className="h-3.5 w-3.5" />
            Ringkasan Materi
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Konsep Inti &amp; Rumus Wajib Kelas XII
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-500">
            Seluruh materi dari modul Anuitas, Kombinasi, Peluang, dan PPKn Kelas XII
            tersusun sistematis — lengkap dengan rumus, ilustrasi, dan tabel perbandingan.
          </p>
        </div>

        <div className="seg self-start" role="tablist" aria-label="Pilih mata pelajaran materi">
          {SUBJECT_TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeSubject === tab.id}
                onClick={() => setActiveSubject(tab.id)}
                className={cn("seg-btn inline-flex items-center gap-1.5", activeSubject === tab.id && "seg-active")}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">
                  {tab.id === "keuangan"
                    ? "Keuangan"
                    : tab.id === "kombinatorik"
                    ? "Kombinatorik"
                    : tab.id === "peluang"
                    ? "Peluang"
                    : "PPKn"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <PdfSourceStrip subject={activeSubject} />

      {activeSubject === "keuangan" && <MateriKeuangan />}
      {activeSubject === "kombinatorik" && <MateriKombinatorik />}
      {activeSubject === "peluang" && <MateriPeluang />}
      {activeSubject === "ppkn" && <MateriPpkn />}
    </section>
  );
}

/** Deretan tautan PDF sumber yang relevan dengan mata pelajaran aktif. */
function PdfSourceStrip({ subject }: { subject: SubjectTab }) {
  const entries: Array<{ file: string; label: string }> = QUESTION_PACKETS.filter(
    (p) => p.category === (subject as PacketCategory)
  )
    .map((p) => PDF_BY_PACKET[p.id])
    .filter((e): e is { file: string; label: string } => Boolean(e));

  if (subject === "keuangan" && PDF_BY_MATERI["materi-anuitas"]) {
    entries.unshift(PDF_BY_MATERI["materi-anuitas"]);
  }

  if (entries.length === 0) return null;

  return (
    <div className="card p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-navy-500">
          <FileText className="h-3.5 w-3.5" />
          Dokumen Sumber
        </span>
        {entries.map((e) => (
          <a
            key={e.file}
            href={pdfHref(e.file)}
            target="_blank"
            rel="noopener noreferrer"
            className="chip hover:border-accent hover:text-accent-700"
          >
            {e.label}
          </a>
        ))}
      </div>
    </div>
  );
}

function ConceptCard({
  title,
  children,
  accent,
}: {
  title: string;
  children: React.ReactNode;
  accent: string;
}) {
  return (
    <div className="card relative overflow-hidden p-5">
      <span className={cn("absolute inset-x-0 top-0 h-1", accent)} aria-hidden="true" />
      <h3 className="mt-1 text-base font-bold text-navy-900">{title}</h3>
      <div className="mt-2 space-y-3">{children}</div>
    </div>
  );
}

function FormulaBlock({ formula }: { formula: string }) {
  return (
    <p className="rounded-xl bg-navy-50 px-3 py-2.5 font-mono text-xs font-semibold text-accent-700">
      {formula}
    </p>
  );
}

function TableShell({
  caption,
  head,
  children,
}: {
  caption: string;
  head: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="card overflow-hidden p-0">
      <div className="border-b border-navy-100 bg-navy-50/70 px-5 py-3">
        <h3 className="text-sm font-bold text-navy-900">{caption}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-navy-100 text-xs text-navy-500">
            <tr>
              {head.map((h) => (
                <th key={h} className="px-5 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          {children}
        </table>
      </div>
    </div>
  );
}

function MateriKeuangan() {
  return (
    <div className="space-y-6">
      {/* 3 Concept Cards */}
      <div className="grid gap-4 lg:grid-cols-3">
        <ConceptCard title="A. Bunga Tunggal (Simple Interest)" accent="bg-accent">
          <p className="text-sm leading-relaxed text-navy-700">
            Bunga yang dihitung <strong>hanya dari modal awal saja</strong> selama periode
            investasi atau pinjaman. Besarnya bunga tiap periode selalu konstan.
          </p>
          <FormulaBlock formula="B = M₀ × i × n   |   Mₙ = M₀(1 + i · n)" />
          <p className="text-xs text-navy-500">
            Ilustrasi: Menyewa sepeda Rp10.000/hari. Mau 1 hari, 3 hari, atau 10 hari, biaya
            sewanya tetap konstan Rp10.000 setiap harinya.
          </p>
        </ConceptCard>

        <ConceptCard title="B. Bunga Majemuk (Compound Interest)" accent="bg-accent">
          <p className="text-sm leading-relaxed text-navy-700">
            Bunga yang dihitung dari <strong>modal awal plus akumulasi bunga periode
            sebelumnya</strong> (bunga berbunga). Besarnya bunga terus membesar secara
            eksponensial.
          </p>
          <FormulaBlock formula="Mₙ = M₀(1 + i)ⁿ   |   B = Mₙ − M₀" />
          <p className="text-xs text-navy-500">
            Ilustrasi: 1 kelinci beranak jadi 2, bulan depan keduanya beranak jadi 4, lalu 8,
            dan seterusnya. Bunga ikut menghasilkan bunga baru.
          </p>
        </ConceptCard>

        <ConceptCard title="C. Anuitas (Annuity)" accent="bg-accent">
          <p className="text-sm leading-relaxed text-navy-700">
            Rangkaian pembayaran atau penerimaan uang dengan <strong>jumlah yang sama
            besar</strong> tiap periode. Setiap cicilan terdiri atas <strong>Angsuran Pokok
            (aₖ)</strong> dan <strong>Bunga (bₖ)</strong>.
          </p>
          <FormulaBlock formula="A = M × [i / (1 − (1 + i)⁻ⁿ)]   |   aₖ = a₁(1 + i)ᵏ⁻¹" />
          <p className="text-xs text-navy-500">
            Pola: Bunga (bₖ) makin lama makin kecil, sedangkan Angsuran Pokok (aₖ) makin lama
            makin besar agar total A tetap.
          </p>
        </ConceptCard>
      </div>

      {/* Tabel Perbedaan */}
      <TableShell
        caption="Tabel Perbedaan Tiga Sistem Bunga"
        head={["Fitur / Parameter", "Bunga Tunggal", "Bunga Majemuk", "Anuitas"]}
      >
        <tbody className="divide-y divide-navy-100">
          {KEUANGAN_COMPARISON_ROWS.map((row) => (
            <tr key={row.parameter}>
              <td className="px-5 py-3 font-semibold text-navy-900">{row.parameter}</td>
              <td className="px-5 py-3 text-navy-700">{row.tunggal}</td>
              <td className="px-5 py-3 text-navy-700">{row.majemuk}</td>
              <td className="px-5 py-3 text-navy-700">{row.anuitas}</td>
            </tr>
          ))}
        </tbody>
      </TableShell>

      {/* Simulasi Kasus Budi & Ilustrasi Stik PS */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card min-w-0 space-y-3 p-5">
          <h3 className="text-base font-bold text-navy-900">
            Simulasi Kasus Nyata: Budi (Rp10.000.000 · 10%/tahun · 3 tahun)
          </h3>
          <ul className="space-y-2 text-sm text-navy-700">
            <li>
              <strong>1. Bunga Tunggal:</strong> Bunga tetap Rp1.000.000/tahun → Total
              pengembalian{" "}
              <span className="font-mono font-semibold text-navy-900">Rp13.000.000</span>.
            </li>
            <li>
              <strong>2. Bunga Majemuk:</strong> Tahun 1 (Rp11 jt) → Tahun 2 (Rp12,1 jt) →
              Tahun 3{" "}
              <span className="font-mono font-semibold text-navy-900">Rp13.310.000</span>.
            </li>
            <li>
              <strong>3. Anuitas:</strong> Cicilan tetap A = Rp4.021.148/tahun → Total
              pengembalian{" "}
              <span className="font-mono font-semibold text-emerald-700">Rp12.063.444</span>{" "}
              (paling kecil karena utang pokok langsung dicicil tiap tahun!).
            </li>
          </ul>
          <div className="overflow-hidden rounded-xl border border-navy-100">
            <div className="overflow-x-auto">
            <table className="w-full text-left text-xs tabular-nums">
              <thead className="bg-navy-50 text-navy-600">
                <tr>
                  <th className="px-3 py-2">Tahun</th>
                  <th className="px-3 py-2">Anuitas</th>
                  <th className="px-3 py-2">Bunga</th>
                  <th className="px-3 py-2">Pokok</th>
                  <th className="px-3 py-2">Sisa Utang</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100 font-mono">
                {BUDI_ANUITAS_SCHEDULE.map((r) => (
                  <tr key={r.tahun}>
                    <td className="px-3 py-2">{r.tahun}</td>
                    <td className="px-3 py-2">{r.anuitas}</td>
                    <td className="px-3 py-2">{r.bunga}</td>
                    <td className="px-3 py-2">{r.pokok}</td>
                    <td className="px-3 py-2 font-semibold">{r.sisa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </div>

        <div className="card min-w-0 space-y-3 p-5">
          <h3 className="text-base font-bold text-navy-900">
            Ilustrasi Sederhana: &quot;Sewa PS + Nyicil Beli Stik&quot;
          </h3>
          <p className="text-sm text-navy-700">
            Budi beli Stik PS Rp100.000 dengan bayar tetap Rp40.000/minggu (Anuitas) dan biaya
            sewa PS (bunga) 10% dari sisa utang:
          </p>
          <ul className="space-y-1.5 text-sm text-navy-700 tabular-nums">
            <li>
              <strong>Minggu 1:</strong> Sewa Rp10.000 + Pokok Rp30.000 → Sisa utang Rp70.000
            </li>
            <li>
              <strong>Minggu 2:</strong> Sewa Rp7.000 + Pokok Rp33.000 → Sisa utang Rp37.000
            </li>
            <li>
              <strong>Minggu 3:</strong> Sewa ≈Rp3.000 + Pokok Rp37.000 → Sisa Rp0 (Lunas)
            </li>
          </ul>
          <div className="border-t border-navy-100 pt-3">
            <h4 className="text-xs font-bold text-navy-900">
              Cuplikan Pinjaman Bank Rp60 Juta · 1%/bln · 60 Bulan (A = Rp1.334.667)
            </h4>
            <div className="mt-2 overflow-hidden rounded-xl border border-navy-100">
              <div className="overflow-x-auto">
              <table className="w-full text-left text-xs tabular-nums">
                <thead className="bg-navy-50 text-navy-600">
                  <tr>
                    <th className="px-3 py-1.5">Bln</th>
                    <th className="px-3 py-1.5">Bunga (bₖ)</th>
                    <th className="px-3 py-1.5">Angsuran (aₖ)</th>
                    <th className="px-3 py-1.5">Sisa Utang</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-100 font-mono">
                  {BUDI_FIVE_YEAR_SCHEDULE.map((r) => (
                    <tr key={r.bulan}>
                      <td className="px-3 py-1.5">{r.bulan}</td>
                      <td className="px-3 py-1.5">{r.bunga}</td>
                      <td className="px-3 py-1.5">{r.angsuran}</td>
                      <td className="px-3 py-1.5">{r.sisa}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MateriKombinatorik() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {KOMBINATORIK_FORMULAS.map((f) => (
          <ConceptCard key={f.nama} title={f.nama} accent="bg-indigo-500">
            <FormulaBlock formula={f.rumus} />
            <p className="text-sm text-navy-700">{f.syarat}</p>
            <p className="text-xs text-navy-500">Contoh: {f.contoh}</p>
          </ConceptCard>
        ))}
      </div>

      <div className="card p-5">
        <h3 className="text-base font-bold text-navy-900">
          Prinsip Utama Perbedaan: Permutasi vs Kombinasi
        </h3>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-navy-100 bg-navy-50/60 p-4">
            <p className="text-sm font-bold text-navy-900">Permutasi (AB ≠ BA)</p>
            <p className="mt-1 text-sm text-navy-700">
              Urutan sangat diperhatikan. Dipakai untuk struktur jabatan (Ketua, Sekretaris,
              Bendahara), peringkat juara, kode PIN, atau nomor polisi.
            </p>
          </div>
          <div className="rounded-xl border border-navy-100 bg-navy-50/60 p-4">
            <p className="text-sm font-bold text-navy-900">Kombinasi (AB = BA)</p>
            <p className="mt-1 text-sm text-navy-700">
              Urutan sama sekali tidak diperhatikan. Dipakai untuk pengambilan sampel bola
              sekaligus, jabat tangan, atau pemilihan kelompok/delegasi setara.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MateriPeluang() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PELUANG_FORMULAS.map((item) => (
          <ConceptCard key={item.nama} title={item.nama} accent="bg-emerald-500">
            <FormulaBlock formula={item.rumus} />
            <p className="text-sm leading-relaxed text-navy-700">{item.catatan}</p>
          </ConceptCard>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card space-y-3 p-5">
          <h3 className="text-base font-bold text-navy-900">Istilah Dasar &amp; Jenis Kejadian</h3>
          <div className="space-y-2.5">
            {PELUANG_KEY_TERMS.map((term) => (
              <div key={term.istilah} className="rounded-xl bg-navy-50/60 p-3">
                <p className="text-sm font-semibold text-navy-900">{term.istilah}</p>
                <p className="mt-0.5 text-sm text-navy-700">{term.definisi}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card space-y-3 p-5">
          <h3 className="text-base font-bold text-navy-900">Contoh Aplikasi Langsung (Modul Peluang)</h3>
          <div className="space-y-2.5">
            {PELUANG_WORKED_EXAMPLES.map((ex) => (
              <div key={ex.judul} className="rounded-xl border border-navy-100 bg-navy-50/60 p-3.5">
                <p className="text-sm font-bold text-navy-900">{ex.judul}</p>
                <p className="mt-1 text-xs text-navy-600">{ex.soal}</p>
                <p className="mt-1.5 font-mono text-xs font-semibold text-emerald-700">
                  {ex.langkah}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MateriPpkn() {
  return (
    <div className="space-y-6">
      {/* Bagian I: DPD & Perppu & Impeachment */}
      <div className="card space-y-4 p-5">
        <h3 className="text-base font-bold text-navy-900">
          1. Lembaga Perwakilan (DPR, DPD, MPR) &amp; Wewenang DPD
        </h3>
        <p className="text-sm leading-relaxed text-navy-700">
          DPD merupakan wakil dari setiap provinsi yang dipilih langsung melalui pemilu dan
          menjadi bagian keanggotaan MPR. Meski berwenang mengajukan dan ikut membahas RUU
          terkait daerah, <strong>keputusan akhir persetujuan dan pengesahan RUU menjadi UU
          tetap berada di tangan DPR bersama Presiden</strong>.
        </p>
        <div className="overflow-x-auto rounded-xl border border-navy-100">
          <table className="w-full text-left text-xs">
            <thead className="bg-navy-50 text-navy-600">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Fungsi / Kategori</th>
                <th className="px-4 py-2.5 font-semibold">Wewenang Spesifik DPD</th>
                <th className="px-4 py-2.5 font-semibold">Dampak terhadap Otonomi Daerah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100 text-sm">
              {PPKN_DPD_TABLE.map((row) => (
                <tr key={row.fungsi}>
                  <td className="px-4 py-3 font-semibold text-navy-900">{row.fungsi}</td>
                  <td className="px-4 py-3 text-navy-700">{row.wewenang}</td>
                  <td className="px-4 py-3 text-navy-700">{row.dampak}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Eksekutif: Perppu & Impeachment */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card space-y-2.5 p-5">
          <h3 className="text-base font-bold text-navy-900">
            2. Penetapan Perppu (Pasal 22 UUD 1945) &amp; Sistem Presidensial
          </h3>
          <p className="text-sm text-navy-700">
            Presiden sebagai kepala negara dan kepala pemerintahan tidak bertanggung jawab
            kepada DPR sehingga <strong>tidak dapat dijatuhkan melalui mosi tidak percaya</strong>.
          </p>
          <ol className="list-decimal space-y-1 pl-5 text-sm text-navy-700">
            <li>Presiden menetapkan Perppu dalam keadaan &quot;kegentingan yang memaksa&quot;.</li>
            <li>Wajib diajukan ke DPR pada masa persidangan berikutnya.</li>
            <li>Jika DPR menyetujui, Perppu diundangkan menjadi Undang-Undang.</li>
            <li>Jika DPR menolak, Perppu wajib dicabut dan dinyatakan tidak berlaku.</li>
          </ol>
        </div>

        <div className="card space-y-2.5 p-5">
          <h3 className="text-base font-bold text-navy-900">
            3. Prosedur Impeachment Presiden (Pasal 7A &amp; 7B)
          </h3>
          <ol className="list-decimal space-y-1 pl-5 text-sm text-navy-700">
            <li>
              <strong>Pengajuan Pendapat DPR:</strong> Disetujui min. 2/3 anggota hadir dalam
              sidang yang dihadiri min. 2/3 jumlah anggota DPR.
            </li>
            <li>
              <strong>Pemeriksaan &amp; Putusan MK:</strong> MK wajib memutus paling lambat{" "}
              <strong>90 hari</strong> setelah permohonan dicatat.
            </li>
            <li>
              <strong>Sidang Paripurna DPR:</strong> Jika terbukti, DPR meneruskan usul
              pemberhentian ke MPR.
            </li>
            <li>
              <strong>Keputusan Akhir MPR:</strong> Sidang paling lambat <strong>30 hari</strong>{" "}
              sejak usul diterima, dihadiri min. 3/4 anggota, disetujui min. 2/3 yang hadir.
            </li>
          </ol>
        </div>
      </div>

      {/* MA, MK, KY, BPK */}
      <TableShell
        caption="4. Lembaga Judisial (MA, MK, KY) & Pengawas Keuangan (BPK)"
        head={["Lembaga", "Pasal", "Wewenang Utama", "Fokus Uji / Pengawasan"]}
      >
        <tbody className="divide-y divide-navy-100 text-sm">
          {PPKN_LEMBAGA_TABLE.map((row) => (
            <tr key={row.lembaga}>
              <td className="px-4 py-3 font-semibold text-navy-900">{row.lembaga}</td>
              <td className="px-4 py-3 font-mono text-xs text-accent-700">{row.pasal}</td>
              <td className="px-4 py-3 text-navy-700">{row.wewenang}</td>
              <td className="px-4 py-3 text-navy-700">{row.fokus}</td>
            </tr>
          ))}
        </tbody>
      </TableShell>

      {/* 6 Urusan Absolut & Hak/Kewajiban */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card space-y-3 p-5">
          <h3 className="text-base font-bold text-navy-900">
            5. 6 Urusan Pemerintahan Absolut (Mutlak Pusat)
          </h3>
          <div className="space-y-2 text-sm">
            {PPKN_URUSAN_ABSOLUT.map((u) => (
              <div key={u.bidang} className="rounded-xl bg-navy-50/60 p-3">
                <p className="font-semibold text-navy-900">{u.bidang}</p>
                <p className="mt-0.5 text-navy-700">{u.penjelasan}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card space-y-2.5 p-5">
            <h3 className="text-base font-bold text-navy-900">
              6. Derogable vs Non-Derogable Rights (HAM)
            </h3>
            <p className="text-sm text-navy-700">
              <strong>Derogable Rights (Pasal 28J ayat 2):</strong> Hak yang dapat dibatasi
              undang-undang demi ketertiban umum dan hak orang lain (misal jam malam/pembatasan
              berkumpul saat bencana darurat).
            </p>
            <p className="text-sm text-navy-700">
              <strong>Non-Derogable Rights (Pasal 28I ayat 1):</strong> Hak mutlak yang tidak
              dapat dikurangi dalam keadaan apa pun: hak hidup, tidak disiksa, kemerdekaan
              pikiran &amp; hati nurani, beragama, tidak diperbudak, diakui sebagai pribadi di
              hadapan hukum, dan tidak dituntut hukum berlaku surut.
            </p>
          </div>

          <div className="card space-y-2.5 p-5">
            <h3 className="text-base font-bold text-navy-900">
              7. Asas Kewarganegaraan &amp; Pengamalan Pancasila
            </h3>
            <p className="text-sm text-navy-700">
              <strong>Bipatride:</strong> Anak orang tua berasas <em>Ius Sanguinis</em> lahir di
              negara berasas <em>Ius Soli</em> otomatis memperoleh dwi kewarganegaraan.
            </p>
            <p className="text-sm text-navy-700">
              <strong>4 Batas Hak Milik Sila ke-5:</strong> Tidak untuk usaha pemerasan, tidak
              untuk pemborosan, tidak untuk gaya hidup mewah, dan tidak merugikan kepentingan
              umum.
            </p>
            <p className="text-sm text-navy-700">
              <strong>Generasi Solutif:</strong> Verifikasi hoaks berbasis data, sikap Berdikari,
              mengutamakan musyawarah mufakat (menolak politik uang), menjaga kebebasan pers,
              kritis pada anggaran sambil taat pajak, mendahulukan gotong royong, dan menolak
              diskriminasi di sekolah.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
