import { SURAH_META, SurahMeta } from '../data/surahMeta';

export type QariPlaybackType = 'per-ayah' | 'surah-timed';

export interface QariOption {
  id: string;
  label: string;
  playbackType: QariPlaybackType;
  everyAyahFolder?: string;
  ayahAudioBaseUrl?: string;
  surahAudioBaseUrl?: string;
  mp3QuranReadId?: number;
  equranKey?: string;
}

export const QARI_OPTIONS: QariOption[] = [
  {
    id: 'alafasy',
    label: 'Syaikh Mishary Rasyid Alafasy',
    playbackType: 'per-ayah',
    everyAyahFolder: 'Alafasy_128kbps',
    equranKey: '05',
  },
  {
    id: 'alaa_aqel',
    label: 'Syaikh Alaa Aqel',
    playbackType: 'per-ayah',
    ayahAudioBaseUrl: 'https://archive.org/download/quran-ayah-by-ayah-alaa-aqel/000_full_quran.zip',
  },
  {
    id: 'abdurrahman_elossy',
    label: 'Syaikh Abdurrahman Elossy',
    playbackType: 'surah-timed',
    surahAudioBaseUrl: 'https://cdn.mp3quran.net/audio/abdulrahman-oosi/r1',
    mp3QuranReadId: 225,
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
 * Membangun URL MP3 murotal untuk Qari terpilih:
 * - per-ayah (Mishary Rasyid Alafasy & Alaa Aqel): {base}/{SSS}{AAA}.mp3
 * - surah-timed (Abdurrahman Elossy): {surahBase}/{SSS}.mp3 (dipasangkan dengan timestamp ayat mp3quran.net)
 */
export function buildEveryAyahUrl(verseKey: string, qariId: string = DEFAULT_QARI_ID): string | null {
  const parsed = parseVerseKey(verseKey);
  if (!parsed) return null;
  const qari = getQariById(qariId);
  const sss = String(parsed.surah).padStart(3, '0');
  const aaa = String(parsed.ayah).padStart(3, '0');

  if (qari.playbackType === 'surah-timed' && qari.surahAudioBaseUrl) {
    return `${qari.surahAudioBaseUrl}/${sss}.mp3`;
  }
  if (qari.ayahAudioBaseUrl) {
    return `${qari.ayahAudioBaseUrl}/${sss}${aaa}.mp3`;
  }
  if (qari.everyAyahFolder) {
    return `https://everyayah.com/data/${qari.everyAyahFolder}/${sss}${aaa}.mp3`;
  }
  return null;
}

export function buildMp3QuranTimingUrl(surah: number, readId: number): string {
  return `https://www.mp3quran.net/api/v3/ayat_timing?surah=${surah}&read=${readId}`;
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
