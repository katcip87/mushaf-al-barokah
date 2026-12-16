import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Home,
  List,
  Loader2,
  Pause,
  Play,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { SURAH_META } from '../data/surahMeta';
import { PageCurlDeck } from './PageCurlDeck';
import { BahriyyahAyahMarker } from './BahriyyahOrnaments';
import { AppOverlay } from '../utils/backNavigation';
import {
  buildPrintPaginationConfig,
  paginatePrintBlocks,
  PrintBlockInput,
  PrintFragment,
} from '../utils/printBookPaginator';
import { usePrintViewport } from '../hooks/usePrintViewport';

interface AyahItem {
  number: number;
  arab: string;
  latin: string;
  translation: string;
  audioUrl?: string;
}

interface SurahDetail {
  number: number;
  name: string;
  arabic: string;
  meaning: string;
  revelation: string;
  ayahCount: number;
  audioUrl?: string;
  ayahs: AyahItem[];
}

const surahCache = new Map<number, SurahDetail>();
const STORAGE_LAST_SURAH = 'albarokah_terjemah_last_surah';

async function fetchSurahDetail(num: number): Promise<SurahDetail> {
  if (surahCache.has(num)) return surahCache.get(num)!;

  try {
    const res = await fetch(`https://equran.id/api/v2/surat/${num}`);
    if (res.ok) {
      const json = await res.json();
      const d = json.data;
      if (d && Array.isArray(d.ayat)) {
        const audioUrl =
          d.audioFull?.['05'] || d.audioFull?.['01'] || Object.values(d.audioFull || {})[0];
        const detail: SurahDetail = {
          number: d.nomor,
          name: d.namaLatin,
          arabic: d.nama,
          meaning: d.arti,
          revelation: d.tempatTurun,
          ayahCount: d.jumlahAyat,
          audioUrl: typeof audioUrl === 'string' ? audioUrl : undefined,
          ayahs: d.ayat.map(
            (a: {
              nomorAyat: number;
              teksArab: string;
              teksLatin: string;
              teksIndonesia: string;
              audio?: Record<string, string>;
            }) => {
              const ayahAudio =
                a.audio?.['05'] || a.audio?.['01'] || Object.values(a.audio || {})[0];
              return {
                number: a.nomorAyat,
                arab: a.teksArab,
                latin: a.teksLatin,
                translation: a.teksIndonesia,
                audioUrl: typeof ayahAudio === 'string' ? ayahAudio : undefined,
              };
            }
          ),
        };
        surahCache.set(num, detail);
        return detail;
      }
    }
  } catch {
    // Fallback below
  }

  const resFb = await fetch(
    `https://api.alquran.cloud/v1/surah/${num}/editions/quran-uthmani,id.indonesian`
  );
  if (!resFb.ok) throw new Error('Gagal memuat surah. Periksa koneksi internet.');
  const jsonFb = await resFb.json();
  const arabEd = jsonFb.data?.[0];
  const idEd = jsonFb.data?.[1];
  const meta = SURAH_META.find((s) => s.number === num);

  const detail: SurahDetail = {
    number: num,
    name: meta?.name || arabEd?.englishName || `Surah ${num}`,
    arabic: meta?.arabic || arabEd?.name || '',
    meaning: meta?.meaning || '',
    revelation: meta?.revelation || '',
    ayahCount: arabEd?.numberOfAyahs || 0,
    ayahs: (arabEd?.ayahs || []).map(
      (a: { number: number; numberInSurah: number; text: string }, idx: number) => ({
        number: a.numberInSurah,
        arab: a.text,
        latin: '',
        translation: idEd?.ayahs?.[idx]?.text || '',
        audioUrl: `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${a.number}.mp3`,
      })
    ),
  };
  surahCache.set(num, detail);
  return detail;
}

/**
 * Mengubah daftar ayat menjadi blok aliran buku cetak tetap (tanpa bingkai):
 * ayat yang panjang dapat terpotong bersih di akhir halaman dan berlanjut di awal halaman berikutnya
 * agar setiap lembaran terisi penuh dari atas sampai bawah tanpa ruang kosong.
 */
function buildTerjemahBlocks(
  detail: SurahDetail,
  showLatin: boolean
): PrintBlockInput[] {
  const blocks: PrintBlockInput[] = [];

  blocks.push({
    id: `surah-title-${detail.number}`,
    itemId: `surah-${detail.number}`,
    kind: 'surah-banner',
    title: `${detail.number}. Surah ${detail.name}`,
    arabicTitle: detail.arabic,
    subtitle: `${detail.meaning} · ${detail.ayahCount} Ayat · ${detail.revelation}`,
    fixedHeightPx: 48,
    marginBottomPx: 8,
  });

  if (detail.number !== 1 && detail.number !== 9) {
    blocks.push({
      id: `bismillah-${detail.number}`,
      itemId: `surah-${detail.number}`,
      kind: 'bismillah',
      text: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
      fixedHeightPx: 46,
      marginBottomPx: 10,
    });
  }

  for (const ayah of detail.ayahs) {
    const itemId = `${detail.number}:${ayah.number}`;
    const hasLatin = showLatin && Boolean(ayah.latin?.trim());

    blocks.push({
      id: `ayah-${ayah.number}-arab`,
      itemId,
      ayahNumber: ayah.number,
      kind: 'arab',
      text: ayah.arab,
      suffixMarkerNumber: ayah.number,
      audioUrl: ayah.audioUrl,
      marginTopPx: 10,
      marginBottomPx: 6,
    });

    if (hasLatin) {
      blocks.push({
        id: `ayah-${ayah.number}-latin`,
        itemId,
        ayahNumber: ayah.number,
        kind: 'latin',
        prefix: `${ayah.number}. `,
        text: ayah.latin,
        audioUrl: ayah.audioUrl,
        marginBottomPx: 4,
      });
    }

    blocks.push({
      id: `ayah-${ayah.number}-trans`,
      itemId,
      ayahNumber: ayah.number,
      kind: 'translation',
      prefix: hasLatin ? undefined : `${ayah.number}. `,
      text: ayah.translation,
      indentLeftPx: hasLatin ? 18 : 0,
      marginBottomPx: 10,
    });
  }

  return blocks;
}

export const QuranTerjemahView: React.FC<{
  onOpenInMushaf?: (page: number) => void;
  overlay: AppOverlay;
  onOpenOverlay: (overlay: Exclude<AppOverlay, null>) => void;
  onCloseOverlay: () => void;
  onCloseAllOverlays: () => void;
  onBackToMenu: () => void;
}> = ({
  onOpenInMushaf,
  overlay,
  onOpenOverlay,
  onCloseOverlay,
  onCloseAllOverlays,
  onBackToMenu,
}) => {
  const [selectedNum, setSelectedNum] = useState<number>(() => {
    const saved = parseInt(localStorage.getItem(STORAGE_LAST_SURAH) || '1', 10);
    return saved >= 1 && saved <= 114 ? saved : 1;
  });
  const [sheetIdx, setSheetIdx] = useState<number>(0);
  const [jumpToLastSheet, setJumpToLastSheet] = useState(false);
  const [pendingAyahJump, setPendingAyahJump] = useState<number | null>(null);
  const [highlightedAyah, setHighlightedAyah] = useState<string | null>(null);

  const [detail, setDetail] = useState<SurahDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showLatin, setShowLatin] = useState(true);
  const [arabSize, setArabSize] = useState<number>(26);

  const popupOpen = overlay === 'popup';
  const listOpen = overlay === 'drawer';
  const [search, setSearch] = useState('');
  const [jumpSurahInput, setJumpSurahInput] = useState('');
  const [jumpAyahInput, setJumpAyahInput] = useState('');

  // Audio playback (supports both full surah AND single highlighted ayah!)
  const [playingKey, setPlayingKey] = useState<string | null>(null); // 'surah' or 'surah:ayah'
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const viewport = usePrintViewport(containerRef);

  useEffect(() => {
    localStorage.setItem(STORAGE_LAST_SURAH, String(selectedNum));
  }, [selectedNum]);

  useEffect(() => {
    let active = true;
    const cached = surahCache.get(selectedNum);
    if (cached) {
      setDetail(cached);
      setLoading(false);
    } else {
      setLoading(true);
    }
    setError('');
    setPlayingKey(null);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    fetchSurahDetail(selectedNum)
      .then((res) => {
        if (!active) return;
        setDetail(res);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Gagal memuat surah');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedNum]);

  const currentDetail = surahCache.get(selectedNum) ?? (detail?.number === selectedNum ? detail : null);

  const printConfig = useMemo(
    () => buildPrintPaginationConfig(viewport.w, viewport.h, arabSize),
    [viewport.w, viewport.h, arabSize]
  );

  const sheets = useMemo<PrintFragment[][]>(() => {
    if (!currentDetail) return [];
    const blocks = buildTerjemahBlocks(currentDetail, showLatin);
    return paginatePrintBlocks(blocks, printConfig);
  }, [currentDetail, showLatin, printConfig, viewport.fontsReady]);

  useEffect(() => {
    if (!sheets.length) return;
    if (pendingAyahJump !== null) {
      const targetSheet = sheets.findIndex((sh) =>
        sh.some((frag) => frag.ayahNumber === pendingAyahJump)
      );
      if (targetSheet >= 0) {
        setSheetIdx(targetSheet);
        setHighlightedAyah(`${selectedNum}:${pendingAyahJump}`);
      } else {
        setSheetIdx(0);
      }
      setPendingAyahJump(null);
      return;
    }
    if (jumpToLastSheet) {
      setSheetIdx(sheets.length - 1);
      setJumpToLastSheet(false);
    } else if (sheetIdx >= sheets.length) {
      setSheetIdx(0);
    }
  }, [sheets, jumpToLastSheet, sheetIdx, pendingAyahJump, selectedNum]);

  const goNextSheet = useCallback(() => {
    if (sheetIdx < sheets.length - 1) {
      setSheetIdx((i) => i + 1);
    } else if (selectedNum < 114) {
      setJumpToLastSheet(false);
      setSheetIdx(0);
      setSelectedNum((n) => n + 1);
    }
  }, [sheetIdx, sheets.length, selectedNum]);

  const goPrevSheet = useCallback(() => {
    if (sheetIdx > 0) {
      setSheetIdx((i) => i - 1);
    } else if (selectedNum > 1) {
      setJumpToLastSheet(true);
      setSelectedNum((n) => n - 1);
    }
  }, [sheetIdx, selectedNum]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === 'Escape') {
        if (overlay !== null) onCloseOverlay();
        return;
      }
      if (listOpen) return;
      if (e.key === 'ArrowLeft') goNextSheet();
      if (e.key === 'ArrowRight') goPrevSheet();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [listOpen, overlay, onCloseOverlay, goNextSheet, goPrevSheet]);

  const playUrl = (url: string | undefined, key: string) => {
    const audio = audioRef.current;
    if (!audio || !url) return;
    if (playingKey === key) {
      audio.pause();
      setPlayingKey(null);
      return;
    }
    audio.src = url;
    audio
      .play()
      .then(() => setPlayingKey(key))
      .catch(() => setPlayingKey(null));
  };

  const handleJumpSurahAyah = (e: React.FormEvent) => {
    e.preventDefault();
    const sNum = parseInt(jumpSurahInput, 10);
    const aNum = parseInt(jumpAyahInput, 10);
    if (Number.isNaN(sNum) || sNum < 1 || sNum > 114) return;

    const targetAyah = Number.isNaN(aNum) || aNum < 1 ? 1 : aNum;
    setJumpToLastSheet(false);
    setPendingAyahJump(targetAyah);
    if (sNum === selectedNum && sheets.length > 0) {
      const idx = sheets.findIndex((sh) => sh.some((frag) => frag.ayahNumber === targetAyah));
      if (idx >= 0) setSheetIdx(idx);
      setHighlightedAyah(`${sNum}:${targetAyah}`);
      setPendingAyahJump(null);
    } else {
      setSelectedNum(sNum);
    }
    onCloseAllOverlays();
  };

  const filteredSurahs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SURAH_META;
    return SURAH_META.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.meaning.toLowerCase().includes(q) ||
        String(s.number) === q
    );
  }, [search]);

  const currentMeta = SURAH_META.find((s) => s.number === selectedNum);
  const canNext = selectedNum < 114 || sheetIdx < sheets.length - 1;
  const canPrev = selectedNum > 1 || sheetIdx > 0;

  const renderSheet = (idx: number) => {
    const fragments = sheets[idx] || [];
    const surahTitle = currentDetail?.name || currentMeta?.name || '';

    return (
      <div className="w-full h-full flex flex-col px-5 sm:px-10 py-3 sm:py-3.5 overflow-hidden bg-[#fdfaf0] text-[#1a1815]">
        {/* Running book header — clean print typography without frame */}
        <div className="shrink-0 max-w-2xl mx-auto w-full text-center pb-1.5 mb-1.5 border-b border-[#e5dac0] text-[11px] font-semibold tracking-wide text-[#5b3d1e]/85">
          Surah {surahTitle}
        </div>

        {loading && !currentDetail ? (
          <div className="flex-1 flex items-center justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-emerald-800" />
          </div>
        ) : (
          <div
            className="flex-1 min-h-0 max-w-2xl mx-auto w-full overflow-hidden"
            data-sheet-content="terjemah"
          >
            {fragments.map((frag) => {
              if (frag.kind === 'surah-banner') {
                return (
                  <div
                    key={frag.key}
                    style={{
                      marginTop: `${frag.marginTopPx}px`,
                      marginBottom: `${frag.marginBottomPx}px`,
                    }}
                    className="text-center pb-2 border-b border-[#dfd2b5]"
                  >
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-sm sm:text-base font-extrabold text-[#1a1815]">
                        {frag.title}
                      </span>
                      {frag.arabicTitle && (
                        <span className="font-arabic text-xl sm:text-2xl text-[#5b3d1e]">
                          {frag.arabicTitle}
                        </span>
                      )}
                    </div>
                    {frag.subtitle && (
                      <p className="text-[11px] text-[#5b3d1e]/80">{frag.subtitle}</p>
                    )}
                  </div>
                );
              }

              if (frag.kind === 'bismillah') {
                return (
                  <p
                    key={frag.key}
                    dir="rtl"
                    style={{
                      marginTop: `${frag.marginTopPx}px`,
                      marginBottom: `${frag.marginBottomPx}px`,
                      fontSize: `${Math.max(22, arabSize)}px`,
                      lineHeight: '46px',
                    }}
                    className="font-arabic text-center text-[#171411]"
                  >
                    {frag.text}
                  </p>
                );
              }

              const isHighlighted = highlightedAyah === frag.itemId;
              const isAyahPlaying = playingKey === frag.itemId;
              const highlightBg = isHighlighted ? 'bg-amber-200/45 rounded px-1 -mx-1' : '';

              if (frag.kind === 'arab') {
                const rawText = frag.text || '';
                const lastSpaceIdx = rawText.lastIndexOf(' ');
                const headArab = lastSpaceIdx >= 0 ? rawText.slice(0, lastSpaceIdx + 1) : '';
                const tailArab = lastSpaceIdx >= 0 ? rawText.slice(lastSpaceIdx + 1) : rawText;

                return (
                  <div
                    key={frag.key}
                    data-ayah-num={frag.ayahNumber}
                    style={{
                      marginTop: `${frag.marginTopPx}px`,
                      marginBottom: `${frag.marginBottomPx}px`,
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setHighlightedAyah(frag.itemId);
                    }}
                    className={`cursor-pointer ${highlightBg}`}
                  >
                    <p
                      dir="rtl"
                      className="font-arabic text-right text-[#171411]"
                      style={{
                        fontSize: `${printConfig.arabFontSizePx}px`,
                        lineHeight: `${printConfig.arabLineHeightPx}px`,
                      }}
                    >
                      {frag.suffixMarkerNumber !== undefined ? (
                        <>
                          {headArab}
                          <span className="whitespace-nowrap">
                            {tailArab}
                            {'\u00A0'}
                            <BahriyyahAyahMarker number={frag.suffixMarkerNumber} sizeEm={0.86} />
                          </span>
                        </>
                      ) : (
                        rawText
                      )}
                    </p>
                  </div>
                );
              }

              if (frag.kind === 'latin') {
                const rawLatin = frag.text || '';
                const lastSpaceIdx = rawLatin.lastIndexOf(' ');
                const headLatin = lastSpaceIdx >= 0 ? rawLatin.slice(0, lastSpaceIdx + 1) : '';
                const tailLatin = lastSpaceIdx >= 0 ? rawLatin.slice(lastSpaceIdx + 1) : rawLatin;
                const hasInlineAudio = !frag.isContinuation && Boolean(frag.audioUrl);

                return (
                  <div
                    key={frag.key}
                    data-ayah-num={frag.ayahNumber}
                    style={{
                      marginTop: `${frag.marginTopPx}px`,
                      marginBottom: `${frag.marginBottomPx}px`,
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setHighlightedAyah(frag.itemId);
                    }}
                    className={`cursor-pointer ${highlightBg}`}
                  >
                    <p
                      className="font-bold italic text-[#23201c]"
                      style={{
                        fontSize: `${printConfig.latinFontSizePx}px`,
                        lineHeight: `${printConfig.latinLineHeightPx}px`,
                      }}
                    >
                      {frag.prefix}
                      {hasInlineAudio ? (
                        <>
                          {headLatin}
                          <span className="whitespace-nowrap">
                            {tailLatin}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setHighlightedAyah(frag.itemId);
                                playUrl(frag.audioUrl, frag.itemId);
                              }}
                              className={`inline-flex items-center justify-center align-middle ml-1.5 p-0.5 rounded cursor-pointer ${
                                isAyahPlaying
                                  ? 'bg-emerald-800 text-white'
                                  : 'text-emerald-900/60 hover:text-emerald-900'
                              }`}
                              title={`Putar audio ayat ${frag.ayahNumber}`}
                              aria-label={`Putar audio ayat ${frag.ayahNumber}`}
                            >
                              {isAyahPlaying ? (
                                <Pause className="w-3 h-3" />
                              ) : (
                                <Volume2 className="w-3 h-3" />
                              )}
                            </button>
                          </span>
                        </>
                      ) : (
                        rawLatin
                      )}
                    </p>
                  </div>
                );
              }

              // translation
              return (
                <div
                  key={frag.key}
                  data-ayah-num={frag.ayahNumber}
                  style={{
                    marginTop: `${frag.marginTopPx}px`,
                    marginBottom: `${frag.marginBottomPx}px`,
                    paddingLeft: `${frag.indentLeftPx}px`,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setHighlightedAyah(frag.itemId);
                  }}
                  className={`cursor-pointer ${highlightBg}`}
                >
                  <p
                    className="text-[#38332d]"
                    style={{
                      fontSize: `${printConfig.transFontSizePx}px`,
                      lineHeight: `${printConfig.transLineHeightPx}px`,
                    }}
                  >
                    {frag.prefix && <span className="font-bold">{frag.prefix}</span>}
                    {frag.text}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Running book page number footer — minimal, no frame */}
        <div className="shrink-0 max-w-2xl mx-auto w-full text-center pt-1.5 mt-1 border-t border-[#e5dac0] text-[11px] font-semibold text-[#5b3d1e]/85 tabular-nums">
          {idx + 1} / {Math.max(1, sheets.length)}
        </div>
      </div>
    );
  };

  return (
    <div ref={containerRef} className="h-[100dvh] w-full overflow-hidden relative bg-[#ebe2c9]">
      <audio
        ref={audioRef}
        onEnded={() => setPlayingKey(null)}
        preload="none"
      />

      {error && !currentDetail ? (
        <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-center px-4">
          <p className="text-sm font-medium text-red-700">{error}</p>
          <button
            type="button"
            onClick={() => setSelectedNum((n) => n)}
            className="px-4 py-2 rounded-lg bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
          >
            Coba Lagi
          </button>
        </div>
      ) : (
        <PageCurlDeck
          pageKey={`${selectedNum}-${sheetIdx}`}
          theme="parchment"
          canNext={canNext}
          canPrev={canPrev}
          onNext={goNextSheet}
          onPrev={goPrevSheet}
          onTap={() => (overlay === null ? onOpenOverlay('popup') : onCloseOverlay())}
          current={renderSheet(sheetIdx)}
          next={sheetIdx < sheets.length - 1 ? renderSheet(sheetIdx + 1) : undefined}
          prev={sheetIdx > 0 ? renderSheet(sheetIdx - 1) : undefined}
        />
      )}

      {/* Single-Tap Popup Controls */}
      {popupOpen && !listOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={onCloseOverlay}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-4 space-y-3.5 text-slate-900 dark:text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-sm font-extrabold text-emerald-900 dark:text-emerald-300">
                  {selectedNum}. {currentDetail?.name || currentMeta?.name} ·{' '}
                  {currentDetail?.arabic || currentMeta?.arabic}
                </h3>
                <p className="text-xs text-slate-500 tabular-nums">
                  Lembar {sheetIdx + 1} / {Math.max(1, sheets.length)} ·{' '}
                  {currentDetail?.meaning || currentMeta?.meaning}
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

            {/* Direct Search by Surah Number & Ayah Number */}
            <form onSubmit={handleJumpSurahAyah} className="grid grid-cols-7 gap-1.5">
              <input
                type="number"
                min={1}
                max={114}
                value={jumpSurahInput}
                onChange={(e) => setJumpSurahInput(e.target.value)}
                placeholder="No. Surat"
                className="col-span-3 text-xs font-semibold tabular-nums py-2 px-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              <input
                type="number"
                min={1}
                value={jumpAyahInput}
                onChange={(e) => setJumpAyahInput(e.target.value)}
                placeholder="Ayat"
                className="col-span-2 text-xs font-semibold tabular-nums py-2 px-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              <button
                type="submit"
                className="col-span-2 py-2 rounded-xl bg-emerald-800 text-white text-xs font-bold cursor-pointer"
              >
                Cari
              </button>
            </form>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!canNext}
                onClick={goNextSheet}
                className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-emerald-800 text-white text-xs font-bold disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Berikutnya</span>
              </button>
              <button
                type="button"
                disabled={!canPrev}
                onClick={goPrevSheet}
                className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-emerald-800 text-white text-xs font-bold disabled:opacity-35 cursor-pointer"
              >
                <span>Sebelumnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onOpenOverlay('drawer')}
                className="flex flex-col items-center gap-1 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold cursor-pointer"
              >
                <List className="w-4 h-4 text-emerald-800 dark:text-emerald-400" />
                <span>Surah</span>
              </button>
              <button
                type="button"
                onClick={() => setShowLatin((v) => !v)}
                className={`flex flex-col items-center gap-1 py-2 rounded-xl text-[11px] font-semibold cursor-pointer ${
                  showLatin
                    ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300'
                    : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                <span className="text-xs font-extrabold leading-4">Aa</span>
                <span>Latin</span>
              </button>
              <button
                type="button"
                disabled={!currentDetail?.audioUrl}
                onClick={() => playUrl(currentDetail?.audioUrl, 'surah')}
                className="flex flex-col items-center gap-1 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold disabled:opacity-40 cursor-pointer"
              >
                {playingKey === 'surah' ? (
                  <Pause className="w-4 h-4 text-emerald-800 dark:text-emerald-400" />
                ) : (
                  <Play className="w-4 h-4 text-emerald-800 dark:text-emerald-400" />
                )}
                <span>{playingKey === 'surah' ? 'Jeda' : 'Audio'}</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Ukuran Huruf Arab
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setArabSize((s) => Math.max(18, s - 2))}
                  className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
                >
                  A-
                </button>
                <span className="text-xs font-bold tabular-nums w-7 text-center">{arabSize}</span>
                <button
                  type="button"
                  onClick={() => setArabSize((s) => Math.min(36, s + 2))}
                  className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
                >
                  A+
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {currentMeta && onOpenInMushaf && (
                <button
                  type="button"
                  onClick={() => onOpenInMushaf(currentMeta.page)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Mushaf</span>
                </button>
              )}
              <button
                type="button"
                onClick={onBackToMenu}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>Menu Utama</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Surah List Drawer */}
      {listOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={onCloseOverlay}
        >
          <div
            className="w-full sm:max-w-lg max-h-[82vh] bg-white dark:bg-slate-900 rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 dark:border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold">Pilih Surah (114)</h3>
              <button
                type="button"
                onClick={onCloseOverlay}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Tutup daftar surah"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-2.5 border-b border-slate-200 dark:border-slate-800">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nomor, nama, atau arti surah..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 p-1">
              {filteredSurahs.map((s) => (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => {
                    setJumpToLastSheet(false);
                    setSheetIdx(0);
                    setSelectedNum(s.number);
                    onCloseAllOverlays();
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 text-left rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950/40 cursor-pointer ${
                    selectedNum === s.number ? 'bg-emerald-50 dark:bg-emerald-950/50' : ''
                  }`}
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
                  <div className="font-arabic text-base text-emerald-900 dark:text-emerald-300 shrink-0 ml-2">
                    {s.arabic}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
