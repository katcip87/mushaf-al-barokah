import test from 'node:test';
import assert from 'node:assert/strict';
import { BARZANJI_SECTIONS } from './barzanjiData';
import {
  buildPrintPaginationConfig,
  paginatePrintBlocks,
  PrintBlockInput,
} from '../utils/printBookPaginator';

test('BARZANJI_SECTIONS includes all 19 Rawi, Mahalul Qiyam, and Doa Penutup in order', () => {
  assert.equal(BARZANJI_SECTIONS.length, 21);

  for (let i = 1; i <= 19; i++) {
    const rawi = BARZANJI_SECTIONS.find((s) => s.id === `rawi-${i}`);
    assert.ok(rawi, `Missing rawi-${i}`);
    assert.ok(rawi.paragraphs.length >= 2, `rawi-${i} should have complete paragraphs`);
    assert.equal(rawi.hasResponse, true, `rawi-${i} should include Ta'tirah response`);
    assert.ok(rawi.responseArabic && rawi.responseArabic.includes('عَطِّرِ'));
  }

  const mahalulIdx = BARZANJI_SECTIONS.findIndex((s) => s.id === 'mahalul-qiyam');
  const rawi4Idx = BARZANJI_SECTIONS.findIndex((s) => s.id === 'rawi-4');
  const rawi5Idx = BARZANJI_SECTIONS.findIndex((s) => s.id === 'rawi-5');
  assert.equal(mahalulIdx, rawi4Idx + 1, 'Mahalul Qiyam should follow Rawi 4');
  assert.equal(rawi5Idx, mahalulIdx + 1, 'Rawi 5 should follow Mahalul Qiyam');

  const doa = BARZANJI_SECTIONS[BARZANJI_SECTIONS.length - 1];
  assert.equal(doa.id, 'doa-maulid');
  assert.ok(doa.paragraphs.length >= 4, 'Doa Maulid should be complete');
});

test('Rawi 1 contains the exact opening jawapan, Bismillah, and complete Abtadiul Imla text', () => {
  const rawi1 = BARZANJI_SECTIONS[0];
  assert.equal(rawi1.id, 'rawi-1');
  assert.equal(
    rawi1.openingArabic,
    '﴿الْجَنَّةُ وَنَعِيْمُهَا سَعْدٌ لِمَنْ يُصَلِّيْ وَيُسَلِّمُ وَيُبَارِكُ عَلَيْهِ﴾'
  );
  const fullArab = rawi1.paragraphs.map((p) => p.arab).join(' ');
  assert.ok(fullArab.includes('بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ'));
  assert.ok(fullArab.includes('أَبْتَدِئُ الْإِمْلَاءَ بِاسْمِ الذَّاتِ الْعَلِيَّةِ'));
  assert.ok(fullArab.includes('فَإِنَّهُ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ'));
});

test('Every paragraph across all 21 sections has non-empty Arabic, Latin, and Indonesian translation', () => {
  for (const sec of BARZANJI_SECTIONS) {
    for (const p of sec.paragraphs) {
      assert.ok(p.arab.trim().length > 20, `Empty/short Arab in ${sec.id}`);
      assert.ok((p.latin ?? '').trim().length > 20, `Empty/short Latin in ${sec.id}`);
      assert.ok(p.translation.trim().length > 20, `Empty/short translation in ${sec.id}`);
    }
  }
});

test('Continuous print-book paginator paginates all 21 Barzanji sections with every heading reachable', () => {
  const blocks: PrintBlockInput[] = [];
  for (const sec of BARZANJI_SECTIONS) {
    blocks.push({
      id: `sec-heading-${sec.id}`,
      itemId: sec.id,
      sectionId: sec.id,
      kind: 'heading',
      title: sec.title,
      subtitle: sec.subtitle,
      fixedHeightPx: 30,
      marginTopPx: 14,
      marginBottomPx: 8,
    });
    sec.paragraphs.forEach((p, idx) => {
      blocks.push({
        id: `${sec.id}-p${idx}-arab`,
        itemId: `${sec.id}-p${idx}`,
        sectionId: sec.id,
        kind: 'arab',
        text: p.arab,
        marginTopPx: 4,
        marginBottomPx: 6,
      });
      if (p.latin) {
        blocks.push({
          id: `${sec.id}-p${idx}-latin`,
          itemId: `${sec.id}-p${idx}`,
          sectionId: sec.id,
          kind: 'latin',
          text: p.latin,
          marginBottomPx: 4,
        });
      }
      blocks.push({
        id: `${sec.id}-p${idx}-trans`,
        itemId: `${sec.id}-p${idx}`,
        sectionId: sec.id,
        kind: 'translation',
        text: p.translation,
        indentLeftPx: 14,
        marginBottomPx: 8,
      });
    });
  }

  const config = buildPrintPaginationConfig(390, 844, 25);
  const sheets = paginatePrintBlocks(blocks, config);
  assert.ok(sheets.length >= 25, `Expected multi-page book, got ${sheets.length} sheets`);

  for (const sec of BARZANJI_SECTIONS) {
    const foundIdx = sheets.findIndex((sh) =>
      sh.some((f) => f.sectionId === sec.id && f.kind === 'heading')
    );
    assert.ok(foundIdx >= 0, `Heading for ${sec.id} must appear on a sheet`);
  }
});
