import {
  buildEveryAyahUrl,
  buildMp3QuranTimingUrl,
  DEFAULT_QARI_ID,
  getQariById,
  parseVerseKey,
} from '../utils/mushafHelpers';

export interface AyahTimingWindow {
  startSec: number;
  endSec: number;
}

export interface ResolvedVerseAudio {
  url: string;
  startSec?: number;
  endSec?: number;
}

interface Mp3QuranTimingItem {
  ayah: number;
  start_time: number;
  end_time: number;
}

const timingCache = new Map<string, Map<number, AyahTimingWindow>>();
const inflightTimings = new Map<string, Promise<Map<number, AyahTimingWindow>>>();

async function fetchSurahTimings(
  surah: number,
  readId: number
): Promise<Map<number, AyahTimingWindow>> {
  const cacheKey = `${readId}:${surah}`;
  const cached = timingCache.get(cacheKey);
  if (cached) return cached;

  const inflight = inflightTimings.get(cacheKey);
  if (inflight) return inflight;

  const promise = (async () => {
    const res = await fetch(buildMp3QuranTimingUrl(surah, readId));
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const items = (await res.json()) as Mp3QuranTimingItem[];
    const map = new Map<number, AyahTimingWindow>();
    if (Array.isArray(items)) {
      for (const item of items) {
        if (
          typeof item?.ayah === 'number' &&
          typeof item?.start_time === 'number' &&
          typeof item?.end_time === 'number' &&
          item.end_time > item.start_time
        ) {
          map.set(item.ayah, {
            startSec: Math.max(0, item.start_time / 1000),
            endSec: item.end_time / 1000,
          });
        }
      }
    }
    timingCache.set(cacheKey, map);
    return map;
  })();

  inflightTimings.set(cacheKey, promise);
  try {
    return await promise;
  } finally {
    inflightTimings.delete(cacheKey);
  }
}

/**
 * Menyelesaikan sumber audio (URL + jendela waktu khusus ayat bila berbasis surah)
 * untuk Qari terpilih: Mishary Rasyid Alafasy, Alaa Aqel, dan Abdurrahman Elossy.
 */
export async function resolveVerseAudio(
  verseKey: string,
  qariId: string = DEFAULT_QARI_ID
): Promise<ResolvedVerseAudio | null> {
  const parsed = parseVerseKey(verseKey);
  if (!parsed) return null;

  const qari = getQariById(qariId);
  const url = buildEveryAyahUrl(verseKey, qari.id);
  if (!url) return null;

  if (qari.playbackType === 'surah-timed' && qari.mp3QuranReadId) {
    try {
      const timings = await fetchSurahTimings(parsed.surah, qari.mp3QuranReadId);
      const win = timings.get(parsed.ayah);
      if (win) {
        return {
          url,
          startSec: win.startSec,
          endSec: win.endSec,
        };
      }
    } catch {
      // Fallback: putar MP3 surah tanpa potong waktu jika API timing sedang gagal
    }
  }

  return { url };
}
