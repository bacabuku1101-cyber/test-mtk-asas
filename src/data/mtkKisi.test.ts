import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MTK_KISI_ROWS,
  MTK_KISI_SOURCE_NOTE,
  MTK_MATERI_GROUPS,
  DOCUMENTED_OVERLAPS,
  QUESTION_OVERRIDES,
  matchesKisiRow,
  rowsForQuestion,
} from './mtkKisi';
import { ALL_QUESTIONS } from './allQuestions';

const mtk = ALL_QUESTIONS.filter((q) => q.category !== 'ppkn');
const byId = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

function row(id: string) {
  const r = MTK_KISI_ROWS.find((x) => x.id === id);
  assert.ok(r, `baris kisi ${id} hilang`);
  return r!;
}

test('mtkKisi: struktur17 baris sesuai foto resmi (3 + 8 + 6)', () => {
  assert.equal(MTK_KISI_ROWS.length, 17);
  const byGroup = new Map<string, number>();
  for (const r of MTK_KISI_ROWS) {
    byGroup.set(r.materi, (byGroup.get(r.materi) ?? 0) + 1);
  }
  assert.equal(byGroup.get('Mtk Keuangan'), 3);
  assert.equal(byGroup.get('Kaidah Pencacahan'), 8);
  assert.equal(byGroup.get('Peluang'), 6);
  const ids = new Set<string>();
  for (const r of MTK_KISI_ROWS) {
    assert.ok(!ids.has(r.id), `id duplikat: ${r.id}`);
    ids.add(r.id);
    assert.ok(r.sub.trim().length > 0, `sub kosong: ${r.id}`);
    assert.ok(r.allowedTopics.length >= 1, `allowedTopics kosong: ${r.id}`);
    assert.ok(MTK_MATERI_GROUPS.includes(r.materi));
  }
});

test('mtkKisi: urutan baris persis seperti dokumen kisi (bukan diacak)', () => {
  assert.deepEqual(
    MTK_KISI_ROWS.map((r) => r.sub),
    [
      'Bunga Tunggal',
      'Bunga Majemuk',
      'Anuitas',
      'Faktorial',
      'Aturan Penjumlahan',
      'Aturan Perkalian',
      'Permutasi unsur berbeda',
      'permutasi r dari n unsur',
      'permutasi unsur yang sama',
      'permutasi siklis',
      'Kombinasi',
      'Peluang kejadian sederhana',
      'Frekuensi harapan',
      'Peluang komplement',
      'gabungan dua kejadian',
      'saling bebas',
      'bersyarat (tanpa pengembalian)',
    ]
  );
});

test('mtkKisi: baris terakhir (foto terpotong) ditandai transkripsi sementara', () => {
  const last = MTK_KISI_ROWS[16];
  assert.equal(last.id, 'bersyarat-tanpa-pengembalian');
  assert.equal(last.provisional, true);
  for (const r of MTK_KISI_ROWS.slice(0, 16)) {
    assert.ok(!r.provisional, `hanya baris terakhir yang sementara: ${r.id}`);
  }
  assert.match(MTK_KISI_SOURCE_NOTE, /sementara/i);
  assert.match(MTK_KISI_SOURCE_NOTE, /terpotong/i);
});

test('mtkKisi: SETIAP baris sub terwakili minimal1 soal di bank249', () => {
  for (const r of MTK_KISI_ROWS) {
    const n = mtk.filter((q) => matchesKisiRow(r, q)).length;
    assert.ok(n >= 1, `sub "${r.sub}" tidak punya soal pencocok`);
  }
});

/* ============ FALSE-POSITIF (wajib sesuai review) ============ */

test('FALSE-POSITIF: "Peluang Kejadian Saling Lepas" TIDAK masuk sub saling bebas', () => {
  const lepas = mtk.filter((q) => q.topic === 'Peluang Kejadian Saling Lepas');
  assert.ok(lepas.length >= 5, 'ekspektasi soal saling lepas ada di bank');
  const saling = row('saling-bebas');
  for (const q of lepas) {
    assert.equal(
      matchesKisiRow(saling, q),
      false,
      `${q.id} ("${q.topic}") tidak boleh masuk saling bebas`
    );
  }
  // Isi soalnya P(A atau B) untuk kejadian lepas → terpetak ke gabungan.
  const gab = row('gabungan-dua-kejadian');
  for (const q of lepas) {
    assert.equal(matchesKisiRow(gab, q), true, `${q.id} seharusnya ke gabungan`);
  }
});

test('FALSE-POSITIF: label "saling lepas"/"tidak saling lepas" lain juga bukan saling bebas', () => {
  const saling = row('saling-bebas');
  for (const q of mtk.filter(
    (x) => x.topic.includes('Saling Lepas') && !x.topic.includes('Gabungan')
  )) {
    if (q.topic.includes('Kombinasi')) continue; // → kombinasi (dites terpisah)
    assert.equal(
      matchesKisiRow(saling, q),
      false,
      `${q.id} ("${q.topic}") tidak boleh masuk saling bebas`
    );
  }
});

test('FALSE-POSITIF: "Permutasi r dari n Unsur" TIDAK masuk unsur berbeda', () => {
  const rdariN = mtk.filter((q) => q.topic === 'Permutasi r dari n Unsur');
  assert.ok(rdariN.length >= 10);
  const berbeda = row('permutasi-unsur-berbeda');
  const rdn = row('permutasi-r-dari-n');
  for (const q of rdariN) {
    assert.equal(matchesKisiRow(berbeda, q), false, `${q.id} jangan ke unsur berbeda`);
    assert.equal(matchesKisiRow(rdn, q), true, `${q.id} harus ke r dari n`);
  }
  // Soal generik "Permutasi" berisi P(n,r) eksplisit → r dari n, bukan berbeda.
  const pgk5 = byId.get('pgk-5')!;
  assert.match(pgk5.prompt, /permutasi\s*4\s*unsur\s*dari\s*15/i);
  assert.equal(matchesKisiRow(rdn, pgk5), true);
  assert.equal(matchesKisiRow(berbeda, pgk5), false);
});

test('FALSE-POSITIF: topik bersyarat TANPA bukti tanpa-pengembalian tidak otomatis masuk', () => {
  const bersyarat = row('bersyarat-tanpa-pengembalian');
  // Dice / persentase / arisan: TIDAK menyebut tanpa pengembalian.
  for (const id of ['pxii-17', 'pxii-19', 'dp-20', 'pxii-12']) {
    const q = byId.get(id);
    assert.ok(q, `soal ${id} harus ada`);
    assert.doesNotMatch(q!.prompt, /tanpa pengembalian|tanpa dikembalikan|without replacement/i);
    assert.equal(
      matchesKisiRow(bersyarat, q!),
      false,
      `${id} ("${q!.topic}") tidak boleh otomatis masuk sub bersyarat`
    );
  }
  // Teorema Bayes & label kombinatorik-bersyarat juga dijauhkan:
  assert.equal(matchesKisiRow(bersyarat, byId.get('pxii-12')!), false);
  for (const q of mtk.filter((x) =>
    ['Kombinasi Bersyarat', 'Permutasi Siklis Bersyarat', 'Aturan Perkalian Bersyarat'].includes(x.topic)
  )) {
    assert.equal(matchesKisiRow(bersyarat, q), false, `${q.id} label bersyarat non-pengembalian`);
  }
  // Sebaliknya: yang BERBUKTI tetap masuk (presisi dua arah).
  for (const id of ['ag-44', 'dp-21', 'kp-10', 'dp-31']) {
    const q = byId.get(id)!;
    assert.equal(matchesKisiRow(bersyarat, q), true, `${id} seharusnya ke sub bersyarat`);
  }
});

test('FALSE-POSITIF: "Kombinasi Bersyarat" → kombinasi; siklis-bersyarat → siklis; aturan-bersyarat → perkalian', () => {
  const komb = row('kombinasi');
  const siklis = row('permutasi-siklis');
  const perkalian = row('aturan-perkalian');
  const bersyarat = row('bersyarat-tanpa-pengembalian');
  for (const q of mtk.filter((x) => x.topic === 'Kombinasi Bersyarat')) {
    assert.equal(matchesKisiRow(komb, q), true);
    assert.equal(matchesKisiRow(bersyarat, q), false);
  }
  for (const q of mtk.filter((x) => x.topic.includes('Siklis Bersyarat'))) {
    assert.equal(matchesKisiRow(siklis, q), true);
    assert.equal(matchesKisiRow(bersyarat, q), false);
  }
  for (const q of mtk.filter((x) => x.topic === 'Aturan Perkalian Bersyarat')) {
    assert.equal(matchesKisiRow(perkalian, q), true);
    assert.equal(matchesKisiRow(bersyarat, q), false);
  }
});

/* ============ OVERRIDE PER SOAL (label terbelah) ============ */

test('mtkKisi: override per soal mengikuti isi, bukan label', () => {
  const berbeda = row('permutasi-unsur-berbeda');
  const sama = row('permutasi-unsur-sama');
  const rdn = row('permutasi-r-dari-n');
  const komb = row('kombinasi');
  // SEKOLAH (huruf S berulang) → unsur sama; MIPA (4 huruf beda) → berbeda.
  assert.equal(matchesKisiRow(sama, byId.get('komb20-5')!), true);
  assert.equal(matchesKisiRow(berbeda, byId.get('komb20-5')!), false);
  assert.equal(matchesKisiRow(berbeda, byId.get('komb20-8')!), true);
  // Pilih berposisi (r dari n) vs pilih tim (kombinasi).
  assert.equal(matchesKisiRow(rdn, byId.get('mk-6')!), true);
  assert.equal(matchesKisiRow(komb, byId.get('mk-6')!), false);
  assert.equal(matchesKisiRow(komb, byId.get('mk-7')!), true);
  assert.equal(matchesKisiRow(rdn, byId.get('mk-7')!), false);
  // P(4,3) dari A,B,C,D → r dari n.
  assert.equal(matchesKisiRow(rdn, byId.get('pc-25')!), true);
  assert.equal(matchesKisiRow(berbeda, byId.get('pc-25')!), false);
});

/* ============ MULTI-PEMETAAN & TOTAL UNIK ============ */

test('mtkKisi: multi-pemetaan hanya untuk label terdokumentasi (tanpa duplikasi tak sengaja)', () => {
  let multi = 0;
  for (const q of mtk) {
    const rows = rowsForQuestion(q);
    if (rows.length <= 1) continue;
    multi++;
    const doc = DOCUMENTED_OVERLAPS[q.topic];
    assert.ok(
      doc,
      `soal lintas-sub tanpa dokumentasi: ${q.id} ("${q.topic}" → ${rows.map((r) => r.id).join(',')})`
    );
    for (const r of rows) {
      assert.ok(
        doc.rows.includes(r.id),
        `${q.id}: baris ${r.id} tidak tercantum di dokumen overlap ("${q.topic}")`
      );
    }
  }
  // Sebaliknya: entri dokumen yang tidak pernah terpakai tetap sah
  // (bukti isi bisa mengecualikan sebagian soal) — cukup validasi bentuk.
  for (const [topic, doc] of Object.entries(DOCUMENTED_OVERLAPS)) {
    assert.ok(doc.rows.length >= 2, `overlap ${topic} harus >=2 baris`);
    assert.ok(doc.reason.trim().length > 0, `overlap ${topic} tanpa alasan`);
    for (const id of doc.rows) {
      assert.ok(MTK_KISI_ROWS.some((r) => r.id === id), `${topic} → id ${id} tak ada`);
    }
  }
  assert.ok(multi >= 1, 'harus ada minimal satu soal lintas-sub terdokumentasi');
});

test('mtkKisi: total kelompok = jumlah ID unik (bukan jumlah angka baris)', () => {
  for (const group of MTK_MATERI_GROUPS) {
    const rows = MTK_KISI_ROWS.filter((r) => r.materi === group);
    const ids = new Set<string>();
    let sumRows = 0;
    for (const r of rows) {
      const hits = mtk.filter((q) => matchesKisiRow(r, q));
      sumRows += hits.length;
      for (const q of hits) ids.add(q.id);
    }
    assert.ok(
      ids.size <= sumRows,
      `${group}: unik (${ids.size}) harus <= jumlah baris (${sumRows})`
    );
    assert.ok(ids.size >= Math.max(...rows.map((r) => mtk.filter((q) => matchesKisiRow(r, q)).length)));
  }
  // Sanity global: unik terpetak + belum terpetak = seluruh soal MTK.
  const mapped = new Set<string>();
  for (const q of mtk) for (const r of rowsForQuestion(q)) mapped.add(q.id);
  const unmapped = mtk.filter((q) => rowsForQuestion(q).length === 0);
  assert.equal(mapped.size + unmapped.length, mtk.length);
});

/* ============ LATIH SUB INI (pemetaan yang dipakai bank) ============ */

test('LATIH SUB: filter bank memakai pemetaan presisi baris yang sama', () => {
  // Bank dan statistik memakai matchesKisiRow yang sama — uji eksplisit:
  const rdn = row('permutasi-r-dari-n');
  const latih = mtk.filter((q) => matchesKisiRow(rdn, q));
  assert.ok(latih.some((q) => q.id === 'pgk-5'), 'pgk-5 (P(n,r)) harus ikut r dari n');
  assert.ok(latih.some((q) => q.id === 'komb20-2'), 'komb20-2 P(8,3) ikut r dari n');
  assert.ok(
    latih.every((q) => q.topic !== 'Permutasi Unsur Berbeda'),
    'latih r dari n tidak boleh bocor ke unsur berbeda'
  );

  const saling = row('saling-bebas');
  const latihSaling = mtk.filter((q) => matchesKisiRow(saling, q));
  assert.ok(latihSaling.some((q) => q.id === 'ag-42'));
  assert.ok(
    latihSaling.every((q) => !q.topic.includes('Saling Lepas')),
    'latih saling bebas tidak boleh memuat saling lepas'
  );

  // "Latih" kombinasi tidak menyedot topik bersyarat-kombinatorik ke sub lain:
  const komb = row('kombinasi');
  const latihKomb = mtk.filter((q) => matchesKisiRow(komb, q));
  assert.ok(latihKomb.some((q) => q.topic === 'Kombinasi Bersyarat'));
  assert.ok(latihKomb.every((q) => !matchesKisiRow(row('bersyarat-tanpa-pengembalian'), q) || q.id === 'dp-21'));
});

test('mtkKisi: pemetaan label eksak — substring umum tidak cukup', () => {
  const berbeda = row('permutasi-unsur-berbeda');
  // "Permutasi Siklis" mengandung kata "Permutasi" tapi TIDAK cocok eksak.
  assert.equal(
    matchesKisiRow(berbeda, { id: 'x', topic: 'Permutasi Siklis', prompt: '?' }),
    false
  );
  assert.equal(
    matchesKisiRow(berbeda, { id: 'x', topic: 'Permutasi Unsur Berbeda', prompt: '?' }),
    true
  );
  // Substring "bersyarat" pada label lain tidak menariknya masuk.
  const bersyarat = row('bersyarat-tanpa-pengembalian');
  assert.equal(
    matchesKisiRow(bersyarat, { id: 'x', topic: 'Permutasi Siklis Bersyarat', prompt: 'tanpa pengembalian' }),
    false
  );
});
