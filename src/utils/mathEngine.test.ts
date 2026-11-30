import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSimpleInterest,
  calculateCompoundInterest,
  calculateAnnuity,
  factorial,
  permutation,
  combination,
  circularPermutation,
  permutationWithRepeats,
  simplifyFraction,
} from './mathEngine';

test('Simple Interest matches LKPD & Lembar Kerja cases', () => {
  // LKPD 1 Soal 4: Pak Wisnu 2.000.000, 2%/bln, 4 bln -> total 2.160.000
  const wisnu = calculateSimpleInterest(2_000_000, 2, 4);
  assert.equal(wisnu.totalInterest, 160_000);
  assert.equal(wisnu.finalAmount, 2_160_000);
  assert.equal(wisnu.finalAmount / 4, 540_000);

  // Lembar Kerja Soal 1: 15.000.000, 8%/thn, 4 thn -> B=4.800.000, M4=19.800.000
  const lk1 = calculateSimpleInterest(15_000_000, 8, 4);
  assert.equal(lk1.totalInterest, 4_800_000);
  assert.equal(lk1.finalAmount, 19_800_000);
});

test('Compound Interest matches LKPD & Lembar Kerja cases', () => {
  // LKPD 1 Soal 5: 1.000.000, 4.5%/bln, 14 bln
  const rini = calculateCompoundInterest(1_000_000, 4.5, 14);
  assert.equal(Math.round(rini.finalAmount), 1_851_945);

  // Lembar Kerja Soal 4: 8.000.000, 5%/thn, 3 thn -> 9.261.000
  const lk4 = calculateCompoundInterest(8_000_000, 5, 3);
  assert.equal(Math.round(lk4.finalAmount), 9_261_000);
  assert.equal(Math.round(lk4.totalInterest), 1_261_000);

  // Lembar Kerja Soal 5: 12.000.000, 12%/thn, 2 thn (semester=4x6%, triwulan=8x3%)
  const sem = calculateCompoundInterest(12_000_000, 6, 4);
  assert.equal(Math.round(sem.finalAmount), 15_149_724);
  const tri = calculateCompoundInterest(12_000_000, 3, 8);
  assert.equal(Math.round(tri.finalAmount), 15_201_241);
});

test('Annuity calculation & schedule match Materi & Lembar Kerja cases', () => {
  // Materi Anuitas Kasus Budi: 10.000.000, 10%/thn, 3 thn -> ~4.021.148
  const budi = calculateAnnuity(10_000_000, 10, 3);
  assert.equal(Math.round(budi.annuityPayment), 4_021_148);
  assert.equal(budi.schedule.length, 3);
  assert.equal(Math.round(budi.schedule[2].remainingBalance), 0);

  // Lembar Kerja Soal 9: 40.000.000, 8%/thn, 4 thn
  const lk9 = calculateAnnuity(40_000_000, 8, 4);
  assert.equal(Math.round(lk9.annuityPayment), 12_076_832);
  assert.equal(Math.round(lk9.schedule[1].principalPayment), 9_586_979);
  assert.equal(Math.round(lk9.schedule[1].remainingBalance), 21_536_189);
});

test('Combinatorics & Probability helpers match problem answers', () => {
  assert.equal(factorial(5), 120);
  assert.equal(permutation(15, 4), 32760);
  assert.equal(permutation(7, 4), 840);
  assert.equal(combination(12, 4), 495);
  assert.equal(combination(14, 10), 1001);
  assert.equal(circularPermutation(6), 120);
  // CENDIKIA: 8! / 2! = 20160
  assert.equal(permutationWithRepeats(8, [2]), 20160);
  // PENDIDIK: 8! / (2! * 2!) = 10080
  assert.equal(permutationWithRepeats(8, [2, 2]), 10080);
  // MATEMATIKA: 10! / (2! * 3! * 2!) = 151200
  assert.equal(permutationWithRepeats(10, [2, 3, 2]), 151200);
  assert.equal(simplifyFraction(10, 60), '1/6');
  assert.equal(simplifyFraction(36, 52), '9/13');
});
