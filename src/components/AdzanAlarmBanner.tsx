import React, { useEffect } from 'react';
import {
  BellRing,
  Clock,
  MapPin,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ALARM_SOUND_MAP } from '../utils/adzanAlarm';
import { UseAdzanAlarmResult } from '../hooks/useAdzanAlarm';

interface AdzanAlarmBannerProps {
  alarm: UseAdzanAlarmResult;
}

function formatTimeFromMs(ms: number): string {
  const d = new Date(ms);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export const AdzanAlarmBanner: React.FC<AdzanAlarmBannerProps> = ({ alarm }) => {
  const {
    activeAlarm,
    snoozedAlarm,
    isPlayingAudio,
    autoplayBlocked,
    fallbackNotice,
    settings,
    stopAudio,
    retryPlayActiveAlarm,
    snoozeActiveAlarm,
    dismissActiveAlarm,
    cancelSnooze,
  } = alarm;

  useEffect(() => {
    if (!activeAlarm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissActiveAlarm();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeAlarm, dismissActiveAlarm]);

  if (!activeAlarm && !snoozedAlarm) return null;

  // Compact snooze reminder pill when no active alarm modal is shown
  if (!activeAlarm && snoozedAlarm) {
    return (
      <div className="fixed bottom-4 inset-x-4 z-[65] flex justify-center pointer-events-none">
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-auto inline-flex items-center gap-2.5 pl-3.5 pr-2 py-2 rounded-2xl bg-[#0f3f22]/95 text-white border border-amber-300/40 shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-md text-xs"
        >
          <Clock className="w-4 h-4 text-amber-300 shrink-0" />
          <span>
            Alarm <strong>{snoozedAlarm.alarm.prayerLabel}</strong> ditunda hingga{' '}
            <strong className="tabular-nums text-amber-200">
              {formatTimeFromMs(snoozedAlarm.fireAtMs)}
            </strong>
          </span>
          <button
            type="button"
            onClick={cancelSnooze}
            className="px-2 py-1 rounded-lg bg-white/12 hover:bg-white/22 text-[11px] font-semibold transition-colors cursor-pointer"
            aria-label="Batalkan tunda alarm"
          >
            Batalkan
          </button>
        </div>
      </div>
    );
  }

  if (!activeAlarm) return null;

  const soundMeta = ALARM_SOUND_MAP[activeAlarm.sound];
  const isImsak = activeAlarm.prayerKey === 'imsak';

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-view-in"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="adzan-alarm-title"
      aria-describedby="adzan-alarm-desc"
    >
      <div className="relative w-full max-w-md rounded-3xl overflow-hidden bg-gradient-to-b from-[#0d3b20] via-[#114b28] to-[#0a2b17] text-white border border-amber-300/35 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        {/* Top subtle accent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 via-amber-200 to-emerald-400" />

        <div className="p-5 sm:p-6 space-y-5">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-300/15 border border-amber-300/35 text-amber-200 text-[11px] font-bold tracking-wide uppercase">
              <BellRing className={`w-3.5 h-3.5 ${isPlayingAudio ? 'animate-bounce' : ''}`} />
              <span>
                {activeAlarm.isTest
                  ? 'Pratinjau Alarm'
                  : activeAlarm.isSnooze
                    ? 'Pengingat Ulang'
                    : isImsak
                      ? 'Pengingat Imsak'
                      : 'Waktu Sholat Tiba'}
              </span>
            </div>

            <button
              type="button"
              onClick={dismissActiveAlarm}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/85 hover:text-white transition-colors cursor-pointer"
              aria-label="Tutup notifikasi alarm"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Main Prayer Info */}
          <div className="text-center space-y-1.5 py-1">
            <p
              dir="rtl"
              className="font-arabic text-center text-2xl sm:text-3xl text-amber-200 leading-relaxed"
            >
              {activeAlarm.arabicLabel}
            </p>
            <h2
              id="adzan-alarm-title"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
            >
              {isImsak ? 'Waktu Imsak' : `Waktu Sholat ${activeAlarm.prayerLabel}`}
            </h2>
            <p
              id="adzan-alarm-desc"
              className="text-3xl sm:text-4xl font-extrabold text-amber-300 tabular-nums tracking-tight pt-0.5"
            >
              {activeAlarm.scheduledTime}{' '}
              <span className="text-base font-bold text-amber-200/90">
                {activeAlarm.tzLabel}
              </span>
            </p>
            <div className="inline-flex items-center justify-center gap-1.5 text-xs text-emerald-100/85 pt-1">
              <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>{activeAlarm.cityName}</span>
            </div>
          </div>

          {/* Audio Status / Autoplay Blocked Recovery */}
          {autoplayBlocked ? (
            <div className="rounded-2xl bg-amber-400/15 border border-amber-300/45 p-3.5 space-y-2.5 text-center">
              <p className="text-xs text-amber-100 leading-relaxed">
                Browser menahan pemutaran suara otomatis. Ketuk tombol di bawah untuk memutar{' '}
                <strong>{soundMeta.label}</strong> sekarang.
              </p>
              <button
                type="button"
                onClick={() => void retryPlayActiveAlarm()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs sm:text-sm font-extrabold shadow-md active:scale-[0.98] transition-all cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>Putar Suara Sekarang</span>
              </button>
            </div>
          ) : (
            <div className="rounded-2xl bg-black/25 border border-white/12 px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                {isPlayingAudio ? (
                  <Volume2 className="w-4 h-4 text-amber-300 shrink-0 animate-pulse" />
                ) : (
                  <VolumeX className="w-4 h-4 text-emerald-200/70 shrink-0" />
                )}
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">
                    {isPlayingAudio
                      ? `Sedang memutar: ${soundMeta.label}`
                      : activeAlarm.sound === 'silent'
                        ? 'Mode notifikasi visual (tanpa suara)'
                        : 'Suara alarm telah dimatikan'}
                  </p>
                  {fallbackNotice && (
                    <p className="text-[11px] text-amber-200/90 mt-0.5 leading-snug">
                      {fallbackNotice}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Primary & Secondary Action Buttons */}
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={stopAudio}
              disabled={!isPlayingAudio}
              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-sm font-extrabold transition-all ${
                isPlayingAudio
                  ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg active:scale-[0.98] cursor-pointer'
                  : 'bg-white/10 text-white/55 cursor-not-allowed'
              }`}
            >
              <VolumeX className="w-4 h-4" />
              <span>
                {isPlayingAudio ? 'Hentikan / Matikan Suara' : 'Suara Sudah Dimatikan'}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={snoozeActiveAlarm}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-400/18 hover:bg-amber-400/28 border border-amber-300/35 text-amber-100 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <Clock className="w-4 h-4 shrink-0" />
                <span>Tunda {settings.snoozeMinutes} Mnt</span>
              </button>

              <button
                type="button"
                onClick={dismissActiveAlarm}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 shrink-0" />
                <span>Tutup</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
