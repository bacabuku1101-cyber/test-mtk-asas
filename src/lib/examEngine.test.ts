import test from 'node:test';
import assert from 'node:assert/strict';
import {
  answerIsEmpty,
  createExam,
  filterQuestions,
  gradeExam,
  isExpired,
  parseExamState,
  pickQuestions,
  remainingMs,
  shuffle,
  tally,
  type ExamConfig,
} from './examEngine';
import { ALL_QUESTIONS } from '../data/allQuestions';
import { QUESTION_PACKETS } from '../data/packets';
import type { QuestionItem } from '../types/study';

function baseConfig(over: Partial<ExamConfig> = {}): ExamConfig {
  return {
    sourceKind: 'packet',
    packetIds: ['kuis-peluang-10'],
    kisiRowIds: [],
    difficulties: [],
    count: 0,
    durationMin: 30,
    includeMcq: true,
    includeUraian: true,
    ...over,
  };
}

/** Soal sintetis untuk tes murni (bukan data produksi). */
const synthetic: QuestionItem[] = [
  {
    id: 'mcq-1',
    packetId: 'p1',
    number: '1',
    category: 'peluang',
    topic: 'Peluang Sederhana',
    difficulty: 'LOTS',
    title: 'MCQ satu',
    prompt: '?',
    options: [
      { label: 'A', text: '1' },
      { label: 'B', text: '2' },
    ],
    correctOption: 'A',
    steps: ['s'],
    finalAnswer: 'A',
  },
  {
    id: 'mcq-2',
    packetId: 'p1',
    number: '2',
    category: 'peluang',
    topic: 'Peluang Bersyarat',
    difficulty: 'HOTS',
    title: 'MCQ dua',
    prompt: '?',
    options: [
      { label: 'A', text: '1' },
      { label: 'B', text: '2' },
    ],
    correctOption: 'B',
    steps: ['s'],
    finalAnswer: 'B',
  },
  {
    id: 'ur-1',
    packetId: 'p2',
    number: '3',
    category: 'kombinatorik',
    topic: 'Kombinasi',
    difficulty: 'MOTS',
    title: 'Uraian satu',
    prompt: 'Jelaskan',
    steps: ['langkah'],
    finalAnswer: '42',
  },
];

test('filter: saring per paket, jenis soal, dan tingkat kesulitan', () => {
  const pkts = filterQuestions(synthetic, baseConfig({ packetIds: ['p1'] }));
  assert.deepEqual(pkts.map((q) => q.id), ['mcq-1', 'mcq-2']);

  const onlyUraian = filterQuestions(
    synthetic,
    baseConfig({ packetIds: ['p1', 'p2'], includeMcq: false, includeUraian: true })
  );
  assert.deepEqual(onlyUraian.map((q) => q.id), ['ur-1']);

  const hots = filterQuestions(
    synthetic,
    baseConfig({ packetIds: ['p1', 'p2'], difficulties: ['HOTS'] })
  );
  assert.deepEqual(hots.map((q) => q.id), ['mcq-2']);

  const none = filterQuestions(
    synthetic,
    baseConfig({ packetIds: ['p1'], includeMcq: false, includeUraian: false })
  );
  assert.equal(none.length, 0);
});

test('filter: sumber baris kisi memakai pemetaan presisi (r dari n ≠ unsur berbeda ≠ siklis)', () => {
  const q: QuestionItem[] = [
    { ...synthetic[2], id: 't1', topic: 'Permutasi Unsur Berbeda' },
    { ...synthetic[2], id: 't2', topic: 'Permutasi Siklis' },
    { ...synthetic[2], id: 't3', topic: 'Kombinasi' },
  ];
  const res = filterQuestions(
    q,
    baseConfig({
      sourceKind: 'topic',
      packetIds: [],
      kisiRowIds: ['permutasi-unsur-berbeda'],
    })
  );
  assert.deepEqual(res.map((x) => x.id), ['t1']);

  const resSiklis = filterQuestions(
    q,
    baseConfig({
      sourceKind: 'topic',
      packetIds: [],
      kisiRowIds: ['permutasi-siklis'],
    })
  );
  assert.deepEqual(resSiklis.map((x) => x.id), ['t2']);

  // Integrasi data nyata: baris r dari n tidak menyedot unsur berbeda.
  const real = filterQuestions(
    ALL_QUESTIONS,
    baseConfig({ sourceKind: 'topic', packetIds: [], kisiRowIds: ['permutasi-r-dari-n'] })
  );
  assert.ok(real.length >= 10);
  assert.ok(real.every((x) => x.topic !== 'Permutasi Unsur Berbeda'));
  assert.ok(real.some((x) => x.id === 'pgk-5'));
});

test('pick: count kecil → jumlah tepat tanpa duplikat; count 0 → semua', () => {
  const rng = () => 0.5;
  const picked = pickQuestions(synthetic, 2, rng);
  assert.equal(picked.length, 2);
  assert.equal(new Set(picked.map((q) => q.id)).size, 2);

  const all = pickQuestions(synthetic, 0, rng);
  assert.equal(all.length, 3);

  const over = pickQuestions(synthetic, 99, rng);
  assert.equal(over.length, 3);

  // shuffle deterministik dengan rng tetap tetap berupa permutasi
  const sh = shuffle([1, 2, 3, 4], () => 0.99);
  assert.equal(sh.length, 4);
  assert.deepEqual([...sh].sort(), [1, 2, 3, 4]);
});

test('createExam: deadline = now + durasi, status running, id soal terkunci', () => {
  const now = 1_000_000;
  const st = createExam(
    baseConfig({ count: 2, durationMin: 15, packetIds: ['p1'] }),
    synthetic,
    now
  );
  assert.equal(st.status, 'running');
  assert.equal(st.deadline, now + 15 * 60_000);
  assert.equal(st.questionIds.length, 2);
  assert.equal(st.current, 0);
  assert.deepEqual(st.answers, {});
});

test('timer: remainingMs & isExpired di batas waktu', () => {
  const st = createExam(baseConfig({ durationMin: 10 }), synthetic, 0);
  assert.equal(remainingMs(st, 0), 10 * 60_000);
  assert.equal(remainingMs(st, 999_999_999), 0);
  assert.equal(isExpired(st, 9 * 60_000), false);
  assert.equal(isExpired(st, 10 * 60_000), true);
  // sudah submitted → tidak dianggap expired lagi
  const done = { ...st, status: 'submitted' as const };
  assert.equal(isExpired(done, 99_999_999), false);
});

test('tally: menghitung terjawab MCQ & uraian + penanda', () => {
  const st = createExam(baseConfig({ packetIds: ['p1', 'p2'] }), synthetic, 0);
  const withAnswers = {
    ...st,
    answers: {
      'mcq-1': { option: 'A' },
      'ur-1': { text: '  ' }, // whitespace = kosong
    },
    marked: ['mcq-2'],
  };
  const t = tally(withAnswers, synthetic);
  assert.equal(t.total, 3);
  assert.equal(t.answered, 1);
  assert.equal(t.marked, 1);
  assert.equal(t.mcqTotal, 2);
  assert.equal(t.mcqAnswered, 1);
  assert.equal(t.uraianTotal, 1);
  assert.equal(t.uraianAnswered, 0);
});

test('answerIsEmpty membedakan opsi/teks kosong vs terisi', () => {
  assert.equal(answerIsEmpty(undefined), true);
  assert.equal(answerIsEmpty({}), true);
  assert.equal(answerIsEmpty({ option: 'A' }), false);
  assert.equal(answerIsEmpty({ text: 'x' }), false);
  assert.equal(answerIsEmpty({ text: '   ' }), true);
});

test('gradeExam: MCQ dinilai, uraian SELALU belum dinilai, agregasi per topik', () => {
  const st = createExam(baseConfig({ packetIds: ['p1', 'p2'] }), synthetic, 0);
  const state = {
    ...st,
    status: 'expired' as const,
    answers: {
      'mcq-1': { option: 'A' }, // benar
      'mcq-2': { option: 'A' }, // salah (kunci B)
      // ur-1 tidak dijawab
    },
    submittedAt: 123,
  };
  const r = gradeExam(state, synthetic);
  assert.equal(r.status, 'expired');
  assert.equal(r.score.correct, 1);
  assert.equal(r.score.wrongMcq, 1);
  assert.equal(r.score.unansweredMcq, 0);
  assert.equal(r.score.totalMcq, 2);
  // uraian:1 soal, tidak dijawab → ungraded tetap 1, tidak pernah masuk skor
  assert.equal(r.uraian.total, 1);
  assert.equal(r.uraian.answered, 0);
  assert.equal(r.uraian.ungraded, 1);

  // topik: Peluang Sederhana (1 mcq benar), Peluang Bersyarat (1 mcq salah), Kombinasi (1 uraian)
  const byTopic = Object.fromEntries(r.byTopic.map((t) => [t.topic, t]));
  assert.equal(byTopic['Peluang Sederhana'].mcqCorrect, 1);
  assert.equal(byTopic['Peluang Bersyarat'].mcqCorrect, 0);
  assert.equal(byTopic['Kombinasi'].uraianTotal, 1);
  assert.equal(byTopic['Kombinasi'].mcqTotal, 0);

  // uraian dijawab pun tetap "belum dinilai" — tidak menambah skor
  const state2 = {
    ...state,
    answers: { ...state.answers, 'ur-1': { text: 'jawabanku' } },
  };
  const r2 = gradeExam(state2, synthetic);
  assert.equal(r2.uraian.answered, 1);
  assert.equal(r2.uraian.ungraded, 1);
  assert.equal(r2.score.correct, 1); // skor tidak berubah karena uraian
});

test('parseExamState: struktur valid diterima, rusak ditolak', () => {
  const st = createExam(baseConfig(), synthetic, 5);
  const back = parseExamState(JSON.parse(JSON.stringify(st)));
  assert.ok(back);
  assert.equal(back.deadline, st.deadline);

  assert.equal(parseExamState(null), null);
  assert.equal(parseExamState({ schemaVersion: 99 }), null);
  assert.equal(parseExamState({ ...st, status: 'ngawur' }), null);
  const badAnswers = { ...st, answers: { q: 42 } };
  assert.equal(parseExamState(badAnswers), null);
  const badConfig = { ...st, config: { ...st.config, sourceKind: 'pos' } };
  assert.equal(parseExamState(badConfig), null);
});

test('integrasi: pool dari data nyata — paket kuis peluang hanya berisi soal paket itu', () => {
  const cfg = baseConfig({ packetIds: ['kuis-peluang-10'], count: 5 });
  const pool = filterQuestions(ALL_QUESTIONS, cfg);
  assert.equal(pool.length, QUESTION_PACKETS.find((p) => p.id === 'kuis-peluang-10')?.questionCount);
  const exam = createExam(cfg, ALL_QUESTIONS, Date.now());
  assert.equal(exam.questionIds.length, 5);
  const byId = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
  for (const id of exam.questionIds) {
    assert.equal(byId.get(id)?.packetId, 'kuis-peluang-10');
  }
});
