import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRACTICE_KEY,
  PREFS_KEY,
  EXAM_KEY,
  clearPractice,
  defaultPractice,
  loadExamRaw,
  loadPractice,
  loadPrefs,
  parseExam,
  parsePrefs,
  parsePractice,
  saveExamRaw,
  savePractice,
  savePrefs,
  clearExam,
} from './progressStorage';

/** localStorage tiruan untuk tes (node tidak punya localStorage). */
function mockStorage() {
  const map = new Map<string, string>();
  return {
    store: map,
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
    removeItem: (k: string) => void map.delete(k),
  };
}

type StorageMock = ReturnType<typeof mockStorage>;

function withStorage<T>(s: StorageMock | null, fn: () => T): T {
  const g = globalThis as unknown as { localStorage?: StorageMock };
  const prev = g.localStorage;
  if (s) g.localStorage = s;
  else delete g.localStorage;
  try {
    return fn();
  } finally {
    if (prev !== undefined) g.localStorage = prev;
    else delete g.localStorage;
  }
}

test('practice: roundtrip save → load mempertahankan seluruh field', () => {
  const s = mockStorage();
  withStorage(s, () => {
    const p = defaultPractice();
    p.selectedOptions = { 'q-1': 'B', 'q-2': 'A' };
    p.openSolutions = { 'q-1': true };
    p.revealed = { 'q-1': true };
    p.filters = { packet: 'drill-peluang-41', category: 'peluang', difficulty: 'HOTS', search: 'anuitas', sub: '' };
    savePractice(p);
    const back = loadPractice();
    assert.ok(back);
    assert.deepEqual(back.selectedOptions, { 'q-1': 'B', 'q-2': 'A' });
    assert.deepEqual(back.openSolutions, { 'q-1': true });
    assert.deepEqual(back.revealed, { 'q-1': true });
    assert.equal(back.filters.packet, 'drill-peluang-41');
    assert.equal(back.filters.search, 'anuitas');
    assert.equal(s.store.has(PRACTICE_KEY), true);
  });
});

test('practice: JSON korup → null (bukan throw, bukan default diam-diam)', () => {
  assert.equal(parsePractice('not-json{'), null);
  assert.equal(parsePractice('null'), null);
  assert.equal(parsePractice('[1,2,3]'), null);
  assert.equal(parsePractice(JSON.stringify({ schemaVersion: 2 })), null);
  const missingFilters = JSON.stringify({
    schemaVersion: 1,
    updatedAt: 1,
    selectedOptions: {},
    openSolutions: {},
    revealed: {},
  });
  assert.equal(parsePractice(missingFilters), null);
});

test('practice: tanpa localStorage → load/save/clear tidak melempar', () => {
  withStorage(null, () => {
    assert.equal(loadPractice(), null);
    savePractice(defaultPractice());
    clearPractice();
  });
});

test('practice: clear hanya menghapus key aplikasi', () => {
  const s = mockStorage();
  s.store.set('user-data-lain', 'harus tetap ada');
  withStorage(s, () => {
    savePractice(defaultPractice());
    clearPractice();
    assert.equal(s.store.has(PRACTICE_KEY), false);
    assert.equal(s.store.get('user-data-lain'), 'harus tetap ada');
  });
});

test('prefs: mode latihan roundtrip + validasi', () => {
  const s = mockStorage();
  withStorage(s, () => {
    savePrefs({ schemaVersion: 1, practiceMode: 'hidden' });
    assert.deepEqual(loadPrefs(), { schemaVersion: 1, practiceMode: 'hidden' });
    assert.equal(parsePrefs(JSON.stringify({ schemaVersion: 1, practiceMode: 'asal' })), null);
    assert.equal(parsePrefs('{"broken'), null);
    assert.equal(parsePrefs(null), null);
  });
});

test('exam: raw save/load + parse gagal untuk nilai rusak; clearExam tidak menyentuh key lain', () => {
  const s = mockStorage();
  withStorage(s, () => {
    savePractice(defaultPractice());
    savePrefs({ schemaVersion: 1, practiceMode: 'instant' });
    const state = { schemaVersion: 1, questionIds: ['a'] };
    saveExamRaw(state);
    const raw = loadExamRaw();
    assert.ok(raw);
    const ok = parseExam(raw, (v) =>
      typeof v === 'object' && v !== null ? (v as { schemaVersion: number }) : null
    );
    assert.equal(ok?.schemaVersion, 1);
    assert.equal(parseExam('{"bad', () => null), null);
    assert.equal(parseExam(null, () => null), null);
    clearExam();
    assert.equal(s.store.has(EXAM_KEY), false);
    assert.equal(s.store.has(PRACTICE_KEY), true);
    assert.equal(s.store.has(PREFS_KEY), true);
  });
});
