import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS } from './allQuestions';
import { QUESTION_PACKETS } from './packets';
import { PPKN_KISI_KISI } from './ppknData';
import {
  combination,
  factorial,
  permutation,
  permutationWithRepeats,
  simplifyFraction,
} from '../utils/mathEngine';

test('All questions reference a valid packet and have complete steps and final answers', () => {
  const validPacketIds = new Set(QUESTION_PACKETS.map((p) => p.id));
  const seenIds = new Set<string>();

  assert.equal(ALL_QUESTIONS.length, 249);

  for (const q of ALL_QUESTIONS) {
    assert.ok(validPacketIds.has(q.packetId), `Invalid packetId: ${q.packetId}`);
    assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
    seenIds.add(q.id);

    assert.ok(q.title.trim().length > 0, `Empty title on ${q.id}`);
    assert.ok(q.prompt.trim().length > 0, `Empty prompt on ${q.id}`);
    assert.ok(q.steps.length > 0, `Missing steps on ${q.id}`);
    assert.ok(q.finalAnswer.trim().length > 0, `Missing finalAnswer on ${q.id}`);

    if (q.options) {
      assert.equal(q.options.length, 5, `Expected 5 options on ${q.id}`);
      assert.ok(q.correctOption, `Missing correctOption on ${q.id}`);
      const hasMatch = q.options.some((o) => o.label === q.correctOption);
      assert.ok(hasMatch, `correctOption ${q.correctOption} not in options on ${q.id}`);
    }
  }
});

test('Packet declared counts match actual question counts', () => {
  for (const pkt of QUESTION_PACKETS) {
    const count = ALL_QUESTIONS.filter((q) => q.packetId === pkt.id).length;
    assert.equal(
      count,
      pkt.questionCount,
      `Packet ${pkt.id} declared ${pkt.questionCount}, got ${count}`
    );
  }
});

test('PPKn Kisi-Kisi contains all 35 indicators with complete keys', () => {
  assert.equal(PPKN_KISI_KISI.length, 35);
  for (const item of PPKN_KISI_KISI) {
    assert.ok(item.indikator.trim().length > 0);
    assert.ok(item.konsepKunci.trim().length > 0);
    assert.ok(item.caraMenjawab.length > 0);
    assert.ok(item.contohJawaban.trim().length > 0);
  }
});

test('Drill Peluang key combinatorics and probability calculations match verified solutions', () => {
  // Q3: 4 ikan nila, 6 ikan lele -> ambil 2 nila dan 2 lele
  assert.equal(
    simplifyFraction(combination(4, 2) * combination(6, 2), combination(10, 4)),
    '3/7'
  );
  // Q4: 3 X, 4 XI, 5 XII -> ambil 2 tiap kelas
  assert.equal(
    simplifyFraction(
      combination(3, 2) * combination(4, 2) * combination(5, 2),
      combination(12, 6)
    ),
    '15/77'
  );
  // Q21: 5P, 3M, 4K, 2H -> ambil 3 sama warna
  assert.equal(
    simplifyFraction(
      combination(5, 3) + combination(3, 3) + combination(4, 3),
      combination(14, 3)
    ),
    '15/364'
  );
  // Q34: 8 blue, 6 red -> 2 different colors
  assert.equal(
    simplifyFraction(combination(8, 1) * combination(6, 1), combination(14, 2)),
    '48/91'
  );
  // Q36: 5 men, 4 women -> committee of 3 with at least 1 woman
  assert.equal(
    simplifyFraction(combination(9, 3) - combination(5, 3), combination(9, 3)),
    '37/42'
  );
});

test('ASAS Gabungan key combinatorics and probability calculations match verified solutions', () => {
  // #9: (8! * 3!) / (6! * 4!)
  assert.equal(
    (factorial(8) * factorial(3)) / (factorial(6) * factorial(4)),
    14
  );
  // #22: 4 Matematika, 3 Fisika, 2 Kimia -> 4 buku, kiri & kanan Matematika
  assert.equal(permutation(4, 2) * permutation(7, 2), 504);
  // #25: STATISTIKA (10 huruf: S=2, T=3, A=2, I=2)
  assert.equal(permutationWithRepeats(10, [2, 3, 2, 2]), 75600);
  // #31: 10 soal, 1-3 wajib, pilih 4 dari 4..10 (4 genap, 3 ganjil), min 2 genap
  assert.equal(
    combination(4, 2) * combination(3, 2) +
      combination(4, 3) * combination(3, 1) +
      combination(4, 4) * combination(3, 0),
    31
  );
  // #32: 5 teknisi, 4 logistik -> pilih 5, min 3 teknisi
  assert.equal(
    combination(5, 3) * combination(4, 2) +
      combination(5, 4) * combination(4, 1) +
      combination(5, 5) * combination(4, 0),
    81
  );
  // #33: 6 Informatika, 4 Elektro -> 4 panitia (2I+2E=90, 4I or 4E=16, max 1E=95)
  assert.equal(combination(6, 2) * combination(4, 2), 90);
  assert.equal(combination(6, 4) + combination(4, 4), 16);
  assert.equal(combination(6, 4) + combination(6, 3) * combination(4, 1), 95);
  // #39: 8 lampu (3 rusak, 5 baik) -> ambil 3, min 1 baik
  assert.equal(
    simplifyFraction(combination(8, 3) - combination(3, 3), combination(8, 3)),
    '55/56'
  );
});

test('New 3 packets (Keuangan 10, Pencacahan 25, Peluang XII 20) key math matches verified solutions', () => {
  // pxii-7: 6 merah, 4 biru -> ambil 3, 2M + 1B
  assert.equal(
    simplifyFraction(combination(6, 2) * combination(4, 1), combination(10, 3)),
    '1/2'
  );
  // pxii-12: Bayes P(S|+), P(S)=0.02, P(+|S)=0.95, P(+|H)=0.04
  const bayesNum = 0.02 * 0.95;
  const bayesDen = bayesNum + 0.98 * 0.04;
  assert.ok(Math.abs(bayesNum / bayesDen - 0.32646) < 0.0005);
  // pxii-16: 20 components, 4 defective -> 3 selected, none defective
  assert.equal(simplifyFraction(combination(16, 3), combination(20, 3)), '28/57');

  // pc-12: MATEMATIKA (10: M=2, A=3, T=2)
  assert.equal(permutationWithRepeats(10, [2, 3, 2]), 151200);
  // pc-13: 9 flags (3, 2, 4)
  assert.equal(permutationWithRepeats(9, [3, 2, 4]), 1260);
  // pc-14: 2,2,3,3,3,4,4 (7: 2, 3, 2)
  assert.equal(permutationWithRepeats(7, [2, 3, 2]), 210);
  // pc-18: 6 merah, 4 putih -> 2M + 1P
  assert.equal(combination(6, 2) * combination(4, 1), 60);

  // keu-6: 10,000,000 * (1.02)^3
  assert.equal(Math.round(10_000_000 * Math.pow(1.02, 3)), 10_612_080);
  // keu-10: Anuitas 700,000, pinjaman 6,000,000, bunga 2% -> a1 = 580,000
  assert.equal(700_000 - 6_000_000 * 0.02, 580_000);
});
