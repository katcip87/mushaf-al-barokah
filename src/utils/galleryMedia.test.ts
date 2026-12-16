import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeImageUrl,
  normalizeGoogleSheetCsvUrl,
  isValidHttpsImageUrl,
  isValidGoogleSheetCsvUrl,
  validateAndSanitizeGalleryDraft,
  parseGallerySheetCsv,
} from './galleryMedia';

test('normalizeImageUrl converts Google Drive share URLs into direct lh3 image URLs', () => {
  assert.equal(
    normalizeImageUrl('https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUv/view?usp=sharing'),
    'https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUv',
  );
  assert.equal(
    normalizeImageUrl('https://drive.google.com/open?id=1AbCdEfGhIjKlMnOpQrStUv'),
    'https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUv',
  );
  assert.equal(
    normalizeImageUrl('https://drive.google.com/uc?export=view&id=1AbCdEfGhIjKlMnOpQrStUv'),
    'https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUv',
  );
  assert.equal(
    normalizeImageUrl('https://firebasestorage.googleapis.com/v0/b/mushafal-barokah/o/foto.jpg?alt=media'),
    'https://firebasestorage.googleapis.com/v0/b/mushafal-barokah/o/foto.jpg?alt=media',
  );
});

test('normalizeGoogleSheetCsvUrl converts pubhtml and edit sheet URLs to CSV export', () => {
  assert.equal(
    normalizeGoogleSheetCsvUrl('https://docs.google.com/spreadsheets/d/e/2PACX-1vTest/pubhtml?gid=123&single=true'),
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTest/pub?gid=123&single=true&output=csv',
  );
  assert.equal(
    normalizeGoogleSheetCsvUrl('https://docs.google.com/spreadsheets/d/1AbCdEfGhIjK/edit#gid=456'),
    'https://docs.google.com/spreadsheets/d/1AbCdEfGhIjK/export?format=csv&gid=456',
  );
  assert.equal(
    isValidGoogleSheetCsvUrl('https://docs.google.com/spreadsheets/d/1AbCdEfGhIjK/export?format=csv&gid=456'),
    true,
  );
  assert.equal(isValidGoogleSheetCsvUrl('https://evil.example.com/sheet.csv'), false);
});

test('validateAndSanitizeGalleryDraft enforces strict HTTPS URL and blueprint length bounds', () => {
  const badProto = validateAndSanitizeGalleryDraft({
    title: 'Foto Pondasi',
    imageUrl: 'javascript:alert(1)',
  });
  assert.equal(badProto.ok, false);

  const badBase64 = validateAndSanitizeGalleryDraft({
    title: 'Foto Pondasi',
    imageUrl: 'data:image/jpeg;base64,/9j/4AAQ',
  });
  assert.equal(badBase64.ok, false);

  const emptyTitle = validateAndSanitizeGalleryDraft({
    title: '   ',
    imageUrl: 'https://example.com/foto.jpg',
  });
  assert.equal(emptyTitle.ok, false);

  const ok = validateAndSanitizeGalleryDraft({
    title: '  Pemasangan Kubah  ',
    imageUrl: 'https://drive.google.com/file/d/1XyZaBcDeFgHiJkLmN/view?usp=sharing',
    caption: 'Alhamdulillah selesai tahap 1',
    dateLabel: '16 Des 2026',
  });
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.data.title, 'Pemasangan Kubah');
    assert.equal(ok.data.imageUrl, 'https://lh3.googleusercontent.com/d/1XyZaBcDeFgHiJkLmN');
    assert.equal(ok.data.caption, 'Alhamdulillah selesai tahap 1');
  }
});

test('parseGallerySheetCsv parses valid rows and skips invalid or non-HTTPS rows', () => {
  const csv = [
    'Judul,Link Foto,Keterangan,Tanggal,Kategori',
    'Peletakan Batu Pertama,https://drive.google.com/file/d/1PhotoOneId12345/view?usp=sharing,"Dihadiri warga & tokoh desa",12 Jan 2026,Pondasi',
    'Invalid Row,http://insecure.example.com/a.jpg,Should be ignored,13 Jan 2026,Lainnya',
    'Cor Kolom Utama,https://example.com/kolom.jpg,Gotong royong warga,20 Feb 2026,Struktur',
  ].join('\n');

  const items = parseGallerySheetCsv(csv);
  assert.equal(items.length, 2);
  assert.equal(items[0].title, 'Peletakan Batu Pertama');
  assert.equal(items[0].imageUrl, 'https://lh3.googleusercontent.com/d/1PhotoOneId12345');
  assert.equal(items[0].caption, 'Dihadiri warga & tokoh desa');
  assert.equal(items[1].title, 'Cor Kolom Utama');
  assert.equal(isValidHttpsImageUrl(items[1].imageUrl), true);
});
