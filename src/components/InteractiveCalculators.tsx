import { useMemo, useState } from 'react';
import {
  calculateAnnuity,
  calculateCompoundInterest,
  calculateSimpleInterest,
  circularPermutation,
  combination,
  factorial,
  formatNumberID,
  formatRupiah,
  permutation,
  permutationWithRepeats,
} from '../utils/mathEngine';

const FINANCE_PRESETS = [
  {
    id: 'budi-3th',
    label: 'Kasus Budi (Rp10 Jt · 10% · 3 Thn)',
    principal: 10_000_000,
    rate: 10,
    periods: 3,
    unit: 'tahun',
  },
  {
    id: 'budi-5th',
    label: 'Pinjaman Bank 5 Thn (Rp60 Jt · 1% · 60 Bln)',
    principal: 60_000_000,
    rate: 1,
    periods: 60,
    unit: 'bulan',
  },
  {
    id: 'annisa-6bln',
    label: 'LKPD Annisa (Rp3 Jt · 1,5% · 6 Bln)',
    principal: 3_000_000,
    rate: 1.5,
    periods: 6,
    unit: 'bulan',
  },
  {
    id: 'lk9-4th',
    label: 'LKS No.9 (Rp40 Jt · 8% · 4 Thn)',
    principal: 40_000_000,
    rate: 8,
    periods: 4,
    unit: 'tahun',
  },
];

export function InteractiveCalculators() {
  // Finance state
  const [principal, setPrincipal] = useState<number>(10_000_000);
  const [rate, setRate] = useState<number>(10);
  const [periods, setPeriods] = useState<number>(3);
  const [unitLabel, setUnitLabel] = useState<string>('tahun');
  const [showAllSchedule, setShowAllSchedule] = useState<boolean>(false);

  // Combinatorics state
  const [nVal, setNVal] = useState<number>(8);
  const [rVal, setRVal] = useState<number>(3);
  const [wordInput, setWordInput] = useState<string>('MATEMATIKA');

  const safePrincipal = Math.max(100_000, Number.isFinite(principal) ? principal : 100_000);
  const safeRate = Math.max(0.1, Math.min(50, Number.isFinite(rate) ? rate : 1));
  const safePeriods = Math.max(1, Math.min(120, Math.round(Number.isFinite(periods) ? periods : 1)));

  const simpleRes = useMemo(
    () => calculateSimpleInterest(safePrincipal, safeRate, safePeriods),
    [safePrincipal, safeRate, safePeriods]
  );
  const compoundRes = useMemo(
    () => calculateCompoundInterest(safePrincipal, safeRate, safePeriods),
    [safePrincipal, safeRate, safePeriods]
  );
  const annuityRes = useMemo(
    () => calculateAnnuity(safePrincipal, safeRate, safePeriods),
    [safePrincipal, safeRate, safePeriods]
  );

  // Chart SVG coordinates
  const chartPoints = useMemo(() => {
    const maxVal = Math.max(
      compoundRes.finalAmount,
      simpleRes.finalAmount,
      annuityRes.totalPayment,
      safePrincipal
    );
    const w = 560;
    const h = 210;
    const padX = 48;
    const padY = 20;
    const usableW = w - padX - 20;
    const usableH = h - padY - 28;

    const toX = (p: number) =>
      padX + (safePeriods === 0 ? 0 : (p / safePeriods) * usableW);
    const toY = (val: number) => padY + usableH - (val / maxVal) * usableH;

    const simplePts = [
      `${toX(0)},${toY(safePrincipal)}`,
      ...simpleRes.schedule.map((row) => `${toX(row.period)},${toY(row.totalBalance)}`),
    ].join(' ');

    const compoundPts = [
      `${toX(0)},${toY(safePrincipal)}`,
      ...compoundRes.schedule.map((row) => `${toX(row.period)},${toY(row.closingBalance)}`),
    ].join(' ');

    const annuityCumulativePts = [
      `${toX(0)},${toY(0)}`,
      ...annuityRes.schedule.map(
        (row) => `${toX(row.period)},${toY(annuityRes.annuityPayment * row.period)}`
      ),
    ].join(' ');

    return {
      w,
      h,
      padX,
      padY,
      usableW,
      usableH,
      maxVal,
      toX,
      toY,
      simplePts,
      compoundPts,
      annuityCumulativePts,
    };
  }, [simpleRes, compoundRes, annuityRes, safePrincipal, safePeriods]);

  // Combinatorics computation
  const safeN = Math.max(1, Math.min(15, Math.round(Number.isFinite(nVal) ? nVal : 1)));
  const safeR = Math.max(0, Math.min(safeN, Math.round(Number.isFinite(rVal) ? rVal : 0)));

  const permVal = useMemo(() => permutation(safeN, safeR), [safeN, safeR]);
  const combVal = useMemo(() => combination(safeN, safeR), [safeN, safeR]);
  const siklisVal = useMemo(() => circularPermutation(safeN), [safeN]);

  const wordAnalysis = useMemo(() => {
    const cleaned = wordInput.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 14);
    if (!cleaned) {
      return { cleaned: '', total: 0, counts: [] as Array<[string, number]>, result: 0 };
    }
    const map = new Map<string, number>();
    for (const ch of cleaned) {
      map.set(ch, (map.get(ch) ?? 0) + 1);
    }
    const counts = Array.from(map.entries());
    const repeatCounts = counts.map(([, c]) => c).filter((c) => c > 1);
    const result = permutationWithRepeats(cleaned.length, repeatCounts);
    return { cleaned, total: cleaned.length, counts, result };
  }, [wordInput]);

  const displayedSchedule = showAllSchedule
    ? annuityRes.schedule
    : annuityRes.schedule.slice(0, 12);

  return (
    <div className="space-y-8">
      {/* Simulator 1: Matematika Keuangan (Two-Zone Sandbox) */}
      <section
        className="rounded-xl border border-slate-200 bg-white p-6"
        aria-labelledby="sim-keuangan-title"
      >
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="sim-keuangan-title" className="text-xl font-bold text-slate-900">
              Simulator Perbandingan: Bunga Tunggal, Majemuk &amp; Anuitas
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Ubah modal, suku bunga, atau tenor untuk melihat perbedaan total pembayaran dan jadwal angsuran per periode.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FINANCE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setPrincipal(preset.principal);
                  setRate(preset.rate);
                  setPeriods(preset.periods);
                  setUnitLabel(preset.unit);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900 whitespace-nowrap shrink-0"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Control Deck (Left 4 cols) */}
          <div className="space-y-4 lg:col-span-4">
            <div>
              <label htmlFor="calc-principal" className="block text-xs font-semibold text-slate-700">
                Modal / Pinjaman Awal (Rp)
              </label>
              <input
                id="calc-principal"
                type="number"
                min={100000}
                step={500000}
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                <label htmlFor="calc-rate">Suku Bunga per Periode (%)</label>
                <span className="font-mono text-sky-800 tabular-nums">
                  {formatNumberID(safeRate)}% / {unitLabel}
                </span>
              </div>
              <input
                id="calc-rate"
                type="range"
                min={0.5}
                max={25}
                step={0.5}
                value={safeRate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="mt-2 w-full accent-sky-800"
              />
              <input
                type="number"
                aria-label="Nilai numerik suku bunga persen"
                min={0.1}
                max={50}
                step={0.1}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-700 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                <label htmlFor="calc-periods">Jumlah Periode / Tenor ({unitLabel})</label>
                <span className="font-mono text-sky-800 tabular-nums">
                  {safePeriods} {unitLabel}
                </span>
              </div>
              <input
                id="calc-periods"
                type="range"
                min={1}
                max={60}
                step={1}
                value={Math.min(60, safePeriods)}
                onChange={(e) => setPeriods(Number(e.target.value))}
                className="mt-2 w-full accent-sky-800"
              />
              <div className="mt-1.5 flex gap-2">
                <input
                  type="number"
                  aria-label="Nilai numerik jumlah periode"
                  min={1}
                  max={120}
                  value={periods}
                  onChange={(e) => setPeriods(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-700 focus:outline-none"
                />
                <select
                  aria-label="Satuan periode"
                  value={unitLabel}
                  onChange={(e) => setUnitLabel(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800"
                >
                  <option value="tahun">Tahun</option>
                  <option value="bulan">Bulan</option>
                  <option value="semester">Semester</option>
                  <option value="triwulan">Triwulan</option>
                </select>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
              <p className="font-semibold text-slate-900">Mengapa Total Anuitas Lebih Kecil?</p>
              <p className="mt-1">
                Karena pada sistem Anuitas, utang pokok langsung dicicil berkurang setiap periode, sehingga perhitungan bunga di periode berikutnya ikut mengecil.
              </p>
            </div>
          </div>

          {/* Interactive Stage (Right 8 cols) */}
          <div className="space-y-5 lg:col-span-8">
            {/* 3 Comparison Summary Cards */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-600">Bunga Tunggal (Linear)</p>
                <p className="mt-1.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {formatRupiah(simpleRes.finalAmount)}
                </p>
                <p className="mt-1 text-xs text-slate-600 tabular-nums">
                  Total bunga: {formatRupiah(simpleRes.totalInterest)}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold text-amber-800">Bunga Majemuk (Eksponensial)</p>
                <p className="mt-1.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {formatRupiah(compoundRes.finalAmount)}
                </p>
                <p className="mt-1 text-xs text-slate-600 tabular-nums">
                  Total bunga: {formatRupiah(compoundRes.totalInterest)}
                </p>
              </div>

              <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4">
                <p className="text-xs font-semibold text-sky-900">Anuitas (Cicilan Tetap)</p>
                <p className="mt-1.5 font-mono text-lg font-bold text-sky-950 tabular-nums">
                  {formatRupiah(annuityRes.annuityPayment)}
                  <span className="text-xs font-normal text-sky-800">/{unitLabel}</span>
                </p>
                <p className="mt-1 text-xs text-sky-900 tabular-nums">
                  Total bayar: {formatRupiah(annuityRes.totalPayment)}
                </p>
              </div>
            </div>

            {/* Live Growth SVG Chart */}
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-semibold text-slate-700">
                  Kurva Akumulasi Nilai &amp; Pembayaran ({safePeriods} {unitLabel})
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-slate-500" /> Bunga Tunggal
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-amber-600" /> Bunga Majemuk
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-sky-700" /> Total Cicilan Anuitas
                  </span>
                </div>
              </div>

              <svg
                viewBox={`0 0 ${chartPoints.w} ${chartPoints.h}`}
                className="mt-3 w-full"
                role="img"
                aria-label="Grafik perbandingan pertumbuhan bunga tunggal, bunga majemuk, dan total cicilan anuitas"
              >
                {/* Grid lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                  const y = chartPoints.padY + chartPoints.usableH * (1 - ratio);
                  return (
                    <g key={ratio}>
                      <line
                        x1={chartPoints.padX}
                        y1={y}
                        x2={chartPoints.w - 20}
                        y2={y}
                        stroke="#e2e8f0"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={chartPoints.padX - 6}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-slate-400 text-[10px]"
                      >
                        {Math.round((chartPoints.maxVal * ratio) / 1_000_000)}jt
                      </text>
                    </g>
                  );
                })}

                <polyline
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="2.5"
                  points={chartPoints.simplePts}
                />
                <polyline
                  fill="none"
                  stroke="#d97706"
                  strokeWidth="2.5"
                  points={chartPoints.compoundPts}
                />
                <polyline
                  fill="none"
                  stroke="#0369a1"
                  strokeWidth="2.5"
                  strokeDasharray="6 3"
                  points={chartPoints.annuityCumulativePts}
                />

                {/* X-Axis Period Ticks */}
                {[0, Math.round(safePeriods / 2), safePeriods]
                  .filter((v, i, arr) => arr.indexOf(v) === i)
                  .map((tick) => (
                    <text
                      key={tick}
                      x={chartPoints.toX(tick)}
                      y={chartPoints.h - 6}
                      textAnchor="middle"
                      className="fill-slate-500 text-[10px]"
                    >
                      {tick === 0 ? 'Awal' : `${tick} ${unitLabel}`}
                    </text>
                  ))}
              </svg>
            </div>

            {/* Amortization Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <div className="flex items-center justify-between bg-slate-50 px-4 py-2.5">
                <h3 className="text-xs font-semibold text-slate-800">
                  Tabel Rincian Angsuran Anuitas per {unitLabel}
                </h3>
                {annuityRes.schedule.length > 12 && (
                  <button
                    type="button"
                    onClick={() => setShowAllSchedule((s) => !s)}
                    className="text-xs font-semibold text-sky-800 hover:underline"
                  >
                    {showAllSchedule
                      ? 'Ringkas (12 baris)'
                      : `Tampilkan semua (${annuityRes.schedule.length} baris)`}
                  </button>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-y border-slate-200 bg-white text-slate-500">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">Periode</th>
                      <th className="px-4 py-2.5 font-semibold">Anuitas (A)</th>
                      <th className="px-4 py-2.5 font-semibold">Bunga (bₖ)</th>
                      <th className="px-4 py-2.5 font-semibold">Angsuran Pokok (aₖ)</th>
                      <th className="px-4 py-2.5 font-semibold">Sisa Utang</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white tabular-nums">
                    {displayedSchedule.map((row) => (
                      <tr key={row.period} className="hover:bg-slate-50">
                        <td className="px-4 py-2 font-mono font-semibold text-slate-700">
                          {row.period}
                        </td>
                        <td className="px-4 py-2 font-mono text-slate-900">
                          {formatRupiah(row.annuity)}
                        </td>
                        <td className="px-4 py-2 font-mono text-amber-800">
                          {formatRupiah(row.interest)}
                        </td>
                        <td className="px-4 py-2 font-mono text-emerald-800">
                          {formatRupiah(row.principalPayment)}
                        </td>
                        <td className="px-4 py-2 font-mono font-medium text-slate-900">
                          {row.remainingBalance < 1 ? 'Rp0 (Lunas)' : formatRupiah(row.remainingBalance)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simulator 2: Kalkulator Kombinatorik */}
      <section
        className="rounded-xl border border-slate-200 bg-white p-6"
        aria-labelledby="sim-kombinatorik-title"
      >
        <div className="border-b border-slate-100 pb-4">
          <h2 id="sim-kombinatorik-title" className="text-xl font-bold text-slate-900">
            Kalkulator Kombinatorik &amp; Permutasi Kata
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Hitung cepat Permutasi, Kombinasi, Permutasi Siklis, dan Permutasi Unsur Sama lengkap dengan penjabaran faktorialnya.
          </p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* P(n,r) & C(n,r) */}
          <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-sm font-bold text-slate-900">
              Permutasi P(n, r), Kombinasi C(n, r) &amp; Siklis
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="komb-n" className="block text-xs font-semibold text-slate-700">
                  Total Unsur (n, maks 15)
                </label>
                <input
                  id="komb-n"
                  type="number"
                  min={1}
                  max={15}
                  value={nVal}
                  onChange={(e) => setNVal(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="komb-r" className="block text-xs font-semibold text-slate-700">
                  Dipilih (r ≤ n)
                </label>
                <input
                  id="komb-r"
                  type="number"
                  min={0}
                  max={safeN}
                  value={safeR}
                  onChange={(e) => setRVal(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums"
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
                <div>
                  <p className="text-xs font-semibold text-slate-900">
                    Permutasi P({safeN}, {safeR}) — Urutan Penting
                  </p>
                  <p className="font-mono text-[11px] text-slate-500">
                    {safeN}! / ({safeN} − {safeR})! = {formatNumberID(factorial(safeN))} /{' '}
                    {formatNumberID(factorial(safeN - safeR))}
                  </p>
                </div>
                <span className="font-mono text-base font-bold text-sky-900 tabular-nums">
                  {formatNumberID(permVal)}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
                <div>
                  <p className="text-xs font-semibold text-slate-900">
                    Kombinasi C({safeN}, {safeR}) — Urutan Diabaikan
                  </p>
                  <p className="font-mono text-[11px] text-slate-500">
                    {safeN}! / ({safeR}! × {safeN - safeR}!)
                  </p>
                </div>
                <span className="font-mono text-base font-bold text-emerald-800 tabular-nums">
                  {formatNumberID(combVal)}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
                <div>
                  <p className="text-xs font-semibold text-slate-900">
                    Permutasi Siklis ({safeN} objek melingkar)
                  </p>
                  <p className="font-mono text-[11px] text-slate-500">
                    ({safeN} − 1)! = {safeN - 1}!
                  </p>
                </div>
                <span className="font-mono text-base font-bold text-slate-900 tabular-nums">
                  {formatNumberID(siklisVal)}
                </span>
              </div>
            </div>
          </div>

          {/* Permutasi Unsur Sama Kata */}
          <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">
                Permutasi Unsur Sama (Susunan Huruf Kata)
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {['MATEMATIKA', 'CENDIKIA', 'PENDIDIK', 'SEKOLAH'].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWordInput(w)}
                    className="rounded border border-slate-200 bg-white px-2 py-1 font-mono text-[11px] font-medium text-slate-700 hover:bg-sky-50"
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="word-perm" className="block text-xs font-semibold text-slate-700">
                Masukkan Kata (maks 14 huruf A–Z)
              </label>
              <input
                id="word-perm"
                type="text"
                maxLength={14}
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                placeholder="Contoh: MATEMATIKA"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm uppercase tracking-wider text-slate-900"
              />
            </div>

            {wordAnalysis.cleaned ? (
              <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span>Total huruf (n):</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {wordAnalysis.total} huruf
                  </span>
                </div>

                <div>
                  <p className="text-xs text-slate-600">Frekuensi huruf:</p>
                  <div className="mt-1.5 flex flex-wrap gap-2 text-xs font-mono">
                    {wordAnalysis.counts.map(([letter, count]) => (
                      <span
                        key={letter}
                        className={`rounded border px-2 py-0.5 tabular-nums ${
                          count > 1
                            ? 'border-sky-200 bg-sky-50 font-semibold text-sky-900'
                            : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {letter}: {count}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <p className="text-xs text-slate-500">Rumus &amp; Hasil Akhir:</p>
                  <p className="mt-1 font-mono text-xs text-slate-700">
                    {wordAnalysis.total}! / (
                    {wordAnalysis.counts
                      .filter(([, c]) => c > 1)
                      .map(([, c]) => `${c}!`)
                      .join(' × ') || '1'}
                    )
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-emerald-800 tabular-nums">
                    {formatNumberID(wordAnalysis.result)} susunan kata berbeda
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500">Masukkan huruf A–Z untuk menghitung permutasi kata.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
