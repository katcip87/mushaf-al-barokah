import test from 'node:test';
import assert from 'node:assert/strict';
import { DOA_BADA_SHOLAT, DOA_KHATAM_QURAN, TAHLIL_STEPS } from './doaTahlilData';
import {
  buildPrintPaginationConfig,
  paginatePrintBlocks,
  PrintBlockInput,
} from '../utils/printBookPaginator';

test('DOA_KHATAM_QURAN matches complete NU Online Du-a-u Khatmil Qur-an (4 sections)', () => {
  assert.equal(DOA_KHATAM_QURAN.length, 4);
  assert.ok(DOA_KHATAM_QURAN[0].arab.includes('تَقَبَّلْ مِنَّآ') || DOA_KHATAM_QURAN[0].arab.includes('تَقَبَّلْ مِنَّآ'));
  assert.ok(DOA_KHATAM_QURAN[1].arab.includes('زَيِّنَّا') || DOA_KHATAM_QURAN[1].arab.includes('زَيِّنَّا'));
  assert.ok(DOA_KHATAM_QURAN[2].arab.includes('بِكُلِّ حَرْفٍ'));
  assert.ok(DOA_KHATAM_QURAN[3].arab.includes('بَلِّغْ ثَوَابَ'));
});

test('DOA_BADA_SHOLAT includes complete wirid (33x tasbih/tahmid/takbir) and full doa', () => {
  assert.ok(DOA_BADA_SHOLAT.length >= 16);
  const tasbih = DOA_BADA_SHOLAT.find((s) => s.id === 'sholat-tasbih-33x');
  const tahmid = DOA_BADA_SHOLAT.find((s) => s.id === 'sholat-tahmid-33x');
  const takbir = DOA_BADA_SHOLAT.find((s) => s.id === 'sholat-takbir-33x');
  assert.equal(tasbih?.repeatTarget, 33);
  assert.equal(tahmid?.repeatTarget, 33);
  assert.equal(takbir?.repeatTarget, 33);
  assert.ok(DOA_BADA_SHOLAT.some((s) => s.arab.includes('تُنْجِيْنَا')));
  assert.ok(DOA_BADA_SHOLAT.some((s) => s.arab.includes('سَلَامَةً فِي الدِّيْنِ')));
});

test('TAHLIL_STEPS matches complete NU Online Tahlil Lengkap (39 steps including Al-Baqarah 284-286 and full Doa Arwah)', () => {
  assert.equal(TAHLIL_STEPS.length, 39);
  assert.ok(TAHLIL_STEPS.some((s) => s.arab.includes('لِلّٰهِ مَا فِى السَّمٰوٰتِ')));
  assert.ok(TAHLIL_STEPS.some((s) => s.arab.includes('حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيْلُ')));
  const dzikir100 = TAHLIL_STEPS.find((s) => s.repeatTarget === 100);
  assert.ok(dzikir100, 'Tahlil should include 100x Laa ilaaha illallaah counter');
  assert.ok(TAHLIL_STEPS[36].arab.includes('تَقَبَّلْ وَأَوْصِلْ ثَوَابَ'));
});

test('All items across Khatam, Ba-da Sholat, and Tahlil have valid Arabic, Latin, and Translation and paginate cleanly', () => {
  const config = buildPrintPaginationConfig(390, 780, 25);

  for (const list of [DOA_KHATAM_QURAN, DOA_BADA_SHOLAT, TAHLIL_STEPS]) {
    const blocks: PrintBlockInput[] = [];
    for (const item of list) {
      assert.ok(item.arab.trim().length >= 8, `Short arab in ${item.id}`);
      assert.ok(item.latin.trim().length >= 8, `Short latin in ${item.id}`);
      assert.ok(item.translation.trim().length >= 8, `Short translation in ${item.id}`);
      assert.equal(item.arab.includes('$'), false, `Unresolved token in ${item.id}`);
      assert.equal(item.translation.includes('$'), false, `Unresolved token in ${item.id}`);

      blocks.push({
        id: `${item.id}-heading`,
        itemId: item.id,
        kind: 'heading',
        title: `${item.order}. ${item.title}`,
        fixedHeightPx: 28,
        marginTopPx: 14,
        marginBottomPx: 4,
      });
      blocks.push({
        id: `${item.id}-arab`,
        itemId: item.id,
        kind: 'arab',
        text: item.arab,
        marginBottomPx: 6,
      });
      blocks.push({
        id: `${item.id}-latin`,
        itemId: item.id,
        kind: 'latin',
        text: item.latin,
        marginBottomPx: 4,
      });
      blocks.push({
        id: `${item.id}-trans`,
        itemId: item.id,
        kind: 'translation',
        text: item.translation,
        indentLeftPx: 14,
        marginBottomPx: 8,
      });
    }

    const sheets = paginatePrintBlocks(blocks, config);
    assert.ok(sheets.length >= 1);
    for (const item of list) {
      const found = sheets.some((sh) => sh.some((f) => f.itemId === item.id && f.kind === 'heading'));
      assert.ok(found, `Item heading ${item.id} must be reachable in paginated sheets`);
    }
  }
});
