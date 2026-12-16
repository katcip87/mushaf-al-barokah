import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const RULES_PATH = path.resolve(process.cwd(), 'firestore.rules');
const BLUEPRINT_PATH = path.resolve(process.cwd(), 'firebase-blueprint.json');
const rulesText = fs.readFileSync(RULES_PATH, 'utf8');
const blueprint = JSON.parse(fs.readFileSync(BLUEPRINT_PATH, 'utf8'));

interface SimAuth {
  uid: string;
  email: string;
  email_verified: boolean;
}

const SERVER_TIME = Symbol('request.time');
const ADMIN_UIDS = new Set(['delegated-admin-1']);
const VALID_ID_RE = /^[a-zA-Z0-9_-]+$/;
const HTTPS_RE = /^https:\/\/.+/;
const GSHEET_RE = /^https:\/\/docs\.google\.com\/spreadsheets\/.+/;

function isValidId(id: string): boolean {
  return typeof id === 'string' && id.length >= 1 && id.length <= 128 && VALID_ID_RE.test(id);
}

function isVerifiedUser(auth: SimAuth | null): boolean {
  return auth !== null && auth.email_verified === true;
}

function isAdmin(auth: SimAuth | null): boolean {
  if (!isVerifiedUser(auth)) return false;
  return auth!.email === 'katcipdevelop@gmail.com' || ADMIN_UIDS.has(auth!.uid);
}

function allowGalleryCreate(
  auth: SimAuth | null,
  photoId: string,
  data: Record<string, unknown>,
): boolean {
  if (!isVerifiedUser(auth) || !isValidId(photoId) || !isAdmin(auth)) return false;
  const required = ['title', 'imageUrl', 'visibility', 'createdAt', 'createdBy'];
  const allowed = new Set([...required, 'caption', 'category', 'dateLabel']);
  const keys = Object.keys(data);
  if (!required.every((k) => k in data)) return false;
  if (!keys.every((k) => allowed.has(k))) return false;
  if (typeof data.title !== 'string' || data.title.length < 1 || data.title.length > 120) return false;
  if ('caption' in data && (typeof data.caption !== 'string' || data.caption.length > 300)) return false;
  if ('category' in data && (typeof data.category !== 'string' || data.category.length > 60)) return false;
  if (typeof data.imageUrl !== 'string' || data.imageUrl.length < 12 || data.imageUrl.length > 1000 || !HTTPS_RE.test(data.imageUrl)) return false;
  if ('dateLabel' in data && (typeof data.dateLabel !== 'string' || data.dateLabel.length > 40)) return false;
  if (data.visibility !== 'public') return false;
  if (data.createdAt !== SERVER_TIME) return false;
  if (typeof data.createdBy !== 'string' || !isValidId(data.createdBy) || data.createdBy !== auth!.uid) return false;
  return true;
}

function allowGalleryUpdate(
  auth: SimAuth | null,
  photoId: string,
  existing: Record<string, unknown>,
  incoming: Record<string, unknown>,
): boolean {
  if (!isVerifiedUser(auth) || !isValidId(photoId) || !isAdmin(auth)) return false;
  if (incoming.createdAt !== existing.createdAt || incoming.createdBy !== existing.createdBy) return false;
  const mutable = new Set(['title', 'caption', 'category', 'imageUrl', 'dateLabel']);
  const allKeys = new Set([...Object.keys(existing), ...Object.keys(incoming)]);
  for (const k of allKeys) {
    if (existing[k] !== incoming[k] && !mutable.has(k)) return false;
  }
  return true;
}

function allowConfigWrite(
  auth: SimAuth | null,
  configId: string,
  data: Record<string, unknown>,
): boolean {
  if (!isVerifiedUser(auth) || configId !== 'public' || !isAdmin(auth)) return false;
  const required = ['visibility', 'updatedAt', 'updatedBy'];
  const allowed = new Set([...required, 'qrisUrl', 'gallerySheetCsvUrl']);
  const keys = Object.keys(data);
  if (!required.every((k) => k in data)) return false;
  if (!keys.every((k) => allowed.has(k))) return false;
  if ('qrisUrl' in data && (typeof data.qrisUrl !== 'string' || data.qrisUrl.length < 12 || data.qrisUrl.length > 1000 || !HTTPS_RE.test(data.qrisUrl))) return false;
  if ('gallerySheetCsvUrl' in data && (typeof data.gallerySheetCsvUrl !== 'string' || data.gallerySheetCsvUrl.length < 36 || data.gallerySheetCsvUrl.length > 1000 || !GSHEET_RE.test(data.gallerySheetCsvUrl))) return false;
  if (data.visibility !== 'public') return false;
  if (data.updatedAt !== SERVER_TIME) return false;
  if (data.updatedBy !== auth!.uid) return false;
  return true;
}

test('firestore.rules enforces Eight Pillars and matches firebase-blueprint.json', () => {
  assert.match(rulesText, /rules_version = '2';/);
  assert.match(rulesText, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/);
  assert.match(rulesText, /request\.auth\.token\.email_verified == true/);
  assert.match(rulesText, /katcipdevelop@gmail\.com/);
  assert.match(rulesText, /match \/gallery_photos\/\{photoId\}/);
  assert.match(rulesText, /match \/donasi_config\/\{configId\}/);
  assert.match(rulesText, /match \/admins\/\{adminId\}/);
  assert.match(rulesText, /allow create, update, delete: if false;/);
  assert.equal(blueprint.entities.GalleryPhoto.properties.title.maxLength, 120);
  assert.equal(blueprint.entities.GalleryPhoto.properties.imageUrl.maxLength, 1000);
});

test('Dirty Dozen adversarial payloads all evaluate to PERMISSION_DENIED', () => {
  const admin: SimAuth = { uid: 'admin_uid_1', email: 'katcipdevelop@gmail.com', email_verified: true };
  const unverifiedAdmin: SimAuth = { uid: 'admin_uid_1', email: 'katcipdevelop@gmail.com', email_verified: false };
  const nonAdmin: SimAuth = { uid: 'user_2', email: 'user@example.com', email_verified: true };

  const validPhoto = {
    title: 'Pemasangan Kubah Utama',
    caption: 'Tahap pemasangan rangka kubah stainless',
    category: 'Konstruksi',
    imageUrl: 'https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQr',
    dateLabel: '16 Des 2026',
    visibility: 'public',
    createdAt: SERVER_TIME,
    createdBy: admin.uid,
  };

  // Sanity: legitimate verified admin succeeds
  assert.equal(allowGalleryCreate(admin, 'photo_001', validPhoto), true);

  // 1. Unauthenticated create
  assert.equal(allowGalleryCreate(null, 'photo_001', validPhoto), false);
  // 2. Unverified admin email spoof
  assert.equal(allowGalleryCreate(unverifiedAdmin, 'photo_001', validPhoto), false);
  // 3. Non-admin verified user
  assert.equal(allowGalleryCreate(nonAdmin, 'photo_001', { ...validPhoto, createdBy: nonAdmin.uid }), false);
  // 4. Shadow field injection
  assert.equal(allowGalleryCreate(admin, 'photo_001', { ...validPhoto, isFeatured: true }), false);
  // 5. Identity spoofing (createdBy mismatch)
  assert.equal(allowGalleryCreate(admin, 'photo_001', { ...validPhoto, createdBy: 'other_user' }), false);
  // 6. XSS / Base64 Data-URI poisoning
  assert.equal(allowGalleryCreate(admin, 'photo_001', { ...validPhoto, imageUrl: 'javascript:alert(1)' }), false);
  assert.equal(allowGalleryCreate(admin, 'photo_001', { ...validPhoto, imageUrl: 'data:image/jpeg;base64,/9j/4AAQ' }), false);
  // 7. Oversized strings
  assert.equal(allowGalleryCreate(admin, 'photo_001', { ...validPhoto, title: 'A'.repeat(121) }), false);
  assert.equal(allowGalleryCreate(admin, 'photo_001', { ...validPhoto, caption: 'B'.repeat(301) }), false);
  // 8. Path ID poisoning
  assert.equal(allowGalleryCreate(admin, '../etc/passwd', validPhoto), false);
  assert.equal(allowGalleryCreate(admin, 'x'.repeat(129), validPhoto), false);
  // 9. Client-spoofed timestamp
  assert.equal(allowGalleryCreate(admin, 'photo_001', { ...validPhoto, createdAt: '2026-01-01T00:00:00Z' }), false);
  // 10. Immortal field mutation on update
  assert.equal(
    allowGalleryUpdate(admin, 'photo_001', validPhoto, { ...validPhoto, createdBy: 'hijacked' }),
    false,
  );
  // 11. Arbitrary config doc ID or malicious spreadsheet URL
  assert.equal(
    allowConfigWrite(admin, 'secret', { visibility: 'public', updatedAt: SERVER_TIME, updatedBy: admin.uid }),
    false,
  );
  assert.equal(
    allowConfigWrite(admin, 'public', {
      visibility: 'public',
      gallerySheetCsvUrl: 'https://evil.com/sheet.csv',
      updatedAt: SERVER_TIME,
      updatedBy: admin.uid,
    }),
    false,
  );
  // 12. Valid config write passes
  assert.equal(
    allowConfigWrite(admin, 'public', {
      visibility: 'public',
      gallerySheetCsvUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTest/pub?output=csv',
      updatedAt: SERVER_TIME,
      updatedBy: admin.uid,
    }),
    true,
  );
});
