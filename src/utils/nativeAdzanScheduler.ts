import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { calculatePrayerTimes, CityPreset } from '../data/hijriJawa';
import {
  AdzanAlarmSettings,
  ALARM_PRAYER_LIST,
  AlarmPrayerKey,
  AlarmSoundType,
} from './adzanAlarm';

export interface NativeChannelSpec {
  id: string;
  name: string;
  description: string;
  sound?: string;
  importance: 1 | 2 | 3 | 4 | 5;
  vibration: boolean;
}

export const NATIVE_ADZAN_CHANNELS: Record<AlarmSoundType, NativeChannelSpec> = {
  tarhim: {
    id: 'albarokah_tarhim_v1',
    name: 'Pengingat Imsak (Tarhim)',
    description: 'Suara tarhim pengingat waktu Imsak',
    sound: 'tarhim_imsak.mp3',
    importance: 5,
    vibration: true,
  },
  'adzan-subuh': {
    id: 'albarokah_adzan_subuh_v1',
    name: 'Adzan Subuh',
    description: 'Suara adzan khusus waktu Sholat Subuh',
    sound: 'adzan_subuh.mp3',
    importance: 5,
    vibration: true,
  },
  'adzan-default': {
    id: 'albarokah_adzan_default_v1',
    name: 'Adzan Waktu Sholat',
    description: 'Suara adzan untuk Dzuhur, Ashar, Maghrib, dan Isya',
    sound: 'adzan_default.mp3',
    importance: 5,
    vibration: true,
  },
  chime: {
    id: 'albarokah_adzan_chime_v1',
    name: 'Nada Pengingat Sholat',
    description: 'Notifikasi dengan nada sistem standar',
    importance: 4,
    vibration: true,
  },
  silent: {
    id: 'albarokah_adzan_silent_v1',
    name: 'Pengingat Sholat (Senyap)',
    description: 'Notifikasi visual tanpa suara adzan',
    importance: 3,
    vibration: false,
  },
};

export interface PlannedNativePrayerNotification {
  id: number;
  prayerKey: AlarmPrayerKey;
  title: string;
  body: string;
  at: Date;
  channelId: string;
  sound?: string;
  allowWhileIdle: boolean;
}

export const NATIVE_ADZAN_ID_MIN = 41000;
export const NATIVE_ADZAN_ID_MAX = 41999;

/**
 * Membangun daftar jadwal notifikasi alarm native Android untuk beberapa hari ke depan.
 * Menggunakan fungsi murni agar mudah diuji dan deterministik.
 */
export function buildUpcomingNativePrayerNotifications(params: {
  now: Date;
  city: CityPreset;
  settings: AdzanAlarmSettings;
  daysAhead?: number;
}): PlannedNativePrayerNotification[] {
  const { now, city, settings, daysAhead = 7 } = params;
  if (!settings.masterEnabled) return [];

  const clampedDays = Math.max(1, Math.min(14, Math.round(daysAhead)));
  const items: PlannedNativePrayerNotification[] = [];
  const nowMs = now.getTime();

  for (let dayOffset = 0; dayOffset < clampedDays; dayOffset++) {
    const targetDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + dayOffset,
      0,
      0,
      0,
      0
    );
    const prayers = calculatePrayerTimes(targetDay, city.lat, city.lng, city.tz);

    ALARM_PRAYER_LIST.forEach((meta, prayerIndex) => {
      const cfg = settings.prayers[meta.key];
      if (!cfg?.enabled) return;

      const hhmm = prayers[meta.key];
      const [hh, mm] = hhmm.split(':').map(Number);
      if (!Number.isFinite(hh) || !Number.isFinite(mm)) return;

      const fireDate = new Date(
        targetDay.getFullYear(),
        targetDay.getMonth(),
        targetDay.getDate(),
        hh,
        mm,
        0,
        0
      );

      // Hanya jadwalkan waktu yang masih di masa depan (+5 detik buffer)
      if (fireDate.getTime() <= nowMs + 5000) return;

      const channel = NATIVE_ADZAN_CHANNELS[cfg.sound];
      const title =
        meta.key === 'imsak'
          ? `Waktu Imsak (${hhmm} ${city.tzLabel})`
          : `Waktu Sholat ${meta.label} (${hhmm} ${city.tzLabel})`;
      const body =
        meta.key === 'imsak'
          ? `Telah masuk waktu Imsak untuk wilayah ${city.name}.`
          : `Telah masuk waktu Sholat ${meta.label} untuk wilayah ${city.name}.`;

      items.push({
        id: NATIVE_ADZAN_ID_MIN + dayOffset * 10 + prayerIndex,
        prayerKey: meta.key,
        title,
        body,
        at: fireDate,
        channelId: channel.id,
        sound: channel.sound,
        allowWhileIdle: true,
      });
    });
  }

  return items;
}

export interface NativeSyncResult {
  isNative: boolean;
  scheduledCount: number;
  permission: 'web' | 'granted' | 'denied' | 'prompt';
}

let channelsInitialized = false;

async function ensureAndroidChannels(): Promise<void> {
  if (channelsInitialized) return;
  if (Capacitor.getPlatform() !== 'android') {
    channelsInitialized = true;
    return;
  }

  for (const spec of Object.values(NATIVE_ADZAN_CHANNELS)) {
    try {
      await LocalNotifications.createChannel({
        id: spec.id,
        name: spec.name,
        description: spec.description,
        sound: spec.sound,
        importance: spec.importance,
        visibility: 1, // Public (tampil di layar kunci)
        vibration: spec.vibration,
      });
    } catch {
      // Abaikan jika channel sudah dibuat / perangkat tidak mendukung
    }
  }
  channelsInitialized = true;
}

/**
 * Menyinkronkan jadwal alarm sholat ke sistem AlarmManager / LocalNotifications native Android
 * agar adzan tetap berbunyi walau HP tertidur lama atau aplikasi ditutup.
 * Aman dipanggil di browser web (otomatis dilewati tanpa error).
 */
export async function syncNativeAdzanAlarms(
  city: CityPreset,
  settings: AdzanAlarmSettings,
  requestPermissionIfNeeded = false
): Promise<NativeSyncResult> {
  if (!Capacitor.isNativePlatform()) {
    return { isNative: false, scheduledCount: 0, permission: 'web' };
  }

  try {
    let perm = await LocalNotifications.checkPermissions();
    if (perm.display !== 'granted' && requestPermissionIfNeeded) {
      perm = await LocalNotifications.requestPermissions();
    }

    if (perm.display !== 'granted') {
      return {
        isNative: true,
        scheduledCount: 0,
        permission: perm.display === 'denied' ? 'denied' : 'prompt',
      };
    }

    await ensureAndroidChannels();

    // Hapus jadwal alarm lama milik Mushaf Al-Barokah sebelum menulis jadwal baru
    const pending = await LocalNotifications.getPending();
    const toCancel = pending.notifications
      .filter((n) => n.id >= NATIVE_ADZAN_ID_MIN && n.id <= NATIVE_ADZAN_ID_MAX)
      .map((n) => ({ id: n.id }));

    if (toCancel.length > 0) {
      await LocalNotifications.cancel({ notifications: toCancel });
    }

    const planned = buildUpcomingNativePrayerNotifications({
      now: new Date(),
      city,
      settings,
      daysAhead: 7,
    });

    if (planned.length > 0) {
      await LocalNotifications.schedule({
        notifications: planned.map((item) => ({
          id: item.id,
          title: item.title,
          body: item.body,
          channelId: item.channelId,
          sound: item.sound,
          schedule: {
            at: item.at,
            allowWhileIdle: item.allowWhileIdle,
          },
          extra: {
            prayerKey: item.prayerKey,
          },
        })),
      });
    }

    return {
      isNative: true,
      scheduledCount: planned.length,
      permission: 'granted',
    };
  } catch {
    return { isNative: true, scheduledCount: 0, permission: 'denied' };
  }
}

export function isRunningInNativeApp(): boolean {
  return Capacitor.isNativePlatform();
}
