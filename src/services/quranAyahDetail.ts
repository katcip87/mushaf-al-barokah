import { SURAH_META } from '../data/surahMeta';
import { buildEveryAyahUrl, DEFAULT_QARI_ID, parseVerseKey } from '../utils/mushafHelpers';

export interface AyahDetailData {
  verseKey: string;
  surahNumber: number;
  surahName: string;
  surahArabic: string;
  ayahNumber: number;
  arab: string;
  latin: string;
  translation: string;
  tafsir: string;
  tafsirSource: string;
  audioByQari: Record<string, string>;
}

interface EquranSurahCacheEntry {
  ayahs: Map<
    number,
    {
      arab: string;
      latin: string;
      translation: string;
      audio: Record<string, string>;
    }
  >;
}

const equranSurahCache = new Map<number, EquranSurahCacheEntry>();
const equranTafsirCache = new Map<number, Map<number, string>>();
const versePageCache = new Map<string, number>();

async function fetchEquranSurah(surahNumber: number): Promise<EquranSurahCacheEntry | null> {
  if (equranSurahCache.has(surahNumber)) {
    return equranSurahCache.get(surahNumber)!;
  }
  try {
    const res = await fetch(`https://equran.id/api/v2/surat/${surahNumber}`);
    if (!res.ok) return null;
    const json = await res.json();
    const ayatList = json?.data?.ayat;
    if (!Array.isArray(ayatList)) return null;

    const map = new Map<
      number,
      { arab: string; latin: string; translation: string; audio: Record<string, string> }
    >();
    for (const a of ayatList) {
      map.set(Number(a.nomorAyat), {
        arab: String(a.teksArab || ''),
        latin: String(a.teksLatin || ''),
        translation: String(a.teksIndonesia || ''),
        audio: (a.audio && typeof a.audio === 'object' ? a.audio : {}) as Record<string, string>,
      });
    }
    const entry: EquranSurahCacheEntry = { ayahs: map };
    equranSurahCache.set(surahNumber, entry);
    return entry;
  } catch {
    return null;
  }
}

async function fetchEquranTafsir(surahNumber: number): Promise<Map<number, string> | null> {
  if (equranTafsirCache.has(surahNumber)) {
    return equranTafsirCache.get(surahNumber)!;
  }
  try {
    const res = await fetch(`https://equran.id/api/v2/tafsir/${surahNumber}`);
    if (!res.ok) return null;
    const json = await res.json();
    const list = json?.data?.tafsir;
    if (!Array.isArray(list)) return null;

    const map = new Map<number, string>();
    for (const item of list) {
      map.set(Number(item.ayat), String(item.teks || '').trim());
    }
    equranTafsirCache.set(surahNumber, map);
    return map;
  } catch {
    return null;
  }
}

/**
 * Mengambil nomor halaman Mushaf Madinah (1–604) yang tepat untuk `surah:ayah`.
 * Cocok 100% dengan API halaman yang digunakan di MushafView.
 */
export async function fetchPageForVerseKey(surahNumber: number, ayahNumber: number): Promise<number> {
  const key = `${surahNumber}:${ayahNumber}`;
  if (versePageCache.has(key)) return versePageCache.get(key)!;

  // Shortcut cepat untuk ayat 1: halaman awal surat sudah tersedia secara lokal
  if (ayahNumber === 1) {
    const meta = SURAH_META.find((s) => s.number === surahNumber);
    if (meta) {
      versePageCache.set(key, meta.page);
      return meta.page;
    }
  }

  try {
    const res = await fetch(
      `https://api.quran.com/api/v4/verses/by_key/${key}?fields=page_number`
    );
    if (res.ok) {
      const json = await res.json();
      const pageNum = Number(json?.verse?.page_number);
      if (Number.isInteger(pageNum) && pageNum >= 1 && pageNum <= 604) {
        versePageCache.set(key, pageNum);
        return pageNum;
      }
    }
  } catch {
    // Fallback below
  }

  try {
    const resFb = await fetch(`https://api.alquran.cloud/v1/ayah/${key}`);
    if (resFb.ok) {
      const jsonFb = await resFb.json();
      const pageNum = Number(jsonFb?.data?.page);
      if (Number.isInteger(pageNum) && pageNum >= 1 && pageNum <= 604) {
        versePageCache.set(key, pageNum);
        return pageNum;
      }
    }
  } catch {
    // Fallback below
  }

  const meta = SURAH_META.find((s) => s.number === surahNumber);
  return meta?.page ?? 1;
}

/**
 * Mengambil teks Arab, Latin, Terjemah (Kemenag RI), Tafsir (Kemenag RI),
 * serta sumber audio murotal khusus satu ayat.
 */
export async function fetchAyahDetail(verseKey: string): Promise<AyahDetailData> {
  const parsed = parseVerseKey(verseKey);
  if (!parsed) {
    throw new Error('Format ayat tidak valid.');
  }
  const { surah: surahNumber, ayah: ayahNumber } = parsed;
  const meta = SURAH_META.find((s) => s.number === surahNumber);
  const surahName = meta?.name || `Surah ${surahNumber}`;
  const surahArabic = meta?.arabic || '';

  const [surahData, tafsirMap] = await Promise.all([
    fetchEquranSurah(surahNumber),
    fetchEquranTafsir(surahNumber),
  ]);

  const eqAyah = surahData?.ayahs.get(ayahNumber);
  const tafsirText = tafsirMap?.get(ayahNumber) || '';

  if (eqAyah) {
    return {
      verseKey,
      surahNumber,
      surahName,
      surahArabic,
      ayahNumber,
      arab: eqAyah.arab,
      latin: eqAyah.latin,
      translation: eqAyah.translation,
      tafsir:
        tafsirText ||
        'Tafsir lengkap untuk ayat ini sedang tidak tersedia dari server. Silakan coba muat ulang beberapa saat lagi.',
      tafsirSource: 'Tafsir Tahlili Kemenag RI (eQuran.id)',
      audioByQari: eqAyah.audio,
    };
  }

  // Fallback ke api.alquran.cloud bila eQuran.id sedang tidak terjangkau
  const fbRes = await fetch(
    `https://api.alquran.cloud/v1/ayah/${verseKey}/editions/quran-uthmani,id.indonesian`
  );
  if (!fbRes.ok) {
    throw new Error('Gagal memuat terjemah & tafsir ayat. Periksa koneksi internet.');
  }
  const fbJson = await fbRes.json();
  const arabEd = fbJson?.data?.[0];
  const idEd = fbJson?.data?.[1];
  const defaultAudio = buildEveryAyahUrl(verseKey, DEFAULT_QARI_ID) || '';

  return {
    verseKey,
    surahNumber,
    surahName,
    surahArabic,
    ayahNumber,
    arab: String(arabEd?.text || ''),
    latin: '',
    translation: String(idEd?.text || 'Terjemah tidak tersedia.'),
    tafsir:
      tafsirText ||
      'Tafsir lengkap membutuhkan koneksi ke server eQuran.id. Terjemah Kemenag RI tetap ditampilkan di atas.',
    tafsirSource: tafsirText ? 'Tafsir Tahlili Kemenag RI' : 'Terjemah Kemenag RI',
    audioByQari: defaultAudio ? { '05': defaultAudio } : {},
  };
}
