import React, { useMemo } from 'react';
import {
  Bell,
  BellOff,
  BellRing,
  CheckCircle2,
  MapPin,
  Play,
  Square,
  Volume2,
} from 'lucide-react';
import { calculatePrayerTimes, CITY_PRESETS } from '../data/hijriJawa';
import {
  ALARM_PRAYER_LIST,
  ALARM_SOUND_OPTIONS,
  AlarmSoundType,
} from '../utils/adzanAlarm';
import { UseAdzanAlarmResult } from '../hooks/useAdzanAlarm';

interface AdzanAlarmSettingsProps {
  alarm: UseAdzanAlarmResult;
  showCitySelector?: boolean;
}

const PREVIEW_SOUND_IDS: AlarmSoundType[] = [
  'tarhim',
  'adzan-subuh',
  'adzan-default',
  'chime',
];

export const AdzanAlarmSettings: React.FC<AdzanAlarmSettingsProps> = ({
  alarm,
  showCitySelector = false,
}) => {
  const {
    settings,
    city,
    setCity,
    enabledCount,
    isPlayingAudio,
    previewingSound,
    loadingSound,
    audioUnlocked,
    fallbackNotice,
    notificationPermission,
    isNativeApp,
    nativeScheduledCount,
    toggleMasterEnabled,
    updatePrayerAlarm,
    setSnoozeMinutes,
    unlockAudio,
    togglePreview,
    triggerTestAlarm,
    toggleBrowserNotifications,
  } = alarm;

  const todayPrayers = useMemo(() => {
    const today = new Date();
    return calculatePrayerTimes(today, city.lat, city.lng, city.tz);
  }, [city.lat, city.lng, city.tz]);

  const notificationStatusText =
    notificationPermission === 'granted'
      ? settings.browserNotifications
        ? 'Aktif'
        : 'Diizinkan'
      : notificationPermission === 'denied'
        ? 'Diblokir Browser'
        : notificationPermission === 'unsupported'
          ? 'Tidak Didukung'
          : 'Aktifkan Notifikasi';

  return (
    <section
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-5"
      aria-label="Pengaturan Alarm Adzan"
    >
      {/* Header + Master Toggle */}
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          <div className="flex items-center gap-2">
            <BellRing className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <h3 className="text-sm sm:text-base font-bold text-emerald-950 dark:text-emerald-200">
              Alarm Adzan &amp; Pengingat Sholat
            </h3>
          </div>
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
            {settings.masterEnabled
              ? `${enabledCount} dari 6 waktu aktif · ${city.name} (${city.tzLabel})`
              : 'Semua alarm sedang dinonaktifkan'}
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={settings.masterEnabled}
          aria-label="Aktifkan semua alarm adzan"
          onClick={toggleMasterEnabled}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
            settings.masterEnabled
              ? 'bg-emerald-700'
              : 'bg-slate-300 dark:bg-slate-700'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
              settings.masterEnabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {/* Optional City Selector (when shown inside Home Modal) + Snooze selector */}
      {showCitySelector && (
        <div className="flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Lokasi Jadwal
            </span>
          </div>
          <select
            value={city.id}
            onChange={(e) => {
              const found = CITY_PRESETS.find((c) => c.id === e.target.value);
              if (found) setCity(found);
            }}
            aria-label="Pilih lokasi jadwal alarm adzan"
            className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 max-w-full"
          >
            {city.id === 'gps' && <option value="gps">{city.name}</option>}
            {CITY_PRESETS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.tzLabel})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Browser Audio Policy & Web Notification Controls */}
      <div className="rounded-xl bg-emerald-50/75 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-900/60 p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void unlockAudio()}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                audioUnlocked
                  ? 'bg-emerald-700 text-white'
                  : 'bg-amber-500 hover:bg-amber-600 text-white shadow-xs'
              }`}
            >
              {audioUnlocked ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Izin Suara Aktif</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Aktifkan Suara Alarm</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => void toggleBrowserNotifications()}
              disabled={notificationPermission === 'unsupported' || notificationPermission === 'denied'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                settings.browserNotifications && notificationPermission === 'granted'
                  ? 'bg-emerald-800 text-white border-emerald-800 cursor-pointer'
                  : notificationPermission === 'unsupported' || notificationPermission === 'denied'
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 cursor-not-allowed'
                    : 'bg-white dark:bg-slate-900 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800 hover:bg-emerald-100/60 cursor-pointer'
              }`}
            >
              {settings.browserNotifications && notificationPermission === 'granted' ? (
                <Bell className="w-3.5 h-3.5" />
              ) : (
                <BellOff className="w-3.5 h-3.5" />
              )}
              <span>Notifikasi: {notificationStatusText}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
            <label htmlFor="snooze-duration-select" className="text-[11px] font-medium">
              Tunda:
            </label>
            <select
              id="snooze-duration-select"
              value={settings.snoozeMinutes}
              onChange={(e) => setSnoozeMinutes(parseInt(e.target.value, 10))}
              className="px-2 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-[11px] font-semibold"
            >
              <option value={5}>5 menit</option>
              <option value={10}>10 menit</option>
              <option value={15}>15 menit</option>
            </select>
          </div>
        </div>

        <p className="text-[11px] leading-relaxed text-emerald-900/80 dark:text-emerald-200/80">
          {isNativeApp ? (
            <>
              Mode Aplikasi Android aktif ({nativeScheduledCount} jadwal adzan 7 hari ke depan
              terdaftar di sistem). Izinkan notifikasi &amp; kecualikan penghemat baterai agar adzan
              tetap berbunyi saat layar terkunci.
            </>
          ) : (
            <>
              Agar adzan berbunyi otomatis di browser, biarkan halaman tetap terbuka dan ketuk{' '}
              <strong>Aktifkan Suara Alarm</strong> sekali per sesi. Bila browser menahan suara
              otomatis saat tab di latar belakang, tombol putar cepat akan langsung tampil pada
              notifikasi alarm.
            </>
          )}
        </p>
      </div>

      {/* Tes Suara / Pratinjau Bar */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            Tes Suara / Pratinjau Audio
          </h4>
          <button
            type="button"
            onClick={() => void triggerTestAlarm('subuh')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-900/50 hover:bg-emerald-200/80 dark:hover:bg-emerald-900/80 transition-colors cursor-pointer"
          >
            <BellRing className="w-3.5 h-3.5" />
            <span>Simulasi Alarm</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PREVIEW_SOUND_IDS.map((soundId) => {
            const opt = ALARM_SOUND_OPTIONS.find((s) => s.id === soundId)!;
            const active = previewingSound === soundId && isPlayingAudio;
            const loading = loadingSound === soundId;
            return (
              <button
                key={soundId}
                type="button"
                onClick={() => void togglePreview(soundId)}
                className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  active || loading
                    ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-emerald-500'
                }`}
                aria-label={active ? `Hentikan tes ${opt.label}` : `Tes suara ${opt.label}`}
              >
                {active ? (
                  <Square className="w-3.5 h-3.5 fill-current shrink-0" />
                ) : (
                  <Play className={`w-3.5 h-3.5 fill-current shrink-0 ${loading ? 'animate-pulse text-amber-300' : 'text-emerald-700 dark:text-emerald-400'}`} />
                )}
                <span className="truncate">
                  {active ? 'Berhenti' : loading ? 'Memuat...' : opt.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {fallbackNotice && (
          <p className="text-[11px] text-amber-700 dark:text-amber-300 font-medium">
            {fallbackNotice}
          </p>
        )}
      </div>

      {/* Per-Prayer Alarm Rows */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-400">
          Pengaturan per Waktu Sholat
        </h4>

        <div className="divide-y divide-slate-200/80 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          {ALARM_PRAYER_LIST.map((meta) => {
            const cfg = settings.prayers[meta.key];
            const isRowActive = settings.masterEnabled && cfg.enabled;
            const timeStr = todayPrayers[meta.key];
            const isRowPreviewing = previewingSound === cfg.sound && isPlayingAudio;

            return (
              <div
                key={meta.key}
                className={`px-3 py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 transition-colors ${
                  isRowActive
                    ? 'bg-white dark:bg-slate-900'
                    : 'bg-slate-50/70 dark:bg-slate-950/40 opacity-75'
                }`}
              >
                {/* Left: Prayer Name & Scheduled Time */}
                <div className="flex items-center gap-2.5 min-w-[116px]">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      isRowActive ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                  />
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 leading-tight">
                      {meta.label}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {timeStr} {city.tzLabel}
                    </div>
                  </div>
                </div>

                {/* Right: Sound Selector + Quick Preview + Single Accessible Switch */}
                <div className="flex items-center gap-2 flex-1 sm:flex-none justify-end min-w-[205px]">
                  <select
                    value={cfg.sound}
                    onChange={(e) =>
                      updatePrayerAlarm(meta.key, {
                        sound: e.target.value as AlarmSoundType,
                      })
                    }
                    aria-label={`Pilih suara alarm ${meta.label}`}
                    className="flex-1 sm:flex-none sm:w-44 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {ALARM_SOUND_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => void togglePreview(cfg.sound)}
                    disabled={cfg.sound === 'silent'}
                    aria-label={`Pratinjau suara ${meta.label}`}
                    title={
                      cfg.sound === 'silent'
                        ? 'Mode visual saja (tanpa suara)'
                        : isRowPreviewing
                          ? 'Hentikan pratinjau'
                          : 'Tes suara'
                    }
                    className={`p-1.5 rounded-lg border transition-colors shrink-0 ${
                      cfg.sound === 'silent'
                        ? 'border-slate-200 dark:border-slate-800 text-slate-300 dark:text-slate-600 cursor-not-allowed'
                        : isRowPreviewing
                          ? 'bg-emerald-800 text-white border-emerald-800 cursor-pointer'
                          : 'border-slate-300 dark:border-slate-700 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 cursor-pointer'
                    }`}
                  >
                    {isRowPreviewing ? (
                      <Square className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current" />
                    )}
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={cfg.enabled}
                    aria-label={`Aktifkan alarm ${meta.label}`}
                    onClick={() => updatePrayerAlarm(meta.key, { enabled: !cfg.enabled })}
                    className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                      cfg.enabled ? 'bg-emerald-700' : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
                        cfg.enabled ? 'translate-x-[18px]' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
