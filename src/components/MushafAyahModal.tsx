import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Loader2,
  Pause,
  Play,
  RefreshCw,
  ScrollText,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { AyahDetailData, fetchAyahDetail } from '../services/quranAyahDetail';
import { resolveVerseAudio } from '../services/murotalAudio';
import {
  formatVerseLabel,
  getQariById,
  QARI_OPTIONS,
} from '../utils/mushafHelpers';

interface MushafAyahModalProps {
  verseKey: string;
  qariId: string;
  onChangeQari: (qariId: string) => void;
  onClose: () => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const mins = Math.floor(sec / 60);
  const rem = Math.floor(sec % 60);
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export const MushafAyahModal: React.FC<MushafAyahModalProps> = ({
  verseKey,
  qariId,
  onChangeQari,
  onClose,
}) => {
  const [detail, setDetail] = useState<AyahDetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  // Single-ayah audio state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playTokenRef = useRef<number>(0);
  const [audioStatus, setAudioStatus] = useState<'idle' | 'loading' | 'playing' | 'paused'>('idle');
  const [audioError, setAudioError] = useState('');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const stopAudio = useCallback(() => {
    playTokenRef.current += 1;
    const audio = audioRef.current;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.ontimeupdate = null;
      audio.onloadedmetadata = null;
      audio.onplaying = null;
      audio.pause();
      audio.currentTime = 0;
      audio.src = '';
      audioRef.current = null;
    }
    setAudioStatus('idle');
    setCurrentTime(0);
    setDuration(0);
  }, []);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio]);

  // Stop audio whenever verseKey or qari changes
  useEffect(() => {
    stopAudio();
    setAudioError('');
  }, [verseKey, qariId, stopAudio]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetchAyahDetail(verseKey)
      .then((res) => {
        if (!active) return;
        setDetail(res);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Gagal memuat detail ayat.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [verseKey, reloadTick]);

  const handleTogglePlay = useCallback(async () => {
    setAudioError('');
    const existing = audioRef.current;

    if (existing && audioStatus === 'playing') {
      existing.pause();
      setAudioStatus('paused');
      return;
    }

    if (existing && audioStatus === 'paused') {
      setAudioStatus('loading');
      existing
        .play()
        .then(() => setAudioStatus('playing'))
        .catch(() => {
          setAudioStatus('idle');
          setAudioError('Browser memblokir pemutaran audio. Ketuk tombol Putar lagi.');
        });
      return;
    }

    stopAudio();
    const token = ++playTokenRef.current;
    setAudioStatus('loading');

    const resolved = await resolveVerseAudio(verseKey, qariId);
    if (playTokenRef.current !== token) return;

    const candidates: Array<{ url: string; startSec?: number; endSec?: number }> = [];
    if (resolved) candidates.push(resolved);
    const qari = getQariById(qariId);
    if (qari.equranKey) {
      const eqUrl = detail?.audioByQari?.[qari.equranKey];
      if (eqUrl && !candidates.some((c) => c.url === eqUrl)) {
        candidates.push({ url: eqUrl });
      }
    }

    if (candidates.length === 0) {
      setAudioStatus('idle');
      setAudioError('Sumber audio untuk ayat ini tidak tersedia.');
      return;
    }

    const playCandidate = (idx: number) => {
      if (playTokenRef.current !== token) return;
      const item = candidates[idx];
      const prev = audioRef.current;
      if (prev) {
        prev.onended = null;
        prev.onerror = null;
        prev.ontimeupdate = null;
        prev.onloadedmetadata = null;
        prev.onplaying = null;
        prev.pause();
        prev.src = '';
      }

      const audio = new Audio(item.url);
      audio.preload = 'auto';
      audioRef.current = audio;
      setAudioStatus('loading');

      const hasWindow = typeof item.startSec === 'number' && typeof item.endSec === 'number';
      const segStart = item.startSec ?? 0;
      const segEnd = item.endSec ?? 0;

      if (hasWindow) {
        setDuration(Math.max(0, segEnd - segStart));
        setCurrentTime(0);
      }

      const startPlay = () => {
        if (playTokenRef.current !== token || audioRef.current !== audio) return;
        if (hasWindow) {
          try {
            audio.currentTime = segStart;
          } catch {
            // Ignore seek failure
          }
        }
        audio.play().catch(() => {
          if (playTokenRef.current !== token || audioRef.current !== audio) return;
          if (idx + 1 < candidates.length) {
            playCandidate(idx + 1);
          } else {
            stopAudio();
            setAudioError('Audio tidak dapat diputar otomatis. Silakan coba lagi.');
          }
        });
      };

      audio.onloadedmetadata = () => {
        if (playTokenRef.current !== token || audioRef.current !== audio) return;
        if (hasWindow) {
          setDuration(Math.max(0, segEnd - segStart));
          startPlay();
        } else {
          setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
        }
      };
      audio.ontimeupdate = () => {
        if (playTokenRef.current !== token || audioRef.current !== audio) return;
        if (hasWindow) {
          const rel = Math.max(0, audio.currentTime - segStart);
          setCurrentTime(Math.min(rel, Math.max(0, segEnd - segStart)));
          if (audio.currentTime >= segEnd - 0.04) {
            stopAudio();
          }
        } else {
          setCurrentTime(audio.currentTime);
        }
      };
      audio.onplaying = () => {
        if (playTokenRef.current !== token || audioRef.current !== audio) return;
        setAudioStatus('playing');
      };
      audio.onended = () => {
        if (playTokenRef.current !== token || audioRef.current !== audio) return;
        setAudioStatus('idle');
        setCurrentTime(0);
      };
      audio.onerror = () => {
        if (playTokenRef.current !== token || audioRef.current !== audio) return;
        if (idx + 1 < candidates.length) {
          playCandidate(idx + 1);
        } else {
          stopAudio();
          setAudioError('Gagal memutar murotal ayat. Periksa koneksi internet Anda.');
        }
      };

      if (hasWindow && audio.readyState < 1) {
        audio.load();
      } else {
        startPlay();
      }
    };

    playCandidate(0);
  }, [audioStatus, verseKey, qariId, detail, stopAudio]);

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={() => {
        stopAudio();
        onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Detail ${formatVerseLabel(verseKey)}`}
    >
      <div
        className="w-full sm:max-w-xl max-h-[88dvh] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-t-2xl sm:rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-emerald-950 text-white">
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold truncate">
              {formatVerseLabel(verseKey)}
            </h3>
            <p className="text-[11px] text-emerald-200/90">
              Audio Murotal (Khusus Ayat Ini), Terjemah & Tafsir
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              stopAudio();
              onClose();
            }}
            className="p-1.5 rounded-lg text-emerald-100 hover:bg-emerald-900 cursor-pointer shrink-0"
            aria-label="Tutup detail ayat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Single-Ayah Audio Player Card */}
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Volume2 className="w-4 h-4 text-emerald-800 dark:text-emerald-400 shrink-0" />
                <span className="text-xs font-bold text-emerald-950 dark:text-emerald-200 truncate">
                  Audio Murotal Ayat {verseKey}
                </span>
              </div>
              <span className="text-[11px] font-semibold tabular-nums text-emerald-800 dark:text-emerald-300 shrink-0">
                {formatSeconds(currentTime)} / {formatSeconds(duration)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer shrink-0"
                aria-label={audioStatus === 'playing' ? 'Jeda audio ayat' : 'Putar audio ayat ini'}
              >
                {audioStatus === 'loading' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : audioStatus === 'playing' ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
                <span>
                  {audioStatus === 'loading'
                    ? 'Memuat...'
                    : audioStatus === 'playing'
                      ? 'Jeda'
                      : audioStatus === 'paused'
                        ? 'Lanjutkan'
                        : 'Putar Ayat Ini'}
                </span>
              </button>

              {audioStatus !== 'idle' && (
                <button
                  type="button"
                  onClick={stopAudio}
                  className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-xs font-semibold hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer shrink-0"
                  aria-label="Hentikan audio ayat"
                >
                  <Square className="w-3 h-3 fill-current" />
                  <span>Stop</span>
                </button>
              )}

              <select
                value={qariId}
                onChange={(e) => onChangeQari(e.target.value)}
                aria-label="Pilih Qari untuk audio ayat"
                className="flex-1 min-w-0 text-xs font-medium py-2 px-2.5 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                {QARI_OPTIONS.map((q) => (
                  <option key={q.id} value={q.id}>
                    {q.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-full h-1.5 rounded-full bg-emerald-200/80 dark:bg-emerald-900/60 overflow-hidden">
              <div
                className="h-full bg-emerald-700 dark:bg-emerald-400 transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {audioError && (
              <p className="text-[11px] font-medium text-red-700 dark:text-red-400">{audioError}</p>
            )}
          </div>

          {loading ? (
            <div className="py-10 flex flex-col items-center justify-center gap-2 text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin text-emerald-700" />
              <p className="text-xs font-medium">Memuat teks, terjemah & tafsir ayat...</p>
            </div>
          ) : error || !detail ? (
            <div className="py-8 text-center space-y-3">
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                {error || 'Data ayat tidak tersedia.'}
              </p>
              <button
                type="button"
                onClick={() => setReloadTick((t) => t + 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Muat Ulang</span>
              </button>
            </div>
          ) : (
            <>
              {/* Arabic Verse Card */}
              <div className="rounded-xl border border-amber-200/80 dark:border-amber-900/40 bg-[#fdfaf0] dark:bg-slate-800/70 p-4 space-y-2">
                <p
                  dir="rtl"
                  className="font-mushaf text-2xl sm:text-[26px] leading-[2.1] text-right text-[#1c1917] dark:text-amber-50"
                >
                  {detail.arab}
                </p>
                {detail.latin && (
                  <p className="text-xs italic text-amber-900/80 dark:text-amber-200/80 leading-relaxed pt-1 border-t border-amber-200/60 dark:border-slate-700">
                    {detail.latin}
                  </p>
                )}
              </div>

              {/* Terjemah Section */}
              <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-emerald-900 dark:text-emerald-300">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <h4 className="text-xs font-extrabold uppercase tracking-wide">
                    Terjemah (Kemenag RI)
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                  {detail.translation}
                </p>
              </section>

              {/* Tafsir Section */}
              <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-amber-900 dark:text-amber-300">
                    <ScrollText className="w-4 h-4 shrink-0" />
                    <h4 className="text-xs font-extrabold uppercase tracking-wide">Tafsir Ayat</h4>
                  </div>
                  <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    {detail.tafsirSource}
                  </span>
                </div>
                <div className="text-xs sm:text-[13px] leading-relaxed text-slate-700 dark:text-slate-200 whitespace-pre-line">
                  {detail.tafsir}
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
