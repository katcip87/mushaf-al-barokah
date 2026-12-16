export type PrintBlockKind =
  | 'surah-banner'
  | 'bismillah'
  | 'heading'
  | 'arab'
  | 'latin'
  | 'translation'
  | 'response-arab'
  | 'response-trans'
  | 'counter';

export interface PrintBlockInput {
  id: string;
  itemId: string;
  sectionId?: string;
  ayahNumber?: number;
  kind: PrintBlockKind;
  text?: string;
  prefix?: string;
  suffixMarkerNumber?: number;
  title?: string;
  subtitle?: string;
  arabicTitle?: string;
  revelation?: string;
  ayahCount?: number;
  audioUrl?: string;
  repeatTarget?: number;
  fixedHeightPx?: number;
  marginTopPx?: number;
  marginBottomPx?: number;
  indentLeftPx?: number;
}

export interface PrintFragment {
  key: string;
  blockId: string;
  itemId: string;
  sectionId?: string;
  ayahNumber?: number;
  kind: PrintBlockKind;
  text?: string;
  prefix?: string;
  suffixMarkerNumber?: number;
  title?: string;
  subtitle?: string;
  arabicTitle?: string;
  revelation?: string;
  ayahCount?: number;
  audioUrl?: string;
  repeatTarget?: number;
  isContinuation: boolean;
  isContinuedOnNext: boolean;
  marginTopPx: number;
  marginBottomPx: number;
  indentLeftPx: number;
  estimatedLines: number;
}

export interface PrintPaginationConfig {
  contentWidthPx: number;
  contentHeightPx: number;
  arabFontSizePx: number;
  arabLineHeightPx: number;
  latinFontSizePx: number;
  latinLineHeightPx: number;
  transFontSizePx: number;
  transLineHeightPx: number;
  responseArabFontSizePx?: number;
  responseArabLineHeightPx?: number;
}

export interface TextMeasureStyle {
  fontSizePx: number;
  fontFamily: 'arabic' | 'sans';
  bold?: boolean;
  italic?: boolean;
}

export type MeasureTextFn = (text: string, style: TextMeasureStyle) => number;

const ARABIC_FONT_FAMILY = '"Scheherazade New", "Amiri", "Traditional Arabic", serif';
const SANS_FONT_FAMILY = '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif';

let cachedCanvasCtx: CanvasRenderingContext2D | null = null;

function getBrowserMeasureCtx(): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!cachedCanvasCtx) {
    const canvas = document.createElement('canvas');
    cachedCanvasCtx = canvas.getContext('2d');
  }
  return cachedCanvasCtx;
}

/**
 * Pengukur lebar teks berbasis Canvas 2D menggunakan font aktual browser
 * (mengukur string satu baris utuh agar ligatur & harakat Arab akurat).
 */
export function createBrowserTextMeasurer(): MeasureTextFn {
  return (text: string, style: TextMeasureStyle) => {
    const ctx = getBrowserMeasureCtx();
    if (!ctx) {
      // Fallback deterministik untuk lingkungan non-DOM (mis. SSR / Node)
      const avgFactor = style.fontFamily === 'arabic' ? 0.42 : style.bold ? 0.54 : 0.5;
      return text.length * style.fontSizePx * avgFactor;
    }
    const weight = style.bold ? '700' : '400';
    const slant = style.italic ? 'italic' : 'normal';
    const family = style.fontFamily === 'arabic' ? ARABIC_FONT_FAMILY : SANS_FONT_FAMILY;
    ctx.font = `${slant} ${weight} ${style.fontSizePx}px ${family}`;
    return ctx.measureText(text).width;
  };
}

function getStyleForKind(kind: PrintBlockKind, cfg: PrintPaginationConfig): {
  style: TextMeasureStyle;
  lineHeightPx: number;
  safetyFactor: number;
} {
  switch (kind) {
    case 'arab':
      return {
        style: { fontSizePx: cfg.arabFontSizePx, fontFamily: 'arabic' },
        lineHeightPx: cfg.arabLineHeightPx,
        safetyFactor: 0.93,
      };
    case 'response-arab':
      return {
        style: {
          fontSizePx: cfg.responseArabFontSizePx ?? Math.max(19, cfg.arabFontSizePx - 3),
          fontFamily: 'arabic',
        },
        lineHeightPx:
          cfg.responseArabLineHeightPx ?? Math.round(Math.max(19, cfg.arabFontSizePx - 3) * 1.9),
        safetyFactor: 0.93,
      };
    case 'latin':
      return {
        style: {
          fontSizePx: cfg.latinFontSizePx,
          fontFamily: 'sans',
          bold: true,
          italic: true,
        },
        lineHeightPx: cfg.latinLineHeightPx,
        safetyFactor: 0.96,
      };
    case 'response-trans':
    case 'translation':
    default:
      return {
        style: { fontSizePx: cfg.transFontSizePx, fontFamily: 'sans' },
        lineHeightPx: cfg.transLineHeightPx,
        safetyFactor: 0.96,
      };
  }
}

export interface WrappedLine {
  text: string;
  hasPrefix: boolean;
  hasSuffixMarker: boolean;
}

/**
 * Memecah paragraf teks menjadi baris-baris visual yang pasti muat dalam `maxWidthPx`
 * dengan pemisahan bersih di batas kata (tidak pernah memotong huruf di tengah kata).
 */
export function wrapTextToVisualLines(
  text: string,
  maxWidthPx: number,
  style: TextMeasureStyle,
  measure: MeasureTextFn,
  options?: {
    prefix?: string;
    suffixReservePx?: number;
    safetyFactor?: number;
  }
): WrappedLine[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];

  const effectiveWidth = Math.max(80, maxWidthPx * (options?.safetyFactor ?? 0.95));
  const prefix = options?.prefix || '';
  const suffixReservePx = options?.suffixReservePx ?? 0;

  const words = cleaned.split(' ');
  const lines: WrappedLine[] = [];

  let lineWords: string[] = [];
  let isFirstLine = true;

  const buildCandidate = (tokens: string[], includePrefix: boolean) =>
    includePrefix && prefix ? `${prefix}${tokens.join(' ')}` : tokens.join(' ');

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const isLastWord = i === words.length - 1;
    const extraReserve = isLastWord ? suffixReservePx : 0;

    if (lineWords.length === 0) {
      lineWords.push(word);
      continue;
    }

    const candidate = buildCandidate([...lineWords, word], isFirstLine);
    const width = measure(candidate, style) + extraReserve;

    if (width <= effectiveWidth) {
      lineWords.push(word);
    } else {
      lines.push({
        text: lineWords.join(' '),
        hasPrefix: isFirstLine && Boolean(prefix),
        hasSuffixMarker: false,
      });
      isFirstLine = false;
      lineWords = [word];
    }
  }

  if (lineWords.length > 0) {
    // Pastikan marker akhir ayat masih muat bersama baris terakhir
    const finalCandidate = buildCandidate(lineWords, isFirstLine);
    if (
      suffixReservePx > 0 &&
      lineWords.length > 1 &&
      measure(finalCandidate, style) + suffixReservePx > effectiveWidth
    ) {
      const lastWord = lineWords.pop()!;
      lines.push({
        text: lineWords.join(' '),
        hasPrefix: isFirstLine && Boolean(prefix),
        hasSuffixMarker: false,
      });
      lines.push({
        text: lastWord,
        hasPrefix: false,
        hasSuffixMarker: true,
      });
    } else {
      lines.push({
        text: lineWords.join(' '),
        hasPrefix: isFirstLine && Boolean(prefix),
        hasSuffixMarker: suffixReservePx > 0,
      });
    }
  }

  return lines;
}

const SPLITTABLE_KINDS = new Set<PrintBlockKind>([
  'arab',
  'latin',
  'translation',
  'response-arab',
  'response-trans',
]);

const NON_ORPHAN_KINDS = new Set<PrintBlockKind>(['surah-banner', 'bismillah', 'heading']);

/**
 * Paginasi buku cetak tetap (continuous flow):
 * Mengisi setiap lembaran secara padat dari atas sampai bawah.
 * Apabila suatu ayat/bacaan panjang melebihi sisa ruang halaman, teks dipotong bersih
 * di batas baris/kata dan dilanjutkan di awal halaman berikutnya sehingga tidak ada
 * ruang kosong besar di bagian bawah lembaran.
 */
export function paginatePrintBlocks(
  blocks: PrintBlockInput[],
  config: PrintPaginationConfig,
  measure: MeasureTextFn = createBrowserTextMeasurer()
): PrintFragment[][] {
  if (!blocks.length) return [];

  const usableH = Math.max(220, config.contentHeightPx);
  const pages: PrintFragment[][] = [];
  let currentPage: PrintFragment[] = [];
  let usedH = 0;

  const commitPage = () => {
    if (currentPage.length > 0) {
      pages.push(currentPage);
      currentPage = [];
      usedH = 0;
    }
  };

  for (let bi = 0; bi < blocks.length; bi++) {
    const block = blocks[bi];
    const indentLeftPx = block.indentLeftPx ?? 0;
    const rawTop = block.marginTopPx ?? 0;
    const rawBottom = block.marginBottomPx ?? 0;

    if (!SPLITTABLE_KINDS.has(block.kind)) {
      const blockH = block.fixedHeightPx ?? 42;
      const topGap = currentPage.length === 0 ? 0 : rawTop;
      // Cegah judul/banner berdiri sendirian di baris paling bawah halaman tanpa teks pengikutnya
      const minFollowH = NON_ORPHAN_KINDS.has(block.kind) ? config.arabLineHeightPx : 0;
      const requiredH = topGap + blockH + rawBottom + minFollowH;

      if (currentPage.length > 0 && usedH + requiredH > usableH) {
        commitPage();
      }

      const appliedTop = currentPage.length === 0 ? 0 : rawTop;
      currentPage.push({
        key: `${block.id}-0`,
        blockId: block.id,
        itemId: block.itemId,
        sectionId: block.sectionId,
        ayahNumber: block.ayahNumber,
        kind: block.kind,
        title: block.title,
        subtitle: block.subtitle,
        arabicTitle: block.arabicTitle,
        revelation: block.revelation,
        ayahCount: block.ayahCount,
        audioUrl: block.audioUrl,
        repeatTarget: block.repeatTarget,
        isContinuation: false,
        isContinuedOnNext: false,
        marginTopPx: appliedTop,
        marginBottomPx: rawBottom,
        indentLeftPx,
        estimatedLines: 1,
      });
      usedH += appliedTop + blockH + rawBottom;
      continue;
    }

    const { style, lineHeightPx, safetyFactor } = getStyleForKind(block.kind, config);
    const availW = Math.max(120, config.contentWidthPx - indentLeftPx);
    const suffixReservePx =
      block.suffixMarkerNumber !== undefined ? config.arabFontSizePx * 1.35 : 0;

    const lines = wrapTextToVisualLines(block.text || '', availW, style, measure, {
      prefix: block.prefix,
      suffixReservePx,
      safetyFactor,
    });

    if (lines.length === 0) continue;

    let lineCursor = 0;
    let partIndex = 0;

    while (lineCursor < lines.length) {
      const isFirstPart = partIndex === 0;
      const appliedTop = currentPage.length === 0 ? 0 : isFirstPart ? rawTop : 0;
      const remainingH = usableH - usedH - appliedTop;
      const maxLinesThatFit = Math.floor(remainingH / lineHeightPx);

      if (maxLinesThatFit <= 0) {
        if (currentPage.length > 0) {
          commitPage();
          continue;
        }
        // Halaman kosong namun 1 baris lebih tinggi dari usableH: paksa muat minimal 1 baris
      }

      const remainingLines = lines.length - lineCursor;
      const takeLines = Math.max(
        1,
        maxLinesThatFit > 0 ? Math.min(remainingLines, maxLinesThatFit) : 1
      );
      const isLastPart = lineCursor + takeLines >= lines.length;

      // Jika hanya tersisa margin bawah yang sedikit melebihi sisa ruang pada fragmen terakhir,
      // margin bawah tidak perlu mendorong baris terakhir ke halaman baru.
      const appliedBottom = isLastPart ? rawBottom : 0;
      const slice = lines.slice(lineCursor, lineCursor + takeLines);
      const fragmentText = slice.map((l) => l.text).join(' ');

      currentPage.push({
        key: `${block.id}-p${partIndex}`,
        blockId: block.id,
        itemId: block.itemId,
        sectionId: block.sectionId,
        ayahNumber: block.ayahNumber,
        kind: block.kind,
        text: fragmentText,
        prefix: isFirstPart ? block.prefix : undefined,
        suffixMarkerNumber: isLastPart ? block.suffixMarkerNumber : undefined,
        audioUrl: isFirstPart ? block.audioUrl : undefined,
        isContinuation: !isFirstPart,
        isContinuedOnNext: !isLastPart,
        marginTopPx: appliedTop,
        marginBottomPx: appliedBottom,
        indentLeftPx,
        estimatedLines: takeLines,
      });

      usedH += appliedTop + takeLines * lineHeightPx + appliedBottom;
      lineCursor += takeLines;
      partIndex += 1;

      if (!isLastPart) {
        commitPage();
      }
    }
  }

  commitPage();
  return pages;
}

/**
 * Menghitung konfigurasi metrik kolom cetak tetap untuk lebar/tinggi viewport saat ini.
 * Lebar kolom baca dibatasi maksimum 672px (proporsi halaman kitab cetak yang nyaman di desktop)
 * sementara di HP memanfaatkan penuh lebar layar dengan margin bersih tanpa bingkai.
 */
export function buildPrintPaginationConfig(
  viewportW: number,
  viewportH: number,
  arabFontSizePx: number
): PrintPaginationConfig {
  const isWide = viewportW >= 640;
  const horizontalPad = isWide ? 40 : 20;
  const contentWidthPx = Math.max(240, Math.min(viewportW - horizontalPad * 2, 672));
  // Header running title (~26px) + Footer page number (~26px) + Vertical padding (~24px) + safety (8px)
  const reservedChromeH = isWide ? 88 : 82;
  const contentHeightPx = Math.max(260, viewportH - reservedChromeH);

  const latinFontSizePx = isWide ? 14 : 13;
  const transFontSizePx = isWide ? 13.5 : 12.5;
  const responseArabFontSizePx = Math.max(19, arabFontSizePx - 3);

  return {
    contentWidthPx,
    contentHeightPx,
    arabFontSizePx,
    arabLineHeightPx: Math.round(arabFontSizePx * 1.95),
    latinFontSizePx,
    latinLineHeightPx: Math.round(latinFontSizePx * 1.5),
    transFontSizePx,
    transLineHeightPx: Math.round(transFontSizePx * 1.54),
    responseArabFontSizePx,
    responseArabLineHeightPx: Math.round(responseArabFontSizePx * 1.9),
  };
}
