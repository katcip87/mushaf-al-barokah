import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Home,
  List,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  DOA_BADA_SHOLAT,
  DOA_KHATAM_QURAN,
  DoaTahlilStep,
  TAHLIL_STEPS,
} from '../data/doaTahlilData';
import { toArabicIndicDigits } from '../data/surahMeta';
import { PageCurlDeck } from './PageCurlDeck';
import { AppOverlay } from '../utils/backNavigation';
import {
  buildPrintPaginationConfig,
  paginatePrintBlocks,
  PrintBlockInput,
  PrintFragment,
} from '../utils/printBookPaginator';
import { usePrintViewport } from '../hooks/usePrintViewport';

export type DoaTahlilTab = 'khatam' | 'sholat' | 'tahlil';

interface TabMeta {
  id: DoaTahlilTab;
  shortLabel: string;
  fullTitle: string;
  drawerTitle: string;
  items: DoaTahlilStep[];
}

export const DOA_TAHLIL_TABS: TabMeta[] = [
  {
    id: 'khatam',
    shortLabel: "Do'a Khatam Qur'an",
    fullTitle: "Do'a Khatam Al-Qur'an Lengkap",
    drawerTitle: "Daftar Bagian Do'a Khatam Qur'an",
    items: DOA_KHATAM_QURAN,
  },
  {
    id: 'sholat',
    shortLabel: "Doa Ba'da Sholat",
    fullTitle: "Doa Ba'da Sholat Lengkap",
    drawerTitle: "Urutan Wirid & Doa Ba'da Sholat",
    items: DOA_BADA_SHOLAT,
  },
  {
    id: 'tahlil',
    shortLabel: 'Tahlil Lengkap',
    fullTitle: 'Tahlil Lengkap & Doa Arwah',
    drawerTitle: 'Urutan Bacaan Tahlil Lengkap',
    items: TAHLIL_STEPS,
  },
];

export function buildDoaTahlilBlocks(
  items: DoaTahlilStep[],
  showLatin: boolean,
  showTrans: boolean
): PrintBlockInput[] {
  const blocks: PrintBlockInput[] = [];

  for (const item of items) {
    const hasLatin = showLatin && Boolean(item.latin?.trim());

    blocks.push({
      id: `${item.id}-heading`,
      itemId: item.id,
      kind: 'heading',
      title: `${item.order}. ${item.title}`,
      subtitle: item.repeatLabel,
      fixedHeightPx: 28,
      marginTopPx: 14,
      marginBottomPx: 4,
    });

    blocks.push({
      id: `${item.id}-arab`,
      itemId: item.id,
      kind: 'arab',
      text: item.arab,
      marginBottomPx: 6,
    });

    if (hasLatin) {
      blocks.push({
        id: `${item.id}-latin`,
        itemId: item.id,
        kind: 'latin',
        text: item.latin,
        marginBottomPx: 4,
      });
    }

    if (showTrans && item.translation?.trim()) {
      blocks.push({
        id: `${item.id}-trans`,
        itemId: item.id,
        kind: 'translation',
        text: item.translation,
        indentLeftPx: hasLatin ? 14 : 0,
        marginBottomPx: item.repeatTarget ? 4 : 8,
      });
    }

    if (item.repeatTarget && item.repeatTarget > 0) {
      blocks.push({
        id: `${item.id}-counter`,
        itemId: item.id,
        kind: 'counter',
        repeatTarget: item.repeatTarget,
        fixedHeightPx: 34,
        marginBottomPx: 8,
      });
    }
  }

  return blocks;
}

export const DoaTahlilView: React.FC<{
  overlay: AppOverlay;
  onOpenOverlay: (overlay: Exclude<AppOverlay, null>) => void;
  onCloseOverlay: () => void;
  onCloseAllOverlays: () => void;
  onBackToMenu: () => void;
}> = ({
  overlay,
  onOpenOverlay,
  onCloseOverlay,
  onCloseAllOverlays,
  onBackToMenu,
}) => {
  const [mode, setMode] = useState<DoaTahlilTab>('khatam');
  const [sheetIdx, setSheetIdx] = useState(0);
  const [showLatin, setShowLatin] = useState(true);
  const [showTrans, setShowTrans] = useState(true);
  const [arabSize, setArabSize] = useState(25);
  const [counters, setCounters] = useState<Record<string, number>>({});

  const popupOpen = overlay === 'popup';
  const listOpen = overlay === 'drawer';

  const sheetHostRef = useRef<HTMLDivElement>(null);
  const viewport = usePrintViewport(sheetHostRef);

  const activeTab = useMemo(
    () => DOA_TAHLIL_TABS.find((t) => t.id === mode) || DOA_TAHLIL_TABS[0],
    [mode]
  );

  const flatItems = activeTab.items;

  const printConfig = useMemo(
    () => buildPrintPaginationConfig(viewport.w, viewport.h, arabSize),
    [viewport.w, viewport.h, arabSize]
  );

  const sheets = useMemo<PrintFragment[][]>(() => {
    const blocks = buildDoaTahlilBlocks(flatItems, showLatin, showTrans);
    return paginatePrintBlocks(blocks, printConfig);
  }, [flatItems, showLatin, showTrans, printConfig, viewport.fontsReady]);

  const safeIdx = Math.min(sheetIdx, Math.max(0, sheets.length - 1));

  useEffect(() => {
    if (sheetIdx > 0 && sheetIdx >= sheets.length && sheets.length > 0) {
      setSheetIdx(sheets.length - 1);
    }
  }, [sheetIdx, sheets.length]);

  const current = useMemo(() => {
    const firstId = sheets[safeIdx]?.[0]?.itemId;
    return flatItems.find((x) => x.id === firstId) || flatItems[0];
  }, [sheets, safeIdx, flatItems]);

  const goNext = useCallback(() => {
    setSheetIdx((i) => Math.min(Math.max(0, sheets.length - 1), i + 1));
  }, [sheets.length]);

  const goPrev = useCallback(() => {
    setSheetIdx((i) => Math.max(0, i - 1));
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (overlay !== null) onCloseOverlay();
        return;
      }
      if (listOpen) return;
      if (e.key === 'ArrowLeft') goNext();
      if (e.key === 'ArrowRight') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [listOpen, overlay, onCloseOverlay, goNext, goPrev]);

  const switchMode = (nextMode: DoaTahlilTab) => {
    setMode(nextMode);
    setSheetIdx(0);
  };

  const renderSheet = (idx: number) => {
    const fragments = sheets[idx];
    if (!fragments || fragments.length === 0) return null;

    return (
      <div className="w-full h-full flex flex-col px-5 sm:px-10 py-3 sm:py-3.5 overflow-hidden bg-[#fdfaf0] text-[#1a1815]">
        {/* Running book header — clean, no frame */}
        <div className="shrink-0 max-w-2xl mx-auto w-full text-center pb-1.5 mb-1.5 border-b border-[#e5dac0] text-[11px] font-semibold tracking-wide text-[#5b3d1e]/85 truncate">
          {activeTab.fullTitle}
        </div>

        <div
          className="flex-1 min-h-0 max-w-2xl mx-auto w-full overflow-hidden"
          data-sheet-content="doa-tahlil"
        >
          {fragments.map((frag) => {
            if (frag.kind === 'heading') {
              return (
                <div
                  key={frag.key}
                  style={{
                    marginTop: `${frag.marginTopPx}px`,
                    marginBottom: `${frag.marginBottomPx}px`,
                  }}
                  className="flex items-baseline justify-between gap-2 pb-1 border-b border-[#e2d4b0]/90"
                >
                  <span className="text-xs sm:text-sm font-extrabold text-[#7a1616] truncate">
                    {frag.title}
                  </span>
                  {frag.subtitle && (
                    <span className="text-[11px] font-semibold text-[#5b3d1e]/80 whitespace-nowrap shrink-0">
                      {frag.subtitle}
                    </span>
                  )}
                </div>
              );
            }

            if (frag.kind === 'arab') {
              return (
                <p
                  key={frag.key}
                  dir="rtl"
                  className="font-arabic text-right text-[#171411]"
                  style={{
                    marginTop: `${frag.marginTopPx}px`,
                    marginBottom: `${frag.marginBottomPx}px`,
                    fontSize: `${printConfig.arabFontSizePx}px`,
                    lineHeight: `${printConfig.arabLineHeightPx}px`,
                  }}
                >
                  {frag.text}
                </p>
              );
            }

            if (frag.kind === 'latin') {
              return (
                <p
                  key={frag.key}
                  className="font-bold italic text-[#23201c]"
                  style={{
                    marginTop: `${frag.marginTopPx}px`,
                    marginBottom: `${frag.marginBottomPx}px`,
                    fontSize: `${printConfig.latinFontSizePx}px`,
                    lineHeight: `${printConfig.latinLineHeightPx}px`,
                  }}
                >
                  {frag.text}
                </p>
              );
            }

            if (frag.kind === 'counter') {
              const target = frag.repeatTarget || 0;
              const count = counters[frag.itemId] || 0;
              return (
                <div
                  key={frag.key}
                  style={{
                    marginTop: `${frag.marginTopPx}px`,
                    marginBottom: `${frag.marginBottomPx}px`,
                  }}
                  className="flex items-center justify-end gap-2"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCounters((prev) => {
                        const cur = prev[frag.itemId] || 0;
                        return { ...prev, [frag.itemId]: cur >= target ? 0 : cur + 1 };
                      });
                    }}
                    className={`px-3.5 py-1 rounded-lg text-xs font-bold tabular-nums cursor-pointer ${
                      count >= target
                        ? 'bg-emerald-600 text-white'
                        : 'bg-emerald-800 text-white hover:bg-emerald-900'
                    }`}
                  >
                    {count} / {target}
                  </button>
                  {count > 0 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCounters((prev) => ({ ...prev, [frag.itemId]: 0 }));
                      }}
                      className="p-1.5 rounded-lg border border-[#c6922c]/50 opacity-75 hover:opacity-100 cursor-pointer"
                      aria-label="Reset hitungan"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            }

            return (
              <p
                key={frag.key}
                className="text-[#38332d]"
                style={{
                  marginTop: `${frag.marginTopPx}px`,
                  marginBottom: `${frag.marginBottomPx}px`,
                  paddingLeft: `${frag.indentLeftPx}px`,
                  fontSize: `${printConfig.transFontSizePx}px`,
                  lineHeight: `${printConfig.transLineHeightPx}px`,
                }}
              >
                {frag.text}
              </p>
            );
          })}
        </div>

        {/* Running book page footer — minimal, no frame */}
        <div className="shrink-0 max-w-2xl mx-auto w-full text-center pt-1.5 mt-1 border-t border-[#e5dac0] text-[11px] font-semibold text-[#5b3d1e]/85 tabular-nums">
          {toArabicIndicDigits(idx + 1)} · {idx + 1} / {Math.max(1, sheets.length)}
        </div>
      </div>
    );
  };

  return (
    <div className="h-[100dvh] w-full overflow-hidden flex flex-col bg-[#ebe2c9]">
      {/* Top 3-section menu bar */}
      <nav
        aria-label="Menu Doa dan Tahlil"
        className="shrink-0 z-20 bg-[#f6eedb] border-b border-[#dfd2b5] px-1.5 sm:px-6"
      >
        <div
          role="tablist"
          aria-label="Pilihan Bacaan Doa dan Tahlil"
          className="max-w-2xl mx-auto flex items-stretch justify-between gap-0.5 sm:grid sm:grid-cols-3 sm:gap-1"
        >
          {DOA_TAHLIL_TABS.map((tab, i) => {
            const isActive = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => switchMode(tab.id)}
                className={`flex-auto py-2.5 px-1 sm:px-2 text-[10.5px] sm:text-xs leading-tight text-center transition-colors border-b-2 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'border-[#7a1616] text-[#7a1616] font-extrabold bg-[#fdfaf0]/80'
                    : 'border-transparent text-[#5b3d1e]/80 font-semibold hover:text-[#1a1815] hover:bg-[#fdfaf0]/40'
                }`}
              >
                {i + 1}. {tab.shortLabel}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Sheet viewport measured independently below the top menu bar */}
      <div ref={sheetHostRef} className="flex-1 min-h-0 w-full relative overflow-hidden">
        <PageCurlDeck
          pageKey={`${mode}-${safeIdx}`}
          theme="parchment"
          canNext={safeIdx < sheets.length - 1}
          canPrev={safeIdx > 0}
          onNext={goNext}
          onPrev={goPrev}
          onTap={() => (overlay === null ? onOpenOverlay('popup') : onCloseOverlay())}
          current={renderSheet(safeIdx)}
          next={renderSheet(safeIdx + 1)}
          prev={renderSheet(safeIdx - 1)}
        />
      </div>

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
                  {activeTab.fullTitle}
                </h3>
                <p className="text-xs text-slate-500 tabular-nums">
                  {current.title} · Lembar {safeIdx + 1} / {sheets.length}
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

            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {DOA_TAHLIL_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => switchMode(tab.id)}
                  className={`py-2 px-1 rounded-lg text-[11px] font-bold leading-tight text-center cursor-pointer ${
                    mode === tab.id
                      ? 'bg-emerald-800 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {tab.shortLabel}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIdx >= sheets.length - 1}
                onClick={goNext}
                className="flex-1 inline-flex items-center justify-center gap-1 py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-bold disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Berikutnya</span>
              </button>
              <button
                type="button"
                disabled={safeIdx <= 0}
                onClick={goPrev}
                className="flex-1 inline-flex items-center justify-center gap-1 py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-bold disabled:opacity-35 cursor-pointer"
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
                <span>Daftar</span>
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
                onClick={() => setShowTrans((v) => !v)}
                className={`flex flex-col items-center gap-1 py-2 rounded-xl text-[11px] font-semibold cursor-pointer ${
                  showTrans
                    ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300'
                    : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                <span className="text-xs font-extrabold leading-4">ID</span>
                <span>Arti</span>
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
                  onClick={() => setArabSize((s) => Math.min(40, s + 2))}
                  className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
                >
                  A+
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={onBackToMenu}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Kembali ke Menu Utama</span>
            </button>
          </div>
        </div>
      )}

      {listOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={onCloseOverlay}
        >
          <div
            className="w-full sm:max-w-md max-h-[75vh] bg-white dark:bg-slate-900 rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 dark:border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold">{activeTab.drawerTitle}</h3>
              <button
                type="button"
                onClick={onCloseOverlay}
                className="p-1.5 rounded-lg text-slate-500 cursor-pointer"
                aria-label="Tutup daftar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 p-2">
              {flatItems.map((s) => {
                const targetSheetIdx = sheets.findIndex((frags) =>
                  frags.some((f) => f.itemId === s.id && f.kind === 'heading')
                );
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      if (targetSheetIdx >= 0) setSheetIdx(targetSheetIdx);
                      onCloseAllOverlays();
                    }}
                    className={`w-full flex items-center justify-between gap-3 text-left px-3 py-2.5 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950/40 cursor-pointer ${
                      targetSheetIdx === safeIdx ? 'bg-emerald-50 dark:bg-emerald-950/50' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-md bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                        {s.order}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{s.title}</div>
                        {s.repeatLabel && (
                          <div className="text-[11px] text-slate-500">{s.repeatLabel}</div>
                        )}
                      </div>
                    </div>
                    {targetSheetIdx >= 0 && (
                      <span className="shrink-0 text-[11px] font-semibold text-slate-500 tabular-nums">
                        Hal. {targetSheetIdx + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
