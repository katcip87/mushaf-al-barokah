import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPrintPaginationConfig,
  MeasureTextFn,
  paginatePrintBlocks,
  PrintBlockInput,
  wrapTextToVisualLines,
} from './printBookPaginator';

const mockMeasure: MeasureTextFn = (text, style) => {
  const factor = style.fontFamily === 'arabic' ? 0.45 : style.bold ? 0.56 : 0.5;
  return text.length * style.fontSizePx * factor;
};

test('wrapTextToVisualLines breaks long text cleanly on word boundaries without losing words', () => {
  const sentence =
    'Subhanal-lazi khalaqal-azwaja kullaha mimma tumbitul-ardu wa min anfusihim wa mimma la yalamun.';
  const lines = wrapTextToVisualLines(
    sentence,
    240,
    { fontSizePx: 14, fontFamily: 'sans', bold: true, italic: true },
    mockMeasure,
    { prefix: '36. ', safetyFactor: 0.96 }
  );

  assert.ok(lines.length >= 2, 'should wrap into multiple lines');
  assert.equal(lines[0].hasPrefix, true);
  assert.equal(lines[1].hasPrefix, false);
  assert.equal(lines.map((l) => l.text).join(' '), sentence);
});

test('paginatePrintBlocks splits a long ayah across pages so no big empty space remains at bottom', () => {
  const cfg = buildPrintPaginationConfig(390, 520, 26);
  const longArab = Array.from({ length: 40 }, () => 'وَالشَّمْسُ').join(' ');
  const blocks: PrintBlockInput[] = [
    {
      id: 'ayah-1-arab',
      itemId: 'ayah-1',
      ayahNumber: 1,
      kind: 'arab',
      text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      suffixMarkerNumber: 1,
      marginBottomPx: 6,
    },
    {
      id: 'ayah-1-latin',
      itemId: 'ayah-1',
      ayahNumber: 1,
      kind: 'latin',
      prefix: '1. ',
      text: 'Bismillahir-rahmanir-rahim.',
      marginBottomPx: 4,
    },
    {
      id: 'ayah-1-trans',
      itemId: 'ayah-1',
      ayahNumber: 1,
      kind: 'translation',
      text: 'Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang.',
      indentLeftPx: 16,
      marginBottomPx: 14,
    },
    {
      id: 'ayah-2-arab',
      itemId: 'ayah-2',
      ayahNumber: 2,
      kind: 'arab',
      text: longArab,
      suffixMarkerNumber: 2,
      marginBottomPx: 6,
    },
    {
      id: 'ayah-2-trans',
      itemId: 'ayah-2',
      ayahNumber: 2,
      kind: 'translation',
      text: 'Terjemahan ayat kedua yang panjang untuk menguji aliran halaman.',
      indentLeftPx: 16,
    },
  ];

  const pages = paginatePrintBlocks(blocks, cfg, mockMeasure);
  assert.ok(pages.length >= 2, 'long ayah should span multiple pages');

  // Page 1 must ALREADY begin ayah-2 instead of leaving empty bottom space
  const page1Ayah2 = pages[0].find((f) => f.blockId === 'ayah-2-arab');
  assert.ok(page1Ayah2, 'ayah-2 should start on page 1 to fill remaining space');
  assert.equal(page1Ayah2.isContinuation, false);
  assert.equal(page1Ayah2.isContinuedOnNext, true);
  assert.equal(page1Ayah2.suffixMarkerNumber, undefined, 'marker must only appear on final fragment');

  // Reconstructed text across all fragments of ayah-2-arab must equal original text completely
  const allAyah2Parts = pages
    .flat()
    .filter((f) => f.blockId === 'ayah-2-arab');
  assert.ok(allAyah2Parts.length >= 2);
  assert.equal(allAyah2Parts.map((p) => p.text).join(' '), longArab);
  assert.equal(allAyah2Parts[allAyah2Parts.length - 1].suffixMarkerNumber, 2);
  assert.equal(allAyah2Parts[allAyah2Parts.length - 1].isContinuedOnNext, false);
});

test('paginatePrintBlocks prevents orphan section headings at the very bottom of a page', () => {
  const cfg = {
    contentWidthPx: 340,
    contentHeightPx: 190,
    arabFontSizePx: 24,
    arabLineHeightPx: 48,
    latinFontSizePx: 13,
    latinLineHeightPx: 20,
    transFontSizePx: 13,
    transLineHeightPx: 20,
  };

  const blocks: PrintBlockInput[] = [
    {
      id: 'p1-arab',
      itemId: 'p1',
      kind: 'arab',
      text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ',
      marginBottomPx: 6,
    },
    {
      id: 'p1-trans',
      itemId: 'p1',
      kind: 'translation',
      text: 'Mahasuci Allah dan segala puji bagi-Nya, Mahasuci Allah Yang Maha Agung.',
      marginBottomPx: 12,
    },
    {
      id: 'h2',
      itemId: 'sec2',
      sectionId: 'sec2',
      kind: 'heading',
      title: 'Bagian Kedua',
      fixedHeightPx: 30,
      marginTopPx: 10,
      marginBottomPx: 6,
    },
    {
      id: 'p2-arab',
      itemId: 'sec2',
      sectionId: 'sec2',
      kind: 'arab',
      text: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ',
    },
  ];

  const pages = paginatePrintBlocks(blocks, cfg, mockMeasure);
  assert.equal(pages.length, 2);
  // Heading h2 must NOT be orphaned alone at bottom of page 1; it must move to page 2 with p2-arab
  assert.equal(pages[0].some((f) => f.blockId === 'h2'), false);
  assert.equal(pages[1][0].blockId, 'h2');
  assert.equal(pages[1][1].blockId, 'p2-arab');
});
