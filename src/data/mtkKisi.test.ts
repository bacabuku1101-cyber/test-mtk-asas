import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MTK_KISI_ROWS,
  MTK_MATERI_GROUPS,
  matchesKisiRow,
} from './mtkKisi';
import { ALL_QUESTIONS } from './allQuestions';

test('mtkKisi: struktur17 baris sesuai foto resmi (3 + 8 + 6)', () => {
  assert.equal(MTK_KISI_ROWS.length, 17);
  const byGroup = new Map<string, number>();
  for (const r of MTK_KISI_ROWS) {
    byGroup.set(r.materi, (byGroup.get(r.materi) ?? 0) + 1);
  }
  assert.equal(byGroup.get('Mtk Keuangan'), 3);
  assert.equal(byGroup.get('Kaidah Pencacahan'), 8);
  assert.equal(byGroup.get('Peluang'), 6);
  // id unik, sub tidak kosong, topicKeys minimal1, kelompok valid
  const ids = new Set<string>();
  for (const r of MTK_KISI_ROWS) {
    assert.ok(!ids.has(r.id), `id duplikat: ${r.id}`);
    ids.add(r.id);
    assert.ok(r.sub.trim().length > 0, `sub kosong: ${r.id}`);
    assert.ok(r.topicKeys.length >= 0 && r.materi);
    assert.ok(MTK_MATERI_GROUPS.includes(r.materi));
    assert.ok(r.topicKeys.length >= 1, `topicKeys kosong: ${r.id}`);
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

test('mtkKisi: SETIAP baris sub terwakili minimal1 soal di bank249', () => {
  for (const row of MTK_KISI_ROWS) {
    const n = ALL_QUESTIONS.filter((q) => matchesKisiRow(row, q.topic)).length;
    assert.ok(n >= 1, `sub "${row.sub}" tidak punya soal pencocok`);
  }
});

test('mtkKisi: filter exclude bekerja (siklis bukan bagian permutasi biasa)', () => {
  const berbeda = MTK_KISI_ROWS.find((r) => r.id === 'permutasi-unsur-berbeda')!;
  const siklis = MTK_KISI_ROWS.find((r) => r.id === 'permutasi-siklis')!;
  assert.equal(matchesKisiRow(berbeda, 'Permutasi Siklis'), false);
  assert.equal(matchesKisiRow(berbeda, 'Permutasi Unsur Berbeda'), true);
  assert.equal(matchesKisiRow(siklis, 'Permutasi Siklis'), true);
  assert.equal(matchesKisiRow(siklis, 'Permutasi Dasar'), false);
});
