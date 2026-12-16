import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Home,
  List,
  Loader2,
  Pause,
  Play,
  Search,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import {
  getJuzForPage,
  getSurahForPage,
  JUZ_START_PAGES,
  SURAH_META,
  toArabicIndicDigits,
} from '../data/surahMeta';
import { PageCurlDeck } from './PageCurlDeck';
import {
  BahriyyahAyahMarker,
  BahriyyahSurahBanner,
} from './BahriyyahOrnaments';
import { MushafAyahModal } from './MushafAyahModal';
import { AppOverlay } from '../utils/backNavigation';
import {
  DEFAULT_QARI_ID,
  extractOrderedVerseKeys,
  formatVerseLabel,
  QARI_OPTIONS,
  validateSurahAyahSearch,
} from '../utils/mushafHelpers';
import { fetchPageForVerseKey } from '../services/quranAyahDetail';
import { resolveVerseAudio } from '../services/murotalAudio';

interface QuranWord {
  id: number;
  position: number;
  char_type_name: 'word' | 'end';
  text_uthmani?: string;
  text?: string;
  line_number: number;
}

interface QuranVerse {
  id: number;
  verse_number: number;
  verse_key: string;
  juz_number: number;
  hizb_number: number;
  ruku_number?: number;
  words: QuranWord[];
}

interface PageLine {
  lineNumber: number;
  type: 'header' | 'bismillah' | 'text';
  surahNumber?: number;
  surahArabic?: string;
  surahLatin?: string;
  surahRevelation?: string;
  surahAyahCount?: number;
  hasRukuEnd?: boolean;
  words?: {
    text: string;
    isEnd: boolean;
    verseNum?: number;
    verseKey: string;
  }[];
}

interface PageData {
  page: number;
  juz: number;
  surahName: string;
  surahArabic: string;
  lines: PageLine[];
  isFallbackText?: boolean;
  fallbackAyahs?: {
    text: string;
    verseKey: string;
    numberInSurah: number;
    surahNumber: number;
    surahName: string;
    surahArabic: string;
  }[];
}

const pageCache = new Map<number, PageData>();

/**
 * Strips Arabic diacritics/harakat to detect Lafadz Jalalah (Allah/Lillah/Billah/Allahumma/Rabb)
 * for subtle maroon highlighting like classic Bahriyyah / video reference.
 */
function isJalalahWord(word: string): boolean {
  const plain = word.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '');
  if (/^[وفبتل]?(ا|ٱ)?لله(م)?$/.test(plain)) return true;
  if (/^(ا|ٱ)?لله$/.test(plain)) return true;
  if (/^[وفب]?رب(نا|كم|هم|هم|ي|ك|ه)?$/.test(plain)) return true;
  return false;
}

function buildLinesFromVerses(page: number, verses: QuranVerse[]): PageData {
  const lineBuckets = new Map<
    number,
    { text: string; isEnd: boolean; verseNum?: number; verseKey: string }[]
  >();
  const surahStartsOnLine = new Map<number, number>();
  const rukuEndLines = new Set<number>();

  for (let vi = 0; vi < verses.length; vi++) {
    const v = verses[vi];
    const nextV = verses[vi + 1];
    const [sStr, aStr] = v.verse_key.split(':');
    const sNum = parseInt(sStr, 10);
    const aNum = parseInt(aStr, 10);
    const firstWordLine = v.words?.[0]?.line_number ?? 1;
    const surahMeta = SURAH_META.find((s) => s.number === sNum);

    if (aNum === 1 && !surahStartsOnLine.has(sNum)) {
      surahStartsOnLine.set(sNum, firstWordLine);
    }

    const isLastAyahOfSurah = Boolean(surahMeta && aNum === surahMeta.ayahs);
    const isRukuBoundary =
      isLastAyahOfSurah ||
      (v.ruku_number !== undefined &&
        nextV?.ruku_number !== undefined &&
        v.ruku_number !== nextV.ruku_number);

    let lastLineOfVerse = firstWordLine;
    for (const w of v.words || []) {
      const ln = w.line_number || 1;
      lastLineOfVerse = ln;
      if (!lineBuckets.has(ln)) lineBuckets.set(ln, []);
      const isEnd = w.char_type_name === 'end';
      const wordText = isEnd
        ? toArabicIndicDigits(aNum)
        : w.text_uthmani || w.text || '';
      lineBuckets.get(ln)!.push({
        text: wordText,
        isEnd,
        verseNum: isEnd ? aNum : undefined,
        verseKey: v.verse_key,
      });
    }

    if (isRukuBoundary) {
      rukuEndLines.add(lastLineOfVerse);
    }
  }

  const headerByLine = new Map<number, { surahNumber: number }>();
  const bismillahLines = new Set<number>();

  for (const [sNum, startLine] of surahStartsOnLine.entries()) {
    const needsBismillah = sNum !== 1 && sNum !== 9;
    if (needsBismillah) {
      if (startLine - 2 >= 1) headerByLine.set(startLine - 2, { surahNumber: sNum });
      if (startLine - 1 >= 1) bismillahLines.add(startLine - 1);
    } else {
      if (startLine - 1 >= 1) headerByLine.set(startLine - 1, { surahNumber: sNum });
    }
  }

  const lines: PageLine[] = [];
  const totalLines = page <= 2 ? Math.max(8, ...Array.from(lineBuckets.keys()), 1) : 15;

  for (let ln = 1; ln <= totalLines; ln++) {
    const hdr = headerByLine.get(ln);
    if (hdr) {
      const meta = SURAH_META.find((s) => s.number === hdr.surahNumber);
      lines.push({
        lineNumber: ln,
        type: 'header',
        surahNumber: hdr.surahNumber,
        surahArabic: meta?.arabic || '',
        surahLatin: meta?.name || '',
        surahRevelation: meta?.revelation || 'Makkiyah',
        surahAyahCount: meta?.ayahs,
      });
    } else if (bismillahLines.has(ln)) {
      lines.push({
        lineNumber: ln,
        type: 'bismillah',
      });
    } else {
      lines.push({
        lineNumber: ln,
        type: 'text',
        hasRukuEnd: rukuEndLines.has(ln),
        words: lineBuckets.get(ln) || [],
      });
    }
  }

  const firstMeta = getSurahForPage(page);
  const juz = verses[0]?.juz_number || getJuzForPage(page);

  return {
    page,
    juz,
    surahName: firstMeta.name,
    surahArabic: firstMeta.arabic,
    lines,
  };
}

async function fetchMushafPage(page: number): Promise<PageData> {
  if (pageCache.has(page)) return pageCache.get(page)!;

  try {
    const res = await fetch(
      `https://api.quran.com/api/v4/verses/by_page/${page}?words=true&fields=ruku_number&word_fields=text_uthmani,line_number&per_page=50`
    );
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json.verses) && json.verses.length > 0) {
        const data = buildLinesFromVerses(page, json.verses as QuranVerse[]);
        pageCache.set(page, data);
        return data;
      }
    }
  } catch {
    // Fallback below
  }

  const fallbackRes = await fetch(`https://api.alquran.cloud/v1/page/${page}/quran-uthmani`);
  if (!fallbackRes.ok) {
    throw new Error('Gagal memuat halaman Mushaf. Periksa koneksi internet.');
  }
  const fbJson = await fallbackRes.json();
  const ayahs = (fbJson.data?.ayahs || []).map(
    (a: {
      text: string;
      numberInSurah: number;
      surah: { number: number; englishName: string; name: string };
    }) => ({
      text: a.text,
      verseKey: `${a.surah.number}:${a.numberInSurah}`,
      numberInSurah: a.numberInSurah,
      surahNumber: a.surah.number,
      surahName: a.surah.englishName,
      surahArabic: a.surah.name,
    })
  );

  const meta = getSurahForPage(page);
  const data: PageData = {
    page,
    juz: getJuzForPage(page),
    surahName: meta.name,
    surahArabic: meta.arabic,
    lines: [],
    isFallbackText: true,
    fallbackAyahs: ayahs,
  };
  pageCache.set(page, data);
  return data;
}

const STORAGE_LAST_PAGE = 'albarokah_mushaf_last_page';
const STORAGE_BOOKMARKS = 'albarokah_mushaf_bookmarks';
const STORAGE_FONT_SCALE = 'albarokah_mushaf_font_scale';
const STORAGE_QARI = 'albarokah_mushaf_qari';

export const MushafView: React.FC<{
  initialPage?: number | null;
  onConsumeInitialPage?: () => void;
  overlay: AppOverlay;
  onOpenOverlay: (overlay: Exclude<AppOverlay, null>) => void;
  onCloseOverlay: () => void;
  onCloseAllOverlays: () => void;
  onBackToMenu: () => void;
}> = ({
  initialPage,
  onConsumeInitialPage,
  overlay,
  onOpenOverlay,
  onCloseOverlay,
  onCloseAllOverlays,
  onBackToMenu,
}) => {
  const [page, setPage] = useState<number>(() => {
    const saved = parseInt(localStorage.getItem(STORAGE_LAST_PAGE) || '1', 10);
    return saved >= 1 && saved <= 604 ? saved : 1;
  });
  const [data, setData] = useState<PageData | null>(null);
  const [nextData, setNextData] = useState<PageData | null>(null);
  const [prevData, setPrevData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const popupOpen = overlay === 'popup';
  const navOpen = overlay === 'drawer';
  const ayahModalOpen = overlay === 'ayah';

  const [navTab, setNavTab] = useState<'surah' | 'juz' | 'bookmark'>('surah');
  const [surahSearch, setSurahSearch] = useState('');
  const [jumpInput, setJumpInput] = useState('');

  // Pencarian Surat (nomor urutan 1–114) & Ayat
  const [searchSurahNo, setSearchSurahNo] = useState('');
  const [searchAyahNo, setSearchAyahNo] = useState('');
  const [searchError, setSearchError] = useState('');
  const [searchingAyah, setSearchingAyah] = useState(false);

  // Sorotan ayat (long-press / hasil pencarian) & modal detail ayat
  const [highlightedVerseKey, setHighlightedVerseKey] = useState<string | null>(null);
  const [activeAyahModalKey, setActiveAyahModalKey] = useState<string | null>(null);

  // Audio Murotal Khusus 1 Halaman Penuh
  const [qariId, setQariId] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_QARI);
    return saved && QARI_OPTIONS.some((q) => q.id === saved) ? saved : DEFAULT_QARI_ID;
  });
  const [pageAudioStatus, setPageAudioStatus] = useState<'idle' | 'loading' | 'playing' | 'paused'>('idle');
  const [pageAudioIndex, setPageAudioIndex] = useState<number>(0);
  const [pageAudioError, setPageAudioError] = useState<string>('');
  const [recitingVerseKey, setRecitingVerseKey] = useState<string | null>(null);
  const pageAudioRef = useRef<HTMLAudioElement | null>(null);
  const pageAudioSrcRef = useRef<string>('');
  const pagePlayTokenRef = useRef<number>(0);
  const pagePlaylistRef = useRef<string[]>([]);

  const [bookmarks, setBookmarks] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKMARKS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const [fontSizePx, setFontSizePx] = useState<number>(21);
  const [fontScale, setFontScale] = useState<number>(() => {
    const raw = parseFloat(localStorage.getItem(STORAGE_FONT_SCALE) || '1');
    return Number.isFinite(raw) && raw >= 0.85 && raw <= 1.25 ? raw : 1;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_FONT_SCALE, String(fontScale));
  }, [fontScale]);

  useEffect(() => {
    localStorage.setItem(STORAGE_QARI, qariId);
  }, [qariId]);

  useEffect(() => {
    if (initialPage && initialPage >= 1 && initialPage <= 604) {
      setPage(initialPage);
      onConsumeInitialPage?.();
    }
  }, [initialPage, onConsumeInitialPage]);

  useEffect(() => {
    localStorage.setItem(STORAGE_LAST_PAGE, String(page));
  }, [page]);

  useEffect(() => {
    localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Load current + adjacent pages so curling reveals real adjacent pages instantly
  useEffect(() => {
    let active = true;
    const cached = pageCache.get(page);
    if (cached) {
      setData(cached);
      setLoading(false);
    } else {
      setLoading(true);
    }
    setError('');

    fetchMushafPage(page)
      .then((res) => {
        if (!active) return;
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Gagal memuat halaman');
        setLoading(false);
      });

    // Next page
    if (page < 604) {
      const cachedNext = pageCache.get(page + 1);
      if (cachedNext) setNextData(cachedNext);
      else setNextData(null);
      fetchMushafPage(page + 1)
        .then((res) => active && setNextData(res))
        .catch(() => {});
    } else {
      setNextData(null);
    }

    // Prev page
    if (page > 1) {
      const cachedPrev = pageCache.get(page - 1);
      if (cachedPrev) setPrevData(cachedPrev);
      else setPrevData(null);
      fetchMushafPage(page - 1)
        .then((res) => active && setPrevData(res))
        .catch(() => {});
    } else {
      setPrevData(null);
    }

    return () => {
      active = false;
    };
  }, [page]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const recalc = () => {
      const h = el.clientHeight;
      const w = el.clientWidth;
      if (h <= 0 || w <= 0) return;
      const linesCount = page <= 2 ? 9 : 15;
      // Reserve ~42px for running header + vertical padding
      const availH = Math.max(240, h - 42);
      const rowH = availH / linesCount;
      // Generous sizing while keeping harakat comfortably inside each row
      const maxByHeight = rowH / 1.82;
      const maxByWidth = (w - 20) / 17.2;
      const baseComputed = Math.max(13, Math.min(31, Math.min(maxByHeight, maxByWidth)));
      setFontSizePx(Number((baseComputed * fontScale).toFixed(2)));
    };

    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(el);
    return () => ro.disconnect();
  }, [page, data, fontScale]);

  const stopPageAudio = useCallback(() => {
    pagePlayTokenRef.current += 1;
    const audio = pageAudioRef.current;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.onplaying = null;
      audio.ontimeupdate = null;
      audio.onloadedmetadata = null;
      audio.pause();
      audio.currentTime = 0;
      audio.src = '';
      pageAudioRef.current = null;
    }
    pageAudioSrcRef.current = '';
    pagePlaylistRef.current = [];
    setPageAudioStatus('idle');
    setPageAudioIndex(0);
    setRecitingVerseKey(null);
  }, []);

  useEffect(() => {
    return () => {
      stopPageAudio();
    };
  }, [stopPageAudio]);

  // Hentikan murotal halaman apabila halaman berganti atau Qari diubah
  useEffect(() => {
    stopPageAudio();
    setPageAudioError('');
  }, [page, qariId, stopPageAudio]);

  const goToPage = useCallback(
    (target: number, preserveHighlight = false) => {
      const clamped = Math.max(1, Math.min(604, target));
      stopPageAudio();
      if (!preserveHighlight) {
        setHighlightedVerseKey(null);
      }
      setPage(clamped);
    },
    [stopPageAudio]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.key === 'Escape') {
        if (overlay !== null) {
          onCloseOverlay();
        } else if (highlightedVerseKey) {
          setHighlightedVerseKey(null);
        }
        return;
      }
      if (navOpen || ayahModalOpen) return;
      if (e.key === 'ArrowLeft') goToPage(page + 1);
      if (e.key === 'ArrowRight') goToPage(page - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [page, navOpen, ayahModalOpen, overlay, highlightedVerseKey, onCloseOverlay, goToPage]);

  const isBookmarked = bookmarks.includes(page);
  const toggleBookmark = () => {
    setBookmarks((prev) =>
      prev.includes(page) ? prev.filter((p) => p !== page) : [...prev, page].sort((a, b) => a - b)
    );
  };

  const currentSurah = useMemo(() => getSurahForPage(page), [page]);
  const currentJuz = data?.juz || getJuzForPage(page);

  const displayCurrent = pageCache.get(page) ?? (data?.page === page ? data : null);
  const displayNext =
    page < 604 ? pageCache.get(page + 1) ?? (nextData?.page === page + 1 ? nextData : null) : null;
  const displayPrev =
    page > 1 ? pageCache.get(page - 1) ?? (prevData?.page === page - 1 ? prevData : null) : null;

  const pageVerseKeys = useMemo(
    () => extractOrderedVerseKeys(displayCurrent?.lines, displayCurrent?.fallbackAyahs),
    [displayCurrent]
  );

  const playVerseAtIndex = useCallback(
    async (index: number, playlist: string[], activeQariId: string) => {
      if (index < 0 || index >= playlist.length) {
        stopPageAudio();
        return;
      }

      const token = ++pagePlayTokenRef.current;
      const verseKey = playlist[index];
      setPageAudioIndex(index);
      setRecitingVerseKey(verseKey);
      setPageAudioStatus('loading');
      setPageAudioError('');

      const resolved = await resolveVerseAudio(verseKey, activeQariId);
      if (pagePlayTokenRef.current !== token) return;
      if (!resolved) {
        void playVerseAtIndex(index + 1, playlist, activeQariId);
        return;
      }

      const { url, startSec, endSec } = resolved;
      const hasWindow = typeof startSec === 'number' && typeof endSec === 'number';
      const existingAudio = pageAudioRef.current;
      const canReuse = Boolean(existingAudio && pageAudioSrcRef.current === url && hasWindow);

      let audio: HTMLAudioElement;
      if (canReuse && existingAudio) {
        audio = existingAudio;
        audio.onended = null;
        audio.onerror = null;
        audio.onplaying = null;
        audio.ontimeupdate = null;
        audio.onloadedmetadata = null;
      } else {
        if (existingAudio) {
          existingAudio.onended = null;
          existingAudio.onerror = null;
          existingAudio.onplaying = null;
          existingAudio.ontimeupdate = null;
          existingAudio.onloadedmetadata = null;
          existingAudio.pause();
          existingAudio.src = '';
        }
        audio = new Audio(url);
        audio.preload = 'auto';
        pageAudioRef.current = audio;
        pageAudioSrcRef.current = url;
      }

      const advanceNext = () => {
        if (pagePlayTokenRef.current !== token || pageAudioRef.current !== audio) return;
        audio.ontimeupdate = null;
        if (index + 1 < playlist.length) {
          void playVerseAtIndex(index + 1, playlist, activeQariId);
        } else {
          // Selesai seluruh ayat pada halaman ini — berhenti otomatis
          stopPageAudio();
        }
      };

      const startPlayback = () => {
        if (pagePlayTokenRef.current !== token || pageAudioRef.current !== audio) return;
        if (hasWindow && typeof startSec === 'number') {
          if (!canReuse || Math.abs(audio.currentTime - startSec) > 0.65) {
            try {
              audio.currentTime = startSec;
            } catch {
              // Ignore seek error before metadata ready
            }
          }
        }
        if (hasWindow && typeof endSec === 'number') {
          audio.ontimeupdate = () => {
            if (pagePlayTokenRef.current !== token || pageAudioRef.current !== audio) return;
            if (audio.currentTime >= endSec - 0.05) {
              advanceNext();
            }
          };
        }
        if (!audio.paused) {
          setPageAudioStatus('playing');
          return;
        }
        audio.play().catch(() => {
          if (pagePlayTokenRef.current !== token || pageAudioRef.current !== audio) return;
          stopPageAudio();
          setPageAudioError('Browser memblokir pemutaran otomatis. Ketuk tombol Putar lagi.');
        });
      };

      audio.onplaying = () => {
        if (pagePlayTokenRef.current !== token || pageAudioRef.current !== audio) return;
        setPageAudioStatus('playing');
      };
      audio.onended = () => {
        advanceNext();
      };
      audio.onerror = () => {
        if (pagePlayTokenRef.current !== token || pageAudioRef.current !== audio) return;
        stopPageAudio();
        setPageAudioError('Gagal memutar murotal halaman. Periksa koneksi internet Anda.');
      };

      if (hasWindow && !canReuse && audio.readyState < 1) {
        audio.onloadedmetadata = () => {
          audio.onloadedmetadata = null;
          startPlayback();
        };
        audio.load();
      } else {
        startPlayback();
      }
    },
    [stopPageAudio]
  );

  const handleTogglePageAudio = useCallback(() => {
    setPageAudioError('');
    const existing = pageAudioRef.current;

    if (existing && pageAudioStatus === 'playing') {
      existing.pause();
      setPageAudioStatus('paused');
      return;
    }

    if (existing && pageAudioStatus === 'paused') {
      setPageAudioStatus('loading');
      existing
        .play()
        .then(() => setPageAudioStatus('playing'))
        .catch(() => {
          setPageAudioStatus('paused');
          setPageAudioError('Gagal melanjutkan audio. Silakan ketuk Putar lagi.');
        });
      return;
    }

    if (pageVerseKeys.length === 0) {
      setPageAudioError('Daftar ayat halaman ini sedang dimuat. Silakan coba sesaat lagi.');
      return;
    }

    pagePlaylistRef.current = pageVerseKeys;
    playVerseAtIndex(0, pageVerseKeys, qariId);
  }, [pageAudioStatus, pageVerseKeys, qariId, playVerseAtIndex]);

  const openAyahDetail = useCallback(
    (verseKey: string) => {
      stopPageAudio();
      setHighlightedVerseKey(verseKey);
      setActiveAyahModalKey(verseKey);
      onOpenOverlay('ayah');
    },
    [stopPageAudio, onOpenOverlay]
  );

  const handleDeckLongPress = useCallback((target: HTMLElement | null) => {
    const verseEl = target?.closest?.('[data-verse-key]') as HTMLElement | null;
    const verseKey = verseEl?.getAttribute('data-verse-key');
    if (verseKey) {
      setHighlightedVerseKey(verseKey);
    }
  }, []);

  const handleDeckTap = useCallback(
    (target?: HTMLElement | null) => {
      const verseEl = target?.closest?.('[data-verse-key]') as HTMLElement | null;
      const tappedVerseKey = verseEl?.getAttribute('data-verse-key') || null;

      if (highlightedVerseKey) {
        if (tappedVerseKey && tappedVerseKey === highlightedVerseKey) {
          openAyahDetail(highlightedVerseKey);
        } else {
          setHighlightedVerseKey(null);
        }
        return;
      }

      if (overlay === null) {
        onOpenOverlay('popup');
      } else {
        onCloseOverlay();
      }
    },
    [highlightedVerseKey, openAyahDetail, overlay, onOpenOverlay, onCloseOverlay]
  );

  const previewSurahMeta = useMemo(() => {
    const raw = searchSurahNo.trim().split(':')[0];
    const num = Number(raw);
    if (!Number.isInteger(num) || num < 1 || num > 114) return null;
    return SURAH_META.find((s) => s.number === num) ?? null;
  }, [searchSurahNo]);

  const handleSurahAyahSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');
    const result = validateSurahAyahSearch(searchSurahNo, searchAyahNo);
    if (!result.ok || !result.surah || !result.ayah || !result.verseKey) {
      setSearchError(result.error || 'Nomor surat atau ayat tidak valid.');
      return;
    }

    setSearchingAyah(true);
    try {
      const targetPage = await fetchPageForVerseKey(result.surah.number, result.ayah);
      goToPage(targetPage, true);
      setHighlightedVerseKey(result.verseKey);
      setSearchError('');
      onCloseAllOverlays();
    } catch {
      setSearchError('Gagal mencari posisi halaman ayat. Periksa koneksi internet.');
    } finally {
      setSearchingAyah(false);
    }
  };

  const filteredSurahs = useMemo(() => {
    const q = surahSearch.trim().toLowerCase();
    if (!q) return SURAH_META;
    return SURAH_META.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.meaning.toLowerCase().includes(q) ||
        String(s.number) === q
    );
  }, [surahSearch]);

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (!Number.isNaN(num) && num >= 1 && num <= 604) {
      goToPage(num);
      setJumpInput('');
      onCloseAllOverlays();
    }
  };

  const renderSheet = (sheetData: PageData | null, sheetPageNum: number, showLoader = false) => {
    const sheetSurah = getSurahForPage(sheetPageNum);
    const sheetJuz = sheetData?.juz || getJuzForPage(sheetPageNum);
    const isActiveSheet = sheetPageNum === page;

    return (
      <div className="w-full h-full flex flex-col justify-between px-2 sm:px-6 pt-2 pb-2 overflow-hidden bg-[#fdfaf0] text-[#1c1917]">
        {/* Running Header: Surah name only (left), dead-center page badge, Juz (right) */}
        <div className="shrink-0 grid grid-cols-[1fr_auto_1fr] items-center gap-2 pb-1.5 mb-1 border-b border-[#d4b87e]/80 text-[10.5px] sm:text-xs font-semibold text-[#5b3d1e]">
          <span className="justify-self-start px-2 py-0.5 rounded-sm border border-[#d4b87e]/70 bg-[#fbf3df]/90 truncate max-w-full">
            {sheetSurah.name}
          </span>
          <span className="justify-self-center px-2.5 py-0.5 rounded-sm border border-[#9b1c1c]/60 bg-[#fbf2dc] text-[#8b1e1e] font-bold tabular-nums shrink-0">
            {sheetPageNum}
          </span>
          <span className="justify-self-end px-2 py-0.5 rounded-sm border border-[#d4b87e]/70 bg-[#fbf3df]/90 tabular-nums shrink-0">
            Juz {sheetJuz}
          </span>
        </div>

        {!sheetData ? (
          <div className="flex-1 flex items-center justify-center">
            {showLoader && <Loader2 className="w-6 h-6 animate-spin text-emerald-800" />}
          </div>
        ) : sheetData.isFallbackText ? (
          <div className="flex-1 flex flex-col justify-center overflow-hidden">
            <div
              className="font-mushaf text-center leading-relaxed"
              style={{ fontSize: `${Math.max(13, fontSizePx * 0.92)}px`, textAlignLast: 'center' }}
            >
              {sheetData.fallbackAyahs?.map((a, idx) => {
                const isHighlighted = isActiveSheet && highlightedVerseKey === a.verseKey;
                const isReciting = isActiveSheet && recitingVerseKey === a.verseKey;
                const highlightCls = isHighlighted
                  ? 'bg-amber-300/70 rounded px-1 ring-1 ring-amber-500/60 cursor-pointer'
                  : isReciting
                    ? 'bg-emerald-200/65 rounded px-1'
                    : '';
                return (
                  <span
                    key={`${a.verseKey}-${idx}`}
                    data-verse-key={a.verseKey}
                    data-highlighted={isHighlighted ? 'true' : undefined}
                    className={highlightCls || undefined}
                  >
                    {a.text}{' '}
                    <BahriyyahAyahMarker number={a.numberInSurah} sizeEm={1.0} />{' '}
                  </span>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            className={`flex-1 flex flex-col w-full min-h-0 ${
              sheetPageNum <= 2 ? 'justify-center gap-2' : 'justify-between'
            }`}
            dir="rtl"
          >
            {sheetData.lines.map((line) => {
              if (line.type === 'header') {
                return (
                  <div
                    key={`line-${line.lineNumber}`}
                    className="flex-1 min-h-0 w-full flex items-center py-0.5 border-b border-[#e5d8b8]/90"
                  >
                    <BahriyyahSurahBanner
                      arabicName={line.surahArabic || ''}
                      revelation={line.surahRevelation}
                      ayahCount={line.surahAyahCount}
                      heightPx={Math.max(28, fontSizePx * 1.8)}
                      fontSizePx={fontSizePx}
                    />
                  </div>
                );
              }

              if (line.type === 'bismillah') {
                return (
                  <div
                    key={`line-${line.lineNumber}`}
                    className="flex-1 min-h-0 w-full text-center font-mushaf leading-[1.6] flex items-center justify-center pb-0.5 border-b border-[#e5d8b8]/90 text-[#1c1917]"
                    style={{
                      fontSize: `${Math.max(13, fontSizePx * 1.02)}px`,
                    }}
                  >
                    بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                  </div>
                );
              }

              const isShortPage = sheetPageNum <= 2;
              const isLastLine = line.lineNumber === 15;
              const hasWords = line.words && line.words.length > 0;

              return (
                <div
                  key={`line-${line.lineNumber}`}
                  className="flex-1 min-h-0 w-full flex items-center border-b border-[#e5d8b8]/90 last:border-b-0"
                >
                  <div
                    className={`flex-1 min-w-0 font-mushaf leading-[1.7] flex items-center whitespace-nowrap pb-1 ${
                      isShortPage || (isLastLine && (line.words?.length || 0) < 5)
                        ? 'justify-center gap-1.5'
                        : 'justify-between'
                    }`}
                    style={{ fontSize: `${fontSizePx}px` }}
                  >
                    {hasWords ? (
                      line.words!.map((w, i) => {
                        const isHighlighted = isActiveSheet && highlightedVerseKey === w.verseKey;
                        const isReciting = isActiveSheet && recitingVerseKey === w.verseKey;
                        const highlightCls = isHighlighted
                          ? 'bg-amber-300/75 rounded-[4px] px-[2px] ring-1 ring-amber-500/60 cursor-pointer transition-colors'
                          : isReciting
                            ? 'bg-emerald-200/70 rounded-[4px] px-[2px] transition-colors'
                            : 'transition-colors';

                        if (w.isEnd) {
                          return (
                            <span
                              key={`${w.verseKey}-${i}`}
                              data-verse-key={w.verseKey}
                              data-highlighted={isHighlighted ? 'true' : undefined}
                              className={`inline-flex items-center ${highlightCls}`}
                            >
                              <BahriyyahAyahMarker
                                number={w.verseNum ?? w.text}
                                sizeEm={0.88}
                              />
                            </span>
                          );
                        }
                        const jalalah = isJalalahWord(w.text);
                        return (
                          <span
                            key={`${w.verseKey}-${i}`}
                            data-verse-key={w.verseKey}
                            data-highlighted={isHighlighted ? 'true' : undefined}
                            className={`${jalalah ? 'text-[#9b1c1c] ' : ''}${highlightCls}`}
                          >
                            {w.text}
                          </span>
                        );
                      })
                    ) : (
                      <span>&nbsp;</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div ref={containerRef} className="h-[100dvh] w-full overflow-hidden relative bg-[#ebe2c9]">
      {error && !displayCurrent ? (
        <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-center px-4">
          <p className="text-sm font-medium text-red-700">{error}</p>
          <button
            type="button"
            onClick={() => setPage((p) => p)}
            className="px-4 py-2 rounded-lg bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
          >
            Coba Lagi
          </button>
        </div>
      ) : (
        <PageCurlDeck
          pageKey={page}
          theme="parchment"
          canNext={page < 604}
          canPrev={page > 1}
          onNext={() => goToPage(page + 1)}
          onPrev={() => goToPage(page - 1)}
          onTap={handleDeckTap}
          onLongPress={handleDeckLongPress}
          current={renderSheet(displayCurrent, page, loading && !displayCurrent)}
          next={renderSheet(displayNext, page + 1, false)}
          prev={renderSheet(displayPrev, page - 1, false)}
        />
      )}

      {/* Floating Highlight Bar when an Ayah is highlighted (and no modal/popup is open) */}
      {highlightedVerseKey && overlay === null && (
        <div
          className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-1.5rem)] max-w-md rounded-2xl bg-amber-950/95 text-amber-50 border border-amber-400/40 shadow-xl px-3.5 py-2.5 flex items-center justify-between gap-2 backdrop-blur-sm"
          role="region"
          aria-label="Aksi ayat tersorot"
        >
          <div className="min-w-0">
            <p className="text-xs font-extrabold truncate text-amber-200">
              {formatVerseLabel(highlightedVerseKey)}
            </p>
            <p className="text-[10.5px] text-amber-100/80 truncate">
              Ketuk ayat tersorot untuk Audio, Terjemah & Tafsir
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => openAyahDetail(highlightedVerseKey)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-amber-950 text-[11px] font-extrabold cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Buka</span>
            </button>
            <button
              type="button"
              onClick={() => setHighlightedVerseKey(null)}
              className="p-1.5 rounded-lg text-amber-200 hover:bg-amber-900 cursor-pointer"
              aria-label="Hapus sorotan ayat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Full-Page Murotal Mini-Player when playing/paused while popup is closed */}
      {pageAudioStatus !== 'idle' && overlay === null && !highlightedVerseKey && (
        <div
          className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-1.5rem)] max-w-md rounded-2xl bg-emerald-950/95 text-emerald-50 border border-emerald-500/35 shadow-xl px-3.5 py-2.5 flex items-center justify-between gap-2.5 backdrop-blur-sm"
          role="region"
          aria-label="Pemutar murotal halaman"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Volume2 className="w-4 h-4 text-emerald-300 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-bold truncate">
                {recitingVerseKey ? formatVerseLabel(recitingVerseKey) : `Halaman ${page}`}
              </p>
              <p className="text-[10.5px] text-emerald-200/80 tabular-nums">
                Murotal Hal. {page} · Ayat {pageAudioIndex + 1} / {Math.max(1, pageVerseKeys.length)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleTogglePageAudio}
              className="p-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white cursor-pointer"
              aria-label={pageAudioStatus === 'playing' ? 'Jeda murotal halaman' : 'Lanjutkan murotal halaman'}
            >
              {pageAudioStatus === 'loading' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : pageAudioStatus === 'playing' ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={stopPageAudio}
              className="p-2 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-emerald-100 cursor-pointer"
              aria-label="Hentikan murotal halaman"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>
          </div>
        </div>
      )}

      {/* Tap Popup Controls Overlay */}
      {popupOpen && !navOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
          onClick={onCloseOverlay}
        >
          <div
            className="w-full max-w-sm max-h-[90dvh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-4 space-y-3.5 text-slate-900 dark:text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Popup Header */}
            <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-sm font-extrabold text-emerald-900 dark:text-emerald-300">
                  {currentSurah.name} · {currentSurah.arabic}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  Halaman {page} / 604 · Juz {currentJuz}
                </p>
              </div>
              <button
                type="button"
                onClick={onCloseOverlay}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Tutup popup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Audio Murotal Khusus 1 Halaman Penuh */}
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Volume2 className="w-4 h-4 text-emerald-800 dark:text-emerald-400 shrink-0" />
                  <span className="text-xs font-bold text-emerald-950 dark:text-emerald-200 truncate">
                    Murotal 1 Halaman (Hal. {page})
                  </span>
                </div>
                <span className="text-[11px] font-semibold tabular-nums text-emerald-800 dark:text-emerald-300 shrink-0">
                  {pageAudioStatus !== 'idle'
                    ? `${pageAudioIndex + 1}/${Math.max(1, pageVerseKeys.length)} ayat`
                    : `${pageVerseKeys.length} ayat`}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTogglePageAudio}
                  disabled={pageVerseKeys.length === 0}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                >
                  {pageAudioStatus === 'loading' ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : pageAudioStatus === 'playing' ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {pageAudioStatus === 'loading'
                      ? 'Memuat...'
                      : pageAudioStatus === 'playing'
                        ? 'Jeda Halaman'
                        : pageAudioStatus === 'paused'
                          ? 'Lanjutkan'
                          : 'Putar Halaman Ini'}
                  </span>
                </button>

                {pageAudioStatus !== 'idle' && (
                  <button
                    type="button"
                    onClick={stopPageAudio}
                    className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-xs font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer"
                    aria-label="Hentikan audio halaman"
                  >
                    <Square className="w-3 h-3 fill-current" />
                    <span>Stop</span>
                  </button>
                )}
              </div>

              <select
                value={qariId}
                onChange={(e) => setQariId(e.target.value)}
                aria-label="Pilih Qari murotal halaman"
                className="w-full text-xs font-medium py-1.5 px-2.5 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                {QARI_OPTIONS.map((q) => (
                  <option key={q.id} value={q.id}>
                    Qari: {q.label}
                  </option>
                ))}
              </select>

              {pageAudioStatus !== 'idle' && recitingVerseKey && (
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold text-emerald-900 dark:text-emerald-300 truncate">
                    Sedang dibaca: {formatVerseLabel(recitingVerseKey)}
                  </p>
                  <div className="w-full h-1.5 rounded-full bg-emerald-200/80 dark:bg-emerald-900/60 overflow-hidden">
                    <div
                      className="h-full bg-emerald-700 dark:bg-emerald-400 transition-all duration-300"
                      style={{
                        width: `${Math.min(
                          100,
                          ((pageAudioIndex + 1) / Math.max(1, pageVerseKeys.length)) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {pageAudioError && (
                <p className="text-[11px] font-medium text-red-700 dark:text-red-400">
                  {pageAudioError}
                </p>
              )}
            </div>

            {/* Pencarian Surat (Nomor Urutan 1–114) & Ayat */}
            <form
              onSubmit={handleSurahAyahSearchSubmit}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="mushaf-search-surah"
                  className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5"
                >
                  <Search className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                  <span>Cari Surat (No. 1–114) & Ayat</span>
                </label>
              </div>

              <div className="flex items-center gap-1.5">
                <input
                  id="mushaf-search-surah"
                  type="text"
                  inputMode="numeric"
                  value={searchSurahNo}
                  onChange={(e) => {
                    setSearchSurahNo(e.target.value);
                    if (searchError) setSearchError('');
                  }}
                  placeholder="No. Surat (1–114)"
                  aria-label="Nomor urutan surat (1 sampai 114)"
                  className="w-[46%] text-xs font-semibold tabular-nums py-2 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
                <input
                  id="mushaf-search-ayah"
                  type="number"
                  min={1}
                  max={previewSurahMeta?.ayahs ?? 286}
                  value={searchAyahNo}
                  onChange={(e) => {
                    setSearchAyahNo(e.target.value);
                    if (searchError) setSearchError('');
                  }}
                  placeholder={previewSurahMeta ? `Ayat (1–${previewSurahMeta.ayahs})` : 'No. Ayat'}
                  aria-label="Nomor ayat"
                  className="flex-1 min-w-0 text-xs font-semibold tabular-nums py-2 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
                <button
                  type="submit"
                  disabled={searchingAyah}
                  className="px-3 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-50 cursor-pointer shrink-0 inline-flex items-center gap-1"
                >
                  {searchingAyah ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <span>Cari</span>}
                </button>
              </div>

              {previewSurahMeta && !searchError && (
                <p className="text-[11px] font-medium text-emerald-800 dark:text-emerald-300">
                  {previewSurahMeta.number}. {previewSurahMeta.name} ({previewSurahMeta.arabic}) ·{' '}
                  {previewSurahMeta.ayahs} ayat
                </p>
              )}

              {searchError && (
                <p className="text-[11px] font-medium text-red-600 dark:text-red-400" role="alert">
                  {searchError}
                </p>
              )}
            </form>

            {/* Loncat Halaman */}
            <form onSubmit={handleJumpSubmit} className="flex items-center gap-2">
              <input
                type="number"
                min={1}
                max={604}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                placeholder="Loncat ke hal (1–604)"
                aria-label="Loncat ke nomor halaman (1 sampai 604)"
                className="flex-1 text-xs font-semibold tabular-nums py-2 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl border border-emerald-800 dark:border-emerald-500 text-xs font-bold text-emerald-900 dark:text-emerald-300 cursor-pointer"
              >
                Buka
              </button>
            </form>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setNavTab('surah');
                  onOpenOverlay('drawer');
                }}
                className="flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                <List className="w-4 h-4 text-emerald-800 dark:text-emerald-400" />
                <span>Daftar</span>
              </button>
              <button
                type="button"
                onClick={toggleBookmark}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl text-xs font-semibold cursor-pointer ${
                  isBookmarked
                    ? 'bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300'
                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                <span>{isBookmarked ? 'Ditandai' : 'Tandai'}</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Ukuran Tulisan
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setFontScale((s) => Math.max(0.85, Number((s - 0.05).toFixed(2))))}
                  className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
                >
                  A-
                </button>
                <span className="text-xs font-bold tabular-nums w-11 text-center">
                  {Math.round(fontScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setFontScale((s) => Math.min(1.25, Number((s + 0.05).toFixed(2))))}
                  className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
                >
                  A+
                </button>
              </div>
            </div>

            <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 leading-snug">
              Tekan lama pada ayat untuk menyorot · Ketuk sorotan untuk Audio 1 Ayat, Terjemah & Tafsir
            </p>

            <button
              type="button"
              onClick={() => {
                stopPageAudio();
                onBackToMenu();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Kembali ke Menu Utama</span>
            </button>
          </div>
        </div>
      )}

      {/* Ayah Detail Modal (Audio 1 Ayat, Terjemah & Tafsir) */}
      {ayahModalOpen && activeAyahModalKey && (
        <MushafAyahModal
          verseKey={activeAyahModalKey}
          qariId={qariId}
          onChangeQari={setQariId}
          onClose={onCloseOverlay}
        />
      )}

      {/* Surah / Juz / Bookmark Drawer */}
      {navOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={onCloseOverlay}
        >
          <div
            className="w-full sm:max-w-lg max-h-[82vh] bg-white dark:bg-slate-900 rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 dark:border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold">Navigasi Cepat Mushaf</h3>
              <button
                type="button"
                onClick={onCloseOverlay}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Tutup navigasi"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1 p-2 bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800">
              {(['surah', 'juz', 'bookmark'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setNavTab(t)}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
                    navTab === t
                      ? 'bg-emerald-800 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t === 'surah' ? 'Surah (114)' : t === 'juz' ? 'Juz (30)' : `Penanda (${bookmarks.length})`}
                </button>
              ))}
            </div>

            {navTab === 'surah' && (
              <div className="p-2.5 border-b border-slate-200 dark:border-slate-800">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={surahSearch}
                    onChange={(e) => setSurahSearch(e.target.value)}
                    placeholder="Cari nama, arti, atau nomor surah..."
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-2">
              {navTab === 'surah' && (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredSurahs.map((s) => (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => {
                        goToPage(s.page, true);
                        setHighlightedVerseKey(`${s.number}:1`);
                        onCloseAllOverlays();
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-left rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950/40 cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 rounded-md bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                          {s.number}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{s.name}</div>
                          <div className="text-[11px] text-slate-500">
                            {s.meaning} · {s.ayahs} ayat
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0 ml-2">
                        <div className="font-arabic text-base text-emerald-900 dark:text-emerald-300 leading-tight">
                          {s.arabic}
                        </div>
                        <div className="text-[10px] text-slate-500 tabular-nums">Hal {s.page}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {navTab === 'juz' && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-1">
                  {JUZ_START_PAGES.map((j) => (
                    <button
                      key={j.juz}
                      type="button"
                      onClick={() => {
                        goToPage(j.page);
                        onCloseAllOverlays();
                      }}
                      className={`p-2.5 rounded-xl border text-left cursor-pointer ${
                        currentJuz === j.juz
                          ? 'bg-emerald-800 text-white border-emerald-800'
                          : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <div className="text-xs font-bold tabular-nums">Juz {j.juz}</div>
                      <div className={`text-[11px] truncate ${currentJuz === j.juz ? 'text-emerald-100' : 'text-slate-500'}`}>
                        {j.label} · Hal {j.page}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {navTab === 'bookmark' && (
                <div className="p-2">
                  {bookmarks.length === 0 ? (
                    <div className="text-center py-8 text-xs text-slate-500">
                      Belum ada halaman yang ditandai.
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {bookmarks.map((p) => (
                        <div
                          key={p}
                          className="flex items-center justify-between px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              goToPage(p);
                              onCloseAllOverlays();
                            }}
                            className="flex-1 text-left cursor-pointer"
                          >
                            <div className="text-xs font-bold tabular-nums">
                              Halaman {p} · Juz {getJuzForPage(p)}
                            </div>
                            <div className="text-[11px] text-slate-500">{getSurahForPage(p).name}</div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setBookmarks((prev) => prev.filter((x) => x !== p))}
                            className="text-xs font-medium text-red-600 px-2 py-1 cursor-pointer"
                          >
                            Hapus
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
