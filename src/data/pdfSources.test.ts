import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PDF_BY_MATERI, PDF_BY_PACKET, allPdfEntries, pdfHref } from './pdfSources';
import { QUESTION_PACKETS } from './packets';

const PDF_DIR = path.resolve('public/assets/aistudio');

test('pdfSources: setiap file yang dipetakan ADA di disk', () => {
  const disk = new Set(fs.readdirSync(PDF_DIR));
  for (const entry of allPdfEntries()) {
    assert.ok(disk.has(entry.file), `file hilang di disk: ${entry.file}`);
  }
});

test('pdfSources: seluruh PDF di disk terpetakan — tidak ada yang yatim', () => {
  const disk = fs.readdirSync(PDF_DIR).filter((f) => f.endsWith('.pdf'));
  const mapped = new Set(allPdfEntries().map((e) => e.file));
  const orphans = disk.filter((f) => !mapped.has(f));
  assert.deepEqual(orphans, [], `PDF tanpa pemetaan: ${orphans.join(', ')}`);
});

test('pdfSources: setiap paket punya PDF dan tidak ada file dipakai dua paket', () => {
  const ids = Object.keys(PDF_BY_PACKET);
  assert.deepEqual(
    [...ids].sort(),
    QUESTION_PACKETS.map((p) => p.id).sort()
  );
  const files = Object.values(PDF_BY_PACKET).map((e) => e.file);
  assert.equal(new Set(files).size, files.length, 'ada file dipakai >1 paket');
  // materi-anuitas tidak boleh menimpa file paket
  for (const e of Object.values(PDF_BY_MATERI)) {
    assert.ok(!files.includes(e.file), `file materi bentrok paket: ${e.file}`);
  }
});

test('pdfSources: href membentuk path aset yang benar', () => {
  const h = pdfHref('contoh.pdf');
  assert.ok(h.endsWith('/assets/aistudio/contoh.pdf'), h);
  assert.ok(!h.includes('//assets'), 'jangan ada double slash di tengah');
});
