import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Home,
  List,
  X,
} from 'lucide-react';
import { BARZANJI_SECTIONS } from '../data/barzanjiData';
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

export function buildBarzanjiBlocks(showLatin: boolean, showTrans: boolean): PrintBlockInput[] {
  const blocks: PrintBlockInput[] = [];

  for (const sec of BARZANJI_SECTIONS) {
    blocks.push({
      id: `sec-heading-${sec.id}`,
      itemId: sec.id,
      sectionId: sec.id,
      kind: 'heading',
      title: sec.title,
      subtitle: sec.subtitle,
      fixedHeightPx: 30,
      marginTopPx: 14,
      marginBottomPx: 8,
    });

    if (sec.openingArabic) {
      blocks.push({
        id: `${sec.id}-open-arab`,
        itemId: `${sec.id}-open`,
        sectionId: sec.id,
        kind: 'response-arab',
        text: sec.openingArabic,
        marginTopPx: 2,
        marginBottomPx: 4,
      });
      if (showLatin && sec.openingLatin) {
        blocks.push({
          id: `${sec.id}-open-latin`,
          itemId: `${sec.id}-open`,
          sectionId: sec.id,
          kind: 'latin',
          text: sec.openingLatin,
          marginBottomPx: 3,
        });
      }
      if (showTrans && sec.openingTranslation) {
        blocks.push({
          id: `${sec.id}-open-trans`,
          itemId: `${sec.id}-open`,
          sectionId: sec.id,
          kind: 'response-trans',
          text: sec.openingTranslation,
          marginBottomPx: 8,
        });
      }
    }

    sec.paragraphs.forEach((p, idx) => {
      const itemId = `${sec.id}-p${idx}`;
      const hasLatin = showLatin && Boolean(p.latin?.trim());

      blocks.push({
        id: `${itemId}-arab`,
        itemId,
        sectionId: sec.id,
        kind: 'arab',
        text: p.arab,
        marginTopPx: idx === 0 ? 2 : 10,
        marginBottomPx: 6,
      });

      if (hasLatin) {
        blocks.push({
          id: `${itemId}-latin`,
          itemId,
          sectionId: sec.id,
          kind: 'latin',
          text: p.latin,
          marginBottomPx: 4,
        });
      }

      if (showTrans && p.translation?.trim()) {
        blocks.push({
          id: `${itemId}-trans`,
          itemId,
          sectionId: sec.id,
          kind: 'translation',
          text: p.translation,
          indentLeftPx: hasLatin ? 14 : 0,
          marginBottomPx: 8,
        });
      }
    });

    if (sec.hasResponse && sec.responseArabic) {
      blocks.push({
        id: `${sec.id}-resp-arab`,
        itemId: `${sec.id}-resp`,
        sectionId: sec.id,
        kind: 'response-arab',
        text: sec.responseArabic,
        marginTopPx: 8,
        marginBottomPx: 4,
      });
      if (showTrans && sec.responseTranslation) {
        blocks.push({
          id: `${sec.id}-resp-trans`,
          itemId: `${sec.id}-resp`,
          sectionId: sec.id,
          kind: 'response-trans',
          text: sec.responseTranslation,
          marginBottomPx: 10,
        });
      }
    }
  }

  return blocks;
}

export const BarzanjiView: React.FC<{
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
  const [sheetIdx, setSheetIdx] = useState(0);
  const [showLatin, setShowLatin] = useState(true);
  const [showTrans, setShowTrans] = useState(true);
  const [arabSize, setArabSize] = useState(25);

  const popupOpen = overlay === 'popup';
  const listOpen = overlay === 'drawer';

  const containerRef = useRef<HTMLDivElement>(null);
  const viewport = usePrintViewport(containerRef);

  const printConfig = useMemo(
    () => buildPrintPaginationConfig(viewport.w, viewport.h, arabSize),
    [viewport.w, viewport.h, arabSize]
  );

  const sheets = useMemo<PrintFragment[][]>(() => {
    const blocks = buildBarzanjiBlocks(showLatin, showTrans);
    return paginatePrintBlocks(blocks, printConfig);
  }, [showLatin, showTrans, printConfig, viewport.fontsReady]);

  const safeIdx = Math.min(sheetIdx, Math.max(0, sheets.length - 1));

  useEffect(() => {
    if (sheetIdx > 0 && sheetIdx >= sheets.length && sheets.length > 0) {
      setSheetIdx(sheets.length - 1);
    }
  }, [sheetIdx, sheets.length]);

  const getSectionTitleForSheet = useCallback(
    (idx: number) => {
      const frags = sheets[idx] || [];
      const secId = frags.find((f) => f.sectionId)?.sectionId;
      const found = BARZANJI_SECTIONS.find((s) => s.id === secId);
      return found?.title || BARZANJI_SECTIONS[0]?.title || 'Maulid Al-Barzanji';
    },
    [sheets]
  );

  const currentTitle = getSectionTitleForSheet(safeIdx);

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

  const renderSheet = (idx: number) => {
    const fragments = sheets[idx];
    if (!fragments || fragments.length === 0) return null;
    const startsWithHeading = fragments[0]?.kind === 'heading';
    const runningHeader = startsWithHeading
      ? 'Maulid Al-Barzanji'
      : `Maulid Al-Barzanji · ${getSectionTitleForSheet(idx)}`;

    return (
      <div className="w-full h-full flex flex-col px-5 sm:px-10 py-3 sm:py-3.5 overflow-hidden bg-[#fdfaf0] text-[#1a1815]">
        {/* Running book header — clean, no frame */}
        <div className="shrink-0 max-w-2xl mx-auto w-full text-center pb-1.5 mb-1.5 border-b border-[#e5dac0] text-[11px] font-semibold tracking-wide text-[#5b3d1e]/85 truncate">
          {runningHeader}
        </div>

        <div
          className="flex-1 min-h-0 max-w-2xl mx-auto w-full overflow-hidden"
          data-sheet-content="barzanji"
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
                  className="text-center pb-1 border-b border-[#dfd2b5]"
                >
                  <span className="text-xs sm:text-sm font-extrabold text-[#7a1616]">
                    {frag.title}
                  </span>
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
              const isCenteredOpening = frag.blockId.includes('-open-');
              return (
                <p
                  key={frag.key}
                  className={`font-bold italic text-[#23201c] ${
                    isCenteredOpening ? 'text-center text-[#5b3d1e]' : ''
                  }`}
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

            if (frag.kind === 'response-arab') {
              const isOpening = frag.blockId.includes('-open-');
              return (
                <p
                  key={frag.key}
                  dir="rtl"
                  className={`font-arabic text-center text-[#7a1616] ${
                    isOpening || frag.isContinuation ? '' : 'pt-1 border-t border-[#e5dac0]'
                  }`}
                  style={{
                    marginTop: `${frag.marginTopPx}px`,
                    marginBottom: `${frag.marginBottomPx}px`,
                    fontSize: `${printConfig.responseArabFontSizePx}px`,
                    lineHeight: `${printConfig.responseArabLineHeightPx}px`,
                  }}
                >
                  {frag.text}
                </p>
              );
            }

            if (frag.kind === 'response-trans') {
              return (
                <p
                  key={frag.key}
                  className="text-center text-[#5b3d1e]"
                  style={{
                    marginTop: `${frag.marginTopPx}px`,
                    marginBottom: `${frag.marginBottomPx}px`,
                    fontSize: `${printConfig.transFontSizePx}px`,
                    lineHeight: `${printConfig.transLineHeightPx}px`,
                  }}
                >
                  {frag.text}
                </p>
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
    <div ref={containerRef} className="h-[100dvh] w-full overflow-hidden relative bg-[#ebe2c9]">
      <PageCurlDeck
        pageKey={safeIdx}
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
                  Maulid Al-Barzanji
                </h3>
                <p className="text-xs text-slate-500 tabular-nums">
                  {currentTitle} · Lembar {safeIdx + 1} / {Math.max(1, sheets.length)}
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
                <span>Rawi</span>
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
                  onClick={() => setArabSize((s) => Math.min(38, s + 2))}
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
              <h3 className="text-sm font-bold">Pilih Rawi / Bagian</h3>
              <button
                type="button"
                onClick={onCloseOverlay}
                className="p-1.5 rounded-lg text-slate-500 cursor-pointer"
                aria-label="Tutup daftar rawi"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 p-2">
              {BARZANJI_SECTIONS.map((sec) => {
                const targetIdx = sheets.findIndex((sh) =>
                  sh.some((f) => f.sectionId === sec.id && f.kind === 'heading')
                );
                const isActive = currentTitle === sec.title;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => {
                      if (targetIdx >= 0) setSheetIdx(targetIdx);
                      onCloseAllOverlays();
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
                        : 'hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">{sec.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                        {sec.subtitle}
                      </div>
                    </div>
                    {targetIdx >= 0 && (
                      <span className="shrink-0 text-[11px] font-semibold text-slate-500 tabular-nums">
                        Hal. {targetIdx + 1}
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
