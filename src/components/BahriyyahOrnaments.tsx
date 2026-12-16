import React from 'react';
import { toArabicIndicDigits } from '../data/surahMeta';

interface BahriyyahSurahBannerProps {
  arabicName: string;
  revelation?: 'Makkiyah' | 'Madaniyah' | string;
  ayahCount?: number;
  heightPx?: number;
  fontSizePx?: number;
}

/**
 * Ornate red-gold 3-compartment Surah header banner inspired by
 * printed Al-Qur'an Standar Bahriyyah / Indonesia 15 baris ayat pojok.
 */
export const BahriyyahSurahBanner: React.FC<BahriyyahSurahBannerProps> = ({
  arabicName,
  revelation = 'Makkiyah',
  ayahCount,
  heightPx,
  fontSizePx = 18,
}) => {
  const isMadaniyah = revelation.toLowerCase().includes('madani');
  const revLabel = isMadaniyah ? 'مَدَنِيَّةٌ' : 'مَكِّيَّةٌ';
  const countLabel = ayahCount ? `آيَاتُهَا ${toArabicIndicDigits(ayahCount)}` : '';

  return (
    <div
      dir="rtl"
      className="relative w-full flex items-stretch rounded-[3px] border border-[#9b1c1c]/80 bg-[#fbf3df] shrink-0"
      style={{
        height: heightPx ? `${heightPx}px` : undefined,
        minHeight: heightPx ? '28px' : '42px',
        boxShadow: 'inset 0 0 0 1.5px #d4a24c',
      }}
    >
      {/* Decorative red-gold corner end-cap (right) */}
      <div className="w-2.5 sm:w-3 shrink-0 bg-[#8b1e1e] flex items-center justify-center border-l border-[#d4a24c]">
        <svg viewBox="0 0 12 36" className="w-full h-full opacity-90" preserveAspectRatio="none">
          <path d="M6 2 L10 10 L6 18 L10 26 L6 34 L2 26 L6 18 L2 10 Z" fill="#e5b95c" />
          <circle cx="6" cy="18" r="2.2" fill="#8b1e1e" />
        </svg>
      </div>

      {/* Right compartment: Makkiyah / Madaniyah */}
      <div
        className="px-2 sm:px-3 flex items-center justify-center shrink-0 bg-[#f6e8c8]/85 border-l border-[#c6922c]/70 text-[#7a1616] font-mushaf leading-[1.4] pb-0.5"
        style={{ fontSize: `${Math.max(10, fontSizePx * 0.56)}px`, minWidth: '54px' }}
      >
        {revLabel}
      </div>

      {/* Ornamental floral divider (right) */}
      <div className="w-5 sm:w-6 shrink-0 flex items-center justify-center bg-gradient-to-l from-[#9b1c1c] via-[#b83227] to-[#8b1e1e] border-l border-[#d4a24c]">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4">
          <circle cx="12" cy="12" r="9" fill="#d4a24c" opacity="0.28" />
          <path
            d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"
            fill="#f7d88b"
          />
          <circle cx="12" cy="12" r="3" fill="#8b1e1e" />
        </svg>
      </div>

      {/* Center compartment: Calligraphy Surah Name */}
      <div className="flex-1 min-w-0 flex items-center justify-center px-2 bg-[#fffaf0]">
        <span
          className="font-mushaf font-bold text-[#2b1810] leading-[1.6] whitespace-nowrap pb-0.5"
          style={{ fontSize: `${Math.max(12, fontSizePx * 0.84)}px` }}
        >
          سُوْرَةُ {arabicName}
        </span>
      </div>

      {/* Ornamental floral divider (left) */}
      <div className="w-5 sm:w-6 shrink-0 flex items-center justify-center bg-gradient-to-r from-[#9b1c1c] via-[#b83227] to-[#8b1e1e] border-r border-[#d4a24c]">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4">
          <circle cx="12" cy="12" r="9" fill="#d4a24c" opacity="0.28" />
          <path
            d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"
            fill="#f7d88b"
          />
          <circle cx="12" cy="12" r="3" fill="#8b1e1e" />
        </svg>
      </div>

      {/* Left compartment: Ayah count */}
      <div
        className="px-2 sm:px-3 flex items-center justify-center shrink-0 bg-[#f6e8c8]/85 border-r border-[#c6922c]/70 text-[#7a1616] font-mushaf leading-none whitespace-nowrap"
        style={{ fontSize: `${Math.max(10.5, fontSizePx * 0.62)}px`, minWidth: '58px' }}
      >
        {countLabel || '—'}
      </div>

      {/* Decorative red-gold corner end-cap (left) */}
      <div className="w-2.5 sm:w-3 shrink-0 bg-[#8b1e1e] flex items-center justify-center border-r border-[#d4a24c]">
        <svg viewBox="0 0 12 36" className="w-full h-full opacity-90" preserveAspectRatio="none">
          <path d="M6 2 L10 10 L6 18 L10 26 L6 34 L2 26 L6 18 L2 10 Z" fill="#e5b95c" />
          <circle cx="6" cy="18" r="2.2" fill="#8b1e1e" />
        </svg>
      </div>
    </div>
  );
};

/**
 * Red-gold floral rosette badge for Mushaf ayah end numerals.
 * Uses SVG text centered directly at (16, 16) so numerals are pixel-centered
 * inside the rosette regardless of Arabic font ascent/descent metrics.
 */
export const BahriyyahAyahMarker: React.FC<{
  number: number | string;
  sizeEm?: number;
}> = ({ number, sizeEm = 1.05 }) => {
  const display = typeof number === 'number' ? toArabicIndicDigits(number) : number;
  const fontSize = display.length >= 3 ? 10 : display.length === 2 ? 12 : 13.5;

  return (
    <span
      className="relative inline-flex items-center justify-center align-middle mx-[0.08em] select-none shrink-0 leading-none"
      style={{
        width: `${sizeEm * 1.12}em`,
        height: `${sizeEm * 1.12}em`,
      }}
      dir="ltr"
    >
      <svg
        viewBox="0 0 32 32"
        className="block w-full h-full"
        aria-hidden="true"
      >
        {/* Symmetric 12-point floral rosette centered strictly at (16, 16) */}
        <path
          d="M16 1.5 L18.9 5.2 L23.25 3.44 L23.9 8.1 L28.56 8.75 L26.8 13.1 L30.5 16 L26.8 18.9 L28.56 23.25 L23.9 23.9 L23.25 28.56 L18.9 26.8 L16 30.5 L13.1 26.8 L8.75 28.56 L8.1 23.9 L3.44 23.25 L5.2 18.9 L1.5 16 L5.2 13.1 L3.44 8.75 L8.1 8.1 L8.75 3.44 L13.1 5.2 Z"
          fill="#fbf2dc"
          stroke="#9b1c1c"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <circle
          cx="16"
          cy="16"
          r="10.2"
          fill="#fdf8ea"
          stroke="#c6922c"
          strokeWidth="1.2"
        />
        <text
          x="16"
          y="16.5"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#1f1612"
          fontSize={fontSize}
          fontWeight="700"
          fontFamily='"Plus Jakarta Sans", "Scheherazade New", system-ui, sans-serif'
        >
          {display}
        </text>
      </svg>
    </span>
  );
};

/**
 * Subtle calligraphic Ain (ع) ruku' marker in the left margin.
 */
export const BahriyyahRukuMark: React.FC = () => (
  <span
    className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-[#9b1c1c]/45 bg-[#fbf2dc]/90 text-[#8b1e1e] font-mushaf text-[10px] leading-none select-none shrink-0"
    title="Ruku'"
    aria-hidden="true"
  >
    ع
  </span>
);
