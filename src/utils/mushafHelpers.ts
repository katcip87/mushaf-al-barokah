import { SURAH_META, SurahMeta } from '../data/surahMeta';

export interface QariOption {
  id: string;
  label: string;
  everyAyahFolder: string;
  equranKey: string;
}

export const QARI_OPTIONS: QariOption[] = [
  {
    id: 'alafasy',
    label: 'Syaikh Mishary R. Alafasy',
    everyAyahFolder: 'Alafasy_128kbps',
    equranKey: '05',
  },
  {
    id: 'abdul_basit',
    label: 'Syaikh Abdul Basit (Murattal)',
    everyAyahFolder: 'Abdul_Basit_Murattal_192kbps',
    equranKey: '01',
  },
  {
    id: 'sudais',
    label: 'Syaikh Abdurrahman As-Sudais',
    everyAyahFolder: 'Abdurrahmaan_As-Sudais_192kbps',
    equranKey: '03',
  },
  {
    id: 'husary',
    label: 'Syaikh Mahmoud K. Al-Husary',
    everyAyahFolder: 'Husary_128kbps',
    equranKey: '02',
  },
];

export const DEFAULT_QARI_ID = 'alafasy';

export function getQariById(id: string): QariOption {
  return QARI_OPTIONS.find((q) => q.id === id) ?? QARI_OPTIONS[0];
}

export function parseVerseKey(verseKey: string): { surah: number; ayah: number } | null {
  const match = /^\s*(\d{1,3})\s*:\s*(\d{1,3})\s*$/.exec(verseKey);
  if (!match) return null;
  const surah = parseInt(match[1], 10);
  const ayah = parseInt(match[2], 10);
  if (!Number.isInteger(surah) || surah < 1 || surah > 114) return null;
  if (!Number.isInteger(ayah) || ayah < 1) return null;
  const meta = SURAH_META.find((s) => s.number === surah);
  if (meta && ayah > meta.ayahs) return null;
  return { surah, ayah };
}

/**
 * Membangun URL MP3 murotal per ayat dari EveryAyah (publik, stabil, cocok untuk Web & Android WebView).
 * Format: https://everyayah.com/data/{folder}/{SSS}{AAA}.mp3
 */
export function buildEveryAyahUrl(verseKey: string, qariId: string = DEFAULT_QARI_ID): string | null {
  const parsed = parseVerseKey(verseKey);
  if (!parsed) return null;
  const qari = getQariById(qariId);
  const sss = String(parsed.surah).padStart(3, '0');
  const aaa = String(parsed.ayah).padStart(3, '0');
  return `https://everyayah.com/data/${qari.everyAyahFolder}/${sss}${aaa}.mp3`;
}

export interface LineWithWordsLike {
  type: string;
  words?: { verseKey: string }[];
}

export interface FallbackAyahLike {
  verseKey: string;
}

/**
 * Mengekstrak daftar unik `verseKey` secara berurutan pada satu halaman Mushaf
 * agar audio murotal halaman hanya memutar ayat-ayat yang tampil di halaman tersebut.
 */
export function extractOrderedVerseKeys(
  lines?: LineWithWordsLike[],
  fallbackAyahs?: FallbackAyahLike[]
): string[] {
  const seen = new Set<string>();
  const ordered: string[] = [];

  if (lines && lines.length > 0) {
    for (const line of lines) {
      if (line.type !== 'text' || !line.words) continue;
      for (const w of line.words) {
        if (w.verseKey && !seen.has(w.verseKey)) {
          seen.add(w.verseKey);
          ordered.push(w.verseKey);
        }
      }
    }
  }

  if (ordered.length === 0 && fallbackAyahs && fallbackAyahs.length > 0) {
    for (const a of fallbackAyahs) {
      if (a.verseKey && !seen.has(a.verseKey)) {
        seen.add(a.verseKey);
        ordered.push(a.verseKey);
      }
    }
  }

  return ordered;
}

export interface SurahAyahValidationResult {
  ok: boolean;
  surah?: SurahMeta;
  ayah?: number;
  verseKey?: string;
  error?: string;
}

/**
 * Memvalidasi input pencarian nomor urutan surat (1–114) dan nomor ayat.
 * Jika nomor ayat dikosongkan, otomatis memilih ayat 1 dari surat tersebut.
 */
export function validateSurahAyahSearch(
  surahInput: string,
  ayahInput: string
): SurahAyahValidationResult {
  const rawSurah = surahInput.trim();
  const rawAyah = ayahInput.trim();

  // Dukung format singkat seperti "2:255" pada kolom surat bila pengguna mengetikkannya
  if (rawSurah.includes(':') && !rawAyah) {
    const [sPart, aPart] = rawSurah.split(':');
    return validateSurahAyahSearch(sPart || '', aPart || '');
  }

  if (!rawSurah) {
    return { ok: false, error: 'Masukkan nomor urutan surat (1–114).' };
  }

  const surahNum = Number(rawSurah);
  if (!Number.isInteger(surahNum) || surahNum < 1 || surahNum > 114) {
    return { ok: false, error: 'Nomor urutan surat harus antara 1 sampai 114.' };
  }

  const surah = SURAH_META.find((s) => s.number === surahNum);
  if (!surah) {
    return { ok: false, error: 'Surat tidak ditemukan.' };
  }

  const ayahNum = rawAyah === '' ? 1 : Number(rawAyah);
  if (!Number.isInteger(ayahNum) || ayahNum < 1 || ayahNum > surah.ayahs) {
    return {
      ok: false,
      error: `QS. ${surah.name} (${surah.number}) hanya memiliki 1–${surah.ayahs} ayat.`,
    };
  }

  return {
    ok: true,
    surah,
    ayah: ayahNum,
    verseKey: `${surah.number}:${ayahNum}`,
  };
}

export function formatVerseLabel(verseKey: string): string {
  const parsed = parseVerseKey(verseKey);
  if (!parsed) return `Ayat ${verseKey}`;
  const surah = SURAH_META.find((s) => s.number === parsed.surah);
  if (!surah) return `QS. ${parsed.surah} : Ayat ${parsed.ayah}`;
  return `QS. ${surah.name} (${surah.number}) : Ayat ${parsed.ayah}`;
}
