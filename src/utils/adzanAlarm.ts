import { calculatePrayerTimes, CITY_PRESETS, CityPreset } from '../data/hijriJawa';

export type AlarmPrayerKey = 'imsak' | 'subuh' | 'dzuhur' | 'ashar' | 'maghrib' | 'isya';

export type AlarmSoundType =
  | 'tarhim'
  | 'adzan-subuh'
  | 'adzan-default'
  | 'chime'
  | 'silent';

export interface AlarmSoundOption {
  id: AlarmSoundType;
  label: string;
  shortLabel: string;
  description: string;
  src: string | null;
}

export const ALARM_SOUND_OPTIONS: AlarmSoundOption[] = [
  {
    id: 'tarhim',
    label: 'Tarhim / Imsak',
    shortLabel: 'Tarhim',
    description: 'Shalawat tarhim lembut pengingat waktu Imsak',
    src: '/assets/aistudio/tarhim-imsak_e59ce6ad.mpeg',
  },
  {
    id: 'adzan-subuh',
    label: 'Adzan Subuh',
    shortLabel: 'Adzan Subuh',
    description: 'Adzan khusus Subuh (Ash-shalatu khairum minan-naum)',
    src: '/assets/aistudio/adzan-subuh_958774bc.mpeg',
  },
  {
    id: 'adzan-default',
    label: 'Adzan Standar',
    shortLabel: 'Adzan',
    description: 'Adzan merdu untuk Dzuhur, Ashar, Maghrib & Isya',
    src: '/assets/aistudio/adzan-default_126c4673.mpeg',
  },
  {
    id: 'chime',
    label: 'Nada Pengingat Lembut',
    shortLabel: 'Nada',
    description: 'Nada bel halus (tanpa file audio eksternal)',
    src: null,
  },
  {
    id: 'silent',
    label: 'Notifikasi Visual Saja',
    shortLabel: 'Senyap',
    description: 'Hanya menampilkan pengingat di layar tanpa suara',
    src: null,
  },
];

export const ALARM_SOUND_MAP: Record<AlarmSoundType, AlarmSoundOption> = {
  tarhim: ALARM_SOUND_OPTIONS[0],
  'adzan-subuh': ALARM_SOUND_OPTIONS[1],
  'adzan-default': ALARM_SOUND_OPTIONS[2],
  chime: ALARM_SOUND_OPTIONS[3],
  silent: ALARM_SOUND_OPTIONS[4],
};

export interface AlarmPrayerMeta {
  key: AlarmPrayerKey;
  label: string;
  arabicLabel: string;
  defaultSound: AlarmSoundType;
}

export const ALARM_PRAYER_LIST: AlarmPrayerMeta[] = [
  { key: 'imsak', label: 'Imsak', arabicLabel: 'الإمساك', defaultSound: 'tarhim' },
  { key: 'subuh', label: 'Subuh', arabicLabel: 'الفجر', defaultSound: 'adzan-subuh' },
  { key: 'dzuhur', label: 'Dzuhur', arabicLabel: 'الظهر', defaultSound: 'adzan-default' },
  { key: 'ashar', label: 'Ashar', arabicLabel: 'العصر', defaultSound: 'adzan-default' },
  { key: 'maghrib', label: 'Maghrib', arabicLabel: 'المغرب', defaultSound: 'adzan-default' },
  { key: 'isya', label: 'Isya', arabicLabel: 'العشاء', defaultSound: 'adzan-default' },
];

export interface PrayerAlarmConfig {
  enabled: boolean;
  sound: AlarmSoundType;
}

export interface AdzanAlarmSettings {
  masterEnabled: boolean;
  snoozeMinutes: number;
  browserNotifications: boolean;
  prayers: Record<AlarmPrayerKey, PrayerAlarmConfig>;
}

export const STORAGE_ALARM_SETTINGS = 'albarokah_adzan_alarm_settings';
export const STORAGE_PRAYER_CITY = 'albarokah_prayer_city';
export const STORAGE_TRIGGERED_ALARMS = 'albarokah_adzan_triggered_today';

const VALID_SOUNDS = new Set<AlarmSoundType>([
  'tarhim',
  'adzan-subuh',
  'adzan-default',
  'chime',
  'silent',
]);

export function createDefaultAlarmSettings(): AdzanAlarmSettings {
  return {
    masterEnabled: true,
    snoozeMinutes: 5,
    browserNotifications: false,
    prayers: {
      imsak: { enabled: true, sound: 'tarhim' },
      subuh: { enabled: true, sound: 'adzan-subuh' },
      dzuhur: { enabled: true, sound: 'adzan-default' },
      ashar: { enabled: true, sound: 'adzan-default' },
      maghrib: { enabled: true, sound: 'adzan-default' },
      isya: { enabled: true, sound: 'adzan-default' },
    },
  };
}

/**
 * Membersihkan & memvalidasi objek pengaturan alarm dari localStorage
 * agar tetap aman apabila format lama atau korup.
 */
export function sanitizeAlarmSettings(raw: unknown): AdzanAlarmSettings {
  const defaults = createDefaultAlarmSettings();
  if (!raw || typeof raw !== 'object') return defaults;

  const obj = raw as Partial<AdzanAlarmSettings>;
  const masterEnabled =
    typeof obj.masterEnabled === 'boolean' ? obj.masterEnabled : defaults.masterEnabled;
  const snoozeMinutes =
    typeof obj.snoozeMinutes === 'number' &&
    Number.isFinite(obj.snoozeMinutes) &&
    obj.snoozeMinutes >= 1 &&
    obj.snoozeMinutes <= 30
      ? Math.round(obj.snoozeMinutes)
      : defaults.snoozeMinutes;
  const browserNotifications =
    typeof obj.browserNotifications === 'boolean'
      ? obj.browserNotifications
      : defaults.browserNotifications;

  const prayers = { ...defaults.prayers };
  const rawPrayers =
    obj.prayers && typeof obj.prayers === 'object'
      ? (obj.prayers as Partial<Record<AlarmPrayerKey, Partial<PrayerAlarmConfig>>>)
      : {};

  for (const meta of ALARM_PRAYER_LIST) {
    const candidate = rawPrayers[meta.key];
    if (candidate && typeof candidate === 'object') {
      const enabled =
        typeof candidate.enabled === 'boolean'
          ? candidate.enabled
          : defaults.prayers[meta.key].enabled;
      const sound =
        typeof candidate.sound === 'string' && VALID_SOUNDS.has(candidate.sound as AlarmSoundType)
          ? (candidate.sound as AlarmSoundType)
          : defaults.prayers[meta.key].sound;
      prayers[meta.key] = { enabled, sound };
    }
  }

  return {
    masterEnabled,
    snoozeMinutes,
    browserNotifications,
    prayers,
  };
}

export function loadAlarmSettings(): AdzanAlarmSettings {
  try {
    const raw = localStorage.getItem(STORAGE_ALARM_SETTINGS);
    if (!raw) return createDefaultAlarmSettings();
    return sanitizeAlarmSettings(JSON.parse(raw));
  } catch {
    return createDefaultAlarmSettings();
  }
}

export function saveAlarmSettings(settings: AdzanAlarmSettings): void {
  try {
    localStorage.setItem(STORAGE_ALARM_SETTINGS, JSON.stringify(settings));
  } catch {
    // ignore quota / private-mode errors
  }
}

export function sanitizeCityPreset(raw: unknown): CityPreset {
  if (raw && typeof raw === 'object') {
    const c = raw as Partial<CityPreset>;
    if (
      typeof c.id === 'string' &&
      typeof c.name === 'string' &&
      typeof c.lat === 'number' &&
      Number.isFinite(c.lat) &&
      typeof c.lng === 'number' &&
      Number.isFinite(c.lng) &&
      typeof c.tz === 'number' &&
      Number.isFinite(c.tz) &&
      typeof c.tzLabel === 'string'
    ) {
      return {
        id: c.id,
        name: c.name,
        lat: c.lat,
        lng: c.lng,
        tz: c.tz,
        tzLabel: c.tzLabel,
      };
    }
  }
  return CITY_PRESETS[0]; // Tanjungkerta, Indramayu (WIB)
}

export function loadPrayerCity(): CityPreset {
  try {
    const raw = localStorage.getItem(STORAGE_PRAYER_CITY);
    if (!raw) return CITY_PRESETS[0];
    return sanitizeCityPreset(JSON.parse(raw));
  } catch {
    return CITY_PRESETS[0];
  }
}

export function savePrayerCity(city: CityPreset): void {
  try {
    localStorage.setItem(STORAGE_PRAYER_CITY, JSON.stringify(city));
  } catch {
    // ignore
  }
}

export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatHHMM(date: Date): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function makeTriggerId(date: Date, prayerKey: AlarmPrayerKey, scheduledTime: string): string {
  return `${formatDateKey(date)}:${prayerKey}:${scheduledTime}`;
}

export function loadTriggeredIdsForToday(now: Date): string[] {
  const todayPrefix = `${formatDateKey(now)}:`;
  try {
    const raw = localStorage.getItem(STORAGE_TRIGGERED_ALARMS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is string => typeof item === 'string' && item.startsWith(todayPrefix)
    );
  } catch {
    return [];
  }
}

export function saveTriggeredIdsForToday(ids: string[], now: Date): void {
  const todayPrefix = `${formatDateKey(now)}:`;
  const filtered = Array.from(new Set(ids.filter((id) => id.startsWith(todayPrefix))));
  try {
    localStorage.setItem(STORAGE_TRIGGERED_ALARMS, JSON.stringify(filtered));
  } catch {
    // ignore
  }
}

export interface ActiveAlarmEvent {
  triggerId: string;
  prayerKey: AlarmPrayerKey;
  prayerLabel: string;
  arabicLabel: string;
  scheduledTime: string;
  cityName: string;
  tzLabel: string;
  sound: AlarmSoundType;
  isTest?: boolean;
  isSnooze?: boolean;
}

export interface SnoozedAlarmTarget {
  alarm: ActiveAlarmEvent;
  fireAtMs: number;
}

/**
 * Membuat target tunda (snooze) baru dari alarm aktif.
 */
export function createSnoozeTarget(
  activeAlarm: ActiveAlarmEvent,
  nowMs: number,
  snoozeMinutes: number
): SnoozedAlarmTarget {
  const safeMinutes = Math.max(1, Math.min(30, Math.round(snoozeMinutes || 5)));
  return {
    alarm: {
      ...activeAlarm,
      triggerId: `${activeAlarm.triggerId}:snooze:${nowMs}`,
      isSnooze: true,
      isTest: false,
    },
    fireAtMs: nowMs + safeMinutes * 60_000,
  };
}

/**
 * Evaluasi murni apakah pada waktu `now` ada alarm jadwal sholat atau snooze yang harus berbunyi.
 * Memastikan alarm tidak pernah berbunyi dua kali pada menit/jadwal yang sama.
 */
export function checkAlarmTrigger(params: {
  now: Date;
  city: CityPreset;
  settings: AdzanAlarmSettings;
  triggeredIds: ReadonlySet<string> | readonly string[];
  snoozedAlarm: SnoozedAlarmTarget | null;
}): { event: ActiveAlarmEvent; source: 'schedule' | 'snooze' } | null {
  const { now, city, settings, triggeredIds, snoozedAlarm } = params;

  // 1. Prioritaskan alarm tunda (snooze) jika waktunya sudah tiba
  if (snoozedAlarm && now.getTime() >= snoozedAlarm.fireAtMs) {
    return {
      event: snoozedAlarm.alarm,
      source: 'snooze',
    };
  }

  // 2. Jika saklar utama alarm nonaktif, jangan picu jadwal otomatis
  if (!settings.masterEnabled) return null;

  const triggeredSet =
    triggeredIds instanceof Set ? triggeredIds : new Set<string>(triggeredIds);
  const currentHHMM = formatHHMM(now);
  const todayPrayers = calculatePrayerTimes(now, city.lat, city.lng, city.tz);

  for (const meta of ALARM_PRAYER_LIST) {
    const config = settings.prayers[meta.key];
    if (!config?.enabled) continue;

    const scheduledTime = todayPrayers[meta.key];
    if (scheduledTime !== currentHHMM) continue;

    const triggerId = makeTriggerId(now, meta.key, scheduledTime);
    if (triggeredSet.has(triggerId)) continue;

    return {
      source: 'schedule',
      event: {
        triggerId,
        prayerKey: meta.key,
        prayerLabel: meta.label,
        arabicLabel: meta.arabicLabel,
        scheduledTime,
        cityName: city.name,
        tzLabel: city.tzLabel,
        sound: config.sound,
      },
    };
  }

  return null;
}

/**
 * Menghitung berapa waktu sholat yang alarmnya sedang aktif.
 */
export function countEnabledAlarms(settings: AdzanAlarmSettings): number {
  if (!settings.masterEnabled) return 0;
  return ALARM_PRAYER_LIST.reduce(
    (count, meta) => (settings.prayers[meta.key]?.enabled ? count + 1 : count),
    0
  );
}

/**
 * Memutar nada pengingat halus (Web Audio API) sebagai suara alternatif atau fallback aman
 * bila file audio lampiran gagal dimuat atau sedang memilih mode 'chime'.
 * Mengembalikan fungsi `stop()` untuk menghentikan suara seketika.
 */
export function playFallbackChime(onEnded?: () => void): { stop: () => void; started: boolean } {
  if (typeof window === 'undefined') {
    return { stop: () => {}, started: false };
  }

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!AudioCtx) {
    return { stop: () => {}, started: false };
  }

  let ctx: AudioContext | null = null;
  let endTimer: ReturnType<typeof setTimeout> | null = null;
  let stopped = false;

  const stop = () => {
    if (stopped) return;
    stopped = true;
    if (endTimer !== null) {
      clearTimeout(endTimer);
      endTimer = null;
    }
    if (ctx) {
      ctx.close().catch(() => {});
      ctx = null;
    }
  };

  try {
    ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    // Melodi pentatonik lembut bergaya bel masjid (A4 - C#5 - E5 - A5, diulang 2x)
    const notes = [
      { freq: 440, start: 0.0, dur: 0.55 },
      { freq: 554.37, start: 0.45, dur: 0.55 },
      { freq: 659.25, start: 0.9, dur: 0.7 },
      { freq: 880, start: 1.5, dur: 1.1 },
      { freq: 659.25, start: 2.8, dur: 0.55 },
      { freq: 554.37, start: 3.25, dur: 0.55 },
      { freq: 440, start: 3.7, dur: 1.2 },
    ];

    const baseTime = ctx.currentTime + 0.05;
    for (const note of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, baseTime + note.start);

      gain.gain.setValueAtTime(0.0001, baseTime + note.start);
      gain.gain.exponentialRampToValueAtTime(0.22, baseTime + note.start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, baseTime + note.start + note.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(baseTime + note.start);
      osc.stop(baseTime + note.start + note.dur + 0.05);
    }

    endTimer = setTimeout(() => {
      stop();
      onEnded?.();
    }, 5200);

    return { stop, started: true };
  } catch {
    stop();
    return { stop: () => {}, started: false };
  }
}

export type BrowserNotificationState = 'unsupported' | 'default' | 'granted' | 'denied';

export function getBrowserNotificationState(): BrowserNotificationState {
  if (typeof window === 'undefined' || typeof Notification === 'undefined') {
    return 'unsupported';
  }
  return Notification.permission;
}

export function sendPrayerBrowserNotification(alarm: ActiveAlarmEvent): boolean {
  if (typeof window === 'undefined' || typeof Notification === 'undefined') {
    return false;
  }
  if (Notification.permission !== 'granted') {
    return false;
  }
  try {
    const title =
      alarm.prayerKey === 'imsak'
        ? `Waktu Imsak (${alarm.scheduledTime} ${alarm.tzLabel})`
        : `Waktu Sholat ${alarm.prayerLabel} (${alarm.scheduledTime} ${alarm.tzLabel})`;
    const body = alarm.isSnooze
      ? `Pengingat ulang · ${alarm.cityName}`
      : `Telah masuk waktu ${alarm.prayerLabel} untuk wilayah ${alarm.cityName}.`;
    new Notification(title, {
      body,
      icon: '/assets/icons/kalender.png',
      tag: alarm.triggerId,
    });
    return true;
  } catch {
    return false;
  }
}
