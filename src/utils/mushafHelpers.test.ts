import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEveryAyahUrl,
  buildMp3QuranTimingUrl,
  extractOrderedVerseKeys,
  formatVerseLabel,
  parseVerseKey,
  QARI_OPTIONS,
  validateSurahAyahSearch,
} from './mushafHelpers';

test('QARI_OPTIONS contains only Syaikh Mishary Rasyid Alafasy, Syaikh Alaa Aqel, and Syaikh Abdurrahman Elossy', () => {
  assert.deepEqual(
    QARI_OPTIONS.map((q) => q.id),
    ['alafasy', 'alaa_aqel', 'abdurrahman_elossy']
  );
  assert.equal(QARI_OPTIONS[0].label, 'Syaikh Mishary Rasyid Alafasy');
  assert.equal(QARI_OPTIONS[1].label, 'Syaikh Alaa Aqel');
  assert.equal(QARI_OPTIONS[2].label, 'Syaikh Abdurrahman Elossy');
});

test('parseVerseKey validates surah and ayah bounds accurately', () => {
  assert.deepEqual(parseVerseKey('1:1'), { surah: 1, ayah: 1 });
  assert.deepEqual(parseVerseKey('2:255'), { surah: 2, ayah: 255 });
  assert.deepEqual(parseVerseKey('114:6'), { surah: 114, ayah: 6 });
  assert.equal(parseVerseKey('1:8'), null); // Al-Fatihah only has 7 ayahs
  assert.equal(parseVerseKey('115:1'), null);
  assert.equal(parseVerseKey('0:1'), null);
  assert.equal(parseVerseKey('invalid'), null);
});

test('buildEveryAyahUrl formats verified URLs for Mishary, Alaa Aqel, and Abdurrahman Elossy', () => {
  assert.equal(
    buildEveryAyahUrl('1:1', 'alafasy'),
    'https://everyayah.com/data/Alafasy_128kbps/001001.mp3'
  );
  assert.equal(
    buildEveryAyahUrl('2:255', 'alaa_aqel'),
    'https://archive.org/download/quran-ayah-by-ayah-alaa-aqel/000_full_quran.zip/002255.mp3'
  );
  assert.equal(
    buildEveryAyahUrl('114:6', 'abdurrahman_elossy'),
    'https://cdn.mp3quran.net/audio/abdulrahman-oosi/r1/114.mp3'
  );
  assert.equal(
    buildMp3QuranTimingUrl(2, 225),
    'https://www.mp3quran.net/api/v3/ayat_timing?surah=2&read=225'
  );
  assert.equal(buildEveryAyahUrl('999:1', 'alafasy'), null);
});

test('extractOrderedVerseKeys preserves reading order and deduplicates words across lines', () => {
  const lines = [
    { type: 'header' },
    { type: 'bismillah' },
    {
      type: 'text',
      words: [
        { verseKey: '2:1' },
        { verseKey: '2:1' },
        { verseKey: '2:2' },
      ],
    },
    {
      type: 'text',
      words: [
        { verseKey: '2:2' },
        { verseKey: '2:3' },
        { verseKey: '2:3' },
      ],
    },
  ];
  assert.deepEqual(extractOrderedVerseKeys(lines), ['2:1', '2:2', '2:3']);

  // Fallback text ayahs
  assert.deepEqual(
    extractOrderedVerseKeys([], [{ verseKey: '1:1' }, { verseKey: '1:2' }, { verseKey: '1:1' }]),
    ['1:1', '1:2']
  );
});

test('validateSurahAyahSearch validates Surah number (1-114) and Ayah number cleanly', () => {
  const ok = validateSurahAyahSearch('2', '255');
  assert.equal(ok.ok, true);
  assert.equal(ok.surah?.name, 'Al-Baqarah');
  assert.equal(ok.ayah, 255);
  assert.equal(ok.verseKey, '2:255');

  // Default to ayah 1 when ayah input is empty
  const defaultAyah = validateSurahAyahSearch('36', '');
  assert.equal(defaultAyah.ok, true);
  assert.equal(defaultAyah.ayah, 1);
  assert.equal(defaultAyah.verseKey, '36:1');

  // Support shorthand "2:255"
  const shorthand = validateSurahAyahSearch('2:255', '');
  assert.equal(shorthand.ok, true);
  assert.equal(shorthand.verseKey, '2:255');

  // Out-of-bounds ayah
  const badAyah = validateSurahAyahSearch('1', '9');
  assert.equal(badAyah.ok, false);
  assert.match(badAyah.error || '', /1–7 ayat/);

  // Out-of-bounds surah
  const badSurah = validateSurahAyahSearch('120', '1');
  assert.equal(badSurah.ok, false);

  // Empty input
  const empty = validateSurahAyahSearch('', '');
  assert.equal(empty.ok, false);
});

test('formatVerseLabel produces readable Indonesian Surah and Ayah label', () => {
  assert.equal(formatVerseLabel('2:255'), 'QS. Al-Baqarah (2) : Ayat 255');
  assert.equal(formatVerseLabel('1:1'), 'QS. Al-Fatihah (1) : Ayat 1');
});
