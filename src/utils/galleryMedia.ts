// Pure media & gallery validation helpers synchronized verbatim with firebase-blueprint.json

export const GALLERY_LIMITS = {
  titleMin: 1,
  titleMax: 120,
  captionMax: 300,
  categoryMax: 60,
  dateLabelMax: 40,
  urlMin: 12,
  urlMax: 1000,
} as const;

export const HTTPS_URL_PATTERN = /^https:\/\/.+/;
export const GOOGLE_SHEET_URL_PATTERN = /^https:\/\/docs\.google\.com\/spreadsheets\/.+/;

export const DEFAULT_QRIS_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-02-19_at_02.05.03_00932e2b.jpeg';

export interface GalleryPhotoItem {
  id: string;
  title: string;
  caption?: string;
  category?: string;
  imageUrl: string;
  dateLabel?: string;
  source: 'firebase' | 'spreadsheet' | 'bundled';
  createdAtMs: number;
}

export interface GalleryDraftInput {
  title: string;
  imageUrl: string;
  caption?: string;
  category?: string;
  dateLabel?: string;
}

export interface SanitizedGalleryDraft {
  title: string;
  imageUrl: string;
  caption?: string;
  category?: string;
  dateLabel?: string;
}

/**
 * Normalizes a user-pasted image URL so Google Drive share links render directly as images
 * without CORS/HTML wrapper errors.
 *
 * Supported Google Drive formats:
 * - https://drive.google.com/file/d/<FILE_ID>/view?usp=sharing
 * - https://drive.google.com/open?id=<FILE_ID>
 * - https://drive.google.com/uc?id=<FILE_ID>&export=view
 * - https://drive.google.com/thumbnail?id=<FILE_ID>
 */
export function normalizeImageUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  // Match /file/d/<ID>
  const fileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,})/);
  if (fileMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${fileMatch[1]}`;
  }

  // Match ?id=<ID> or &id=<ID> on drive.google.com
  if (/drive\.google\.com\//i.test(trimmed)) {
    const idMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
    if (idMatch?.[1]) {
      return `https://lh3.googleusercontent.com/d/${idMatch[1]}`;
    }
  }

  return trimmed;
}

/**
 * Converts a standard Google Sheets share/edit URL or pubhtml URL into a CSV export URL when possible.
 */
export function normalizeGoogleSheetCsvUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  // Already a published CSV link
  if (/output=csv/i.test(trimmed) || /format=csv/i.test(trimmed)) {
    return trimmed;
  }

  // Published /pubhtml -> /pub?output=csv
  if (/\/pubhtml(\?|$)/i.test(trimmed)) {
    const replaced = trimmed.replace(/\/pubhtml/i, '/pub');
    return replaced.includes('?') ? `${replaced}&output=csv` : `${replaced}?output=csv`;
  }

  // Standard /spreadsheets/d/<ID>/edit#gid=<GID>
  const docMatch = trimmed.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
  if (docMatch?.[1] && !trimmed.includes('/d/e/')) {
    const gidMatch = trimmed.match(/[#?&]gid=(\d+)/);
    const gidPart = gidMatch?.[1] ? `&gid=${gidMatch[1]}` : '';
    return `https://docs.google.com/spreadsheets/d/${docMatch[1]}/export?format=csv${gidPart}`;
  }

  return trimmed;
}

export function isValidHttpsImageUrl(url: string): boolean {
  if (url.length < GALLERY_LIMITS.urlMin || url.length > GALLERY_LIMITS.urlMax) return false;
  if (!HTTPS_URL_PATTERN.test(url)) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

export function isValidGoogleSheetCsvUrl(url: string): boolean {
  if (url.length < 36 || url.length > GALLERY_LIMITS.urlMax) return false;
  if (!GOOGLE_SHEET_URL_PATTERN.test(url)) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && parsed.hostname === 'docs.google.com';
  } catch {
    return false;
  }
}

export function validateAndSanitizeGalleryDraft(
  draft: GalleryDraftInput,
): { ok: true; data: SanitizedGalleryDraft } | { ok: false; error: string } {
  const title = draft.title.trim().slice(0, GALLERY_LIMITS.titleMax);
  if (title.length < GALLERY_LIMITS.titleMin) {
    return { ok: false, error: 'Judul dokumentasi wajib diisi.' };
  }

  const normalizedUrl = normalizeImageUrl(draft.imageUrl);
  if (!isValidHttpsImageUrl(normalizedUrl)) {
    return {
      ok: false,
      error: 'Link foto harus berupa URL HTTPS yang valid (contoh: link Google Drive publik atau URL gambar https://...).',
    };
  }

  const caption = draft.caption?.trim().slice(0, GALLERY_LIMITS.captionMax);
  const category = draft.category?.trim().slice(0, GALLERY_LIMITS.categoryMax);
  const dateLabel = draft.dateLabel?.trim().slice(0, GALLERY_LIMITS.dateLabelMax);

  const sanitized: SanitizedGalleryDraft = {
    title,
    imageUrl: normalizedUrl,
    ...(caption ? { caption } : {}),
    ...(category ? { category } : {}),
    ...(dateLabel ? { dateLabel } : {}),
  };

  return { ok: true, data: sanitized };
}

function parseSimpleCsvLine(line: string): string[] {
  const result: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}

/**
 * Parses a Google Sheets CSV tab for Gallery photos.
 * Flexible header matching (Indonesian/English):
 * - Judul / Title / Nama
 * - Link Foto / URL / Foto / Gambar / Image
 * - Keterangan / Deskripsi / Caption
 * - Kategori / Category
 * - Tanggal / Date
 */
export function parseGallerySheetCsv(csvText: string): GalleryPhotoItem[] {
  const lines = csvText
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) return [];

  const headers = parseSimpleCsvLine(lines[0]).map((h) => h.toLowerCase());
  const findCol = (keywords: string[], fallbackIdx: number): number => {
    const idx = headers.findIndex((h) => keywords.some((kw) => h.includes(kw)));
    return idx >= 0 ? idx : fallbackIdx;
  };

  const titleCol = findCol(['judul', 'title', 'nama', 'kegiatan'], 0);
  const urlCol = findCol(['link', 'url', 'foto', 'gambar', 'image'], 1);
  const captionCol = findCol(['keterangan', 'deskripsi', 'caption', 'catatan'], 2);
  const dateCol = findCol(['tanggal', 'tgl', 'date', 'waktu'], 3);
  const catCol = findCol(['kategori', 'category', 'tahap'], 4);

  const items: GalleryPhotoItem[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = parseSimpleCsvLine(lines[i]);
    const rawUrl = cols[urlCol] || '';
    const normalizedUrl = normalizeImageUrl(rawUrl);
    if (!isValidHttpsImageUrl(normalizedUrl)) continue;

    const title = (cols[titleCol] || `Dokumentasi #${items.length + 1}`)
      .trim()
      .slice(0, GALLERY_LIMITS.titleMax);
    const caption = (cols[captionCol] || '').trim().slice(0, GALLERY_LIMITS.captionMax);
    const dateLabel = (cols[dateCol] || '').trim().slice(0, GALLERY_LIMITS.dateLabelMax);
    const category = (cols[catCol] || '').trim().slice(0, GALLERY_LIMITS.categoryMax);

    items.push({
      id: `sheet-${i}`,
      title,
      imageUrl: normalizedUrl,
      ...(caption ? { caption } : {}),
      ...(dateLabel ? { dateLabel } : {}),
      ...(category ? { category } : {}),
      source: 'spreadsheet',
      createdAtMs: lines.length - i,
    });
  }

  return items;
}
