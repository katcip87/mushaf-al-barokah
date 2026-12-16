import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { calculatePrayerTimes, CityPreset } from '../data/hijriJawa';
import {
  ActiveAlarmEvent,
  AdzanAlarmSettings,
  ALARM_PRAYER_LIST,
  ALARM_SOUND_MAP,
  AlarmPrayerKey,
  AlarmSoundType,
  BrowserNotificationState,
  checkAlarmTrigger,
  countEnabledAlarms,
  createSnoozeTarget,
  getBrowserNotificationState,
  loadAlarmSettings,
  loadPrayerCity,
  loadTriggeredIdsForToday,
  playFallbackChime,
  PrayerAlarmConfig,
  saveAlarmSettings,
  savePrayerCity,
  saveTriggeredIdsForToday,
  sendPrayerBrowserNotification,
  SnoozedAlarmTarget,
} from '../utils/adzanAlarm';
import {
  isRunningInNativeApp,
  syncNativeAdzanAlarms,
} from '../utils/nativeAdzanScheduler';

export interface UseAdzanAlarmResult {
  settings: AdzanAlarmSettings;
  city: CityPreset;
  setCity: (nextCity: CityPreset) => void;
  enabledCount: number;
  activeAlarm: ActiveAlarmEvent | null;
  snoozedAlarm: SnoozedAlarmTarget | null;
  isPlayingAudio: boolean;
  previewingSound: AlarmSoundType | null;
  loadingSound: AlarmSoundType | null;
  audioUnlocked: boolean;
  autoplayBlocked: boolean;
  fallbackNotice: string | null;
  notificationPermission: BrowserNotificationState;
  isNativeApp: boolean;
  nativeScheduledCount: number;
  toggleMasterEnabled: () => void;
  updatePrayerAlarm: (key: AlarmPrayerKey, patch: Partial<PrayerAlarmConfig>) => void;
  setSnoozeMinutes: (minutes: number) => void;
  unlockAudio: () => Promise<boolean>;
  togglePreview: (sound: AlarmSoundType) => Promise<void>;
  stopAudio: () => void;
  retryPlayActiveAlarm: () => Promise<void>;
  snoozeActiveAlarm: () => void;
  dismissActiveAlarm: () => void;
  cancelSnooze: () => void;
  triggerTestAlarm: (prayerKey: AlarmPrayerKey) => Promise<void>;
  requestNotificationPermission: () => Promise<BrowserNotificationState>;
  toggleBrowserNotifications: () => Promise<void>;
}

function isAutoplayBlockedError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const name = (err as { name?: string }).name || '';
  const msg = String((err as { message?: string }).message || '').toLowerCase();
  return (
    name === 'NotAllowedError' ||
    msg.includes('notallowed') ||
    msg.includes('user didn\'t interact') ||
    msg.includes('autoplay')
  );
}

export function useAdzanAlarm(): UseAdzanAlarmResult {
  const [settings, setSettings] = useState<AdzanAlarmSettings>(() => loadAlarmSettings());
  const [city, setCityState] = useState<CityPreset>(() => loadPrayerCity());
  const [activeAlarm, setActiveAlarm] = useState<ActiveAlarmEvent | null>(null);
  const [snoozedAlarm, setSnoozedAlarm] = useState<SnoozedAlarmTarget | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [previewingSound, setPreviewingSound] = useState<AlarmSoundType | null>(null);
  const [loadingSound, setLoadingSound] = useState<AlarmSoundType | null>(null);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  const [notificationPermission, setNotificationPermission] = useState<BrowserNotificationState>(
    () => getBrowserNotificationState()
  );
  const [nativeScheduledCount, setNativeScheduledCount] = useState(0);
  const isNativeApp = isRunningInNativeApp();

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fallbackStopRef = useRef<(() => void) | null>(null);
  const triggeredIdsRef = useRef<Set<string>>(new Set(loadTriggeredIdsForToday(new Date())));
  const settingsRef = useRef(settings);
  const cityRef = useRef(city);
  const snoozedRef = useRef(snoozedAlarm);
  const playbackTokenRef = useRef(0);

  settingsRef.current = settings;
  cityRef.current = city;
  snoozedRef.current = snoozedAlarm;

  const setCity = useCallback((nextCity: CityPreset) => {
    setCityState(nextCity);
    savePrayerCity(nextCity);
  }, []);

  // Persist alarm settings whenever updated & sync native Android Exact Alarms if inside APK
  useEffect(() => {
    saveAlarmSettings(settings);
    if (isNativeApp) {
      void syncNativeAdzanAlarms(city, settings, false).then((res) => {
        setNativeScheduledCount(res.scheduledCount);
        if (res.permission === 'granted') setNotificationPermission('granted');
        else if (res.permission === 'denied') setNotificationPermission('denied');
      });
    }
  }, [city, isNativeApp, settings]);

  const stopAudio = useCallback(() => {
    playbackTokenRef.current += 1;
    if (fallbackStopRef.current) {
      fallbackStopRef.current();
      fallbackStopRef.current = null;
    }
    const audio = audioRef.current;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch {
        // ignore
      }
    }
    setIsPlayingAudio(false);
    setPreviewingSound(null);
    setLoadingSound(null);
    setAutoplayBlocked(false);
  }, []);

  const ensureAudioElement = useCallback((): HTMLAudioElement | null => {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
    if (!audioRef.current) {
      const el = new Audio();
      el.preload = 'metadata';
      audioRef.current = el;
    }
    return audioRef.current;
  }, []);

  const playSound = useCallback(
    async (
      sound: AlarmSoundType,
      mode: 'alarm' | 'preview'
    ): Promise<'playing' | 'blocked' | 'fallback' | 'silent'> => {
      stopAudio();
      setFallbackNotice(null);

      if (sound === 'silent') {
        return 'silent';
      }

      const token = ++playbackTokenRef.current;
      const option = ALARM_SOUND_MAP[sound];

      const startChimeFallback = (notice: string | null) => {
        if (playbackTokenRef.current !== token) return false;
        const chime = playFallbackChime(() => {
          if (playbackTokenRef.current === token) {
            setIsPlayingAudio(false);
            setPreviewingSound(null);
          }
        });
        if (chime.started) {
          fallbackStopRef.current = chime.stop;
          setIsPlayingAudio(true);
          setPreviewingSound(mode === 'preview' ? sound : null);
          setAutoplayBlocked(false);
          setAudioUnlocked(true);
          if (notice) setFallbackNotice(notice);
          return true;
        }
        return false;
      };

      if (!option?.src) {
        const started = startChimeFallback(null);
        return started ? 'playing' : 'blocked';
      }

      const audio = ensureAudioElement();
      if (!audio) {
        const started = startChimeFallback(
          'Pemutar audio HTML tidak tersedia, memutar nada pengingat alternatif.'
        );
        return started ? 'fallback' : 'blocked';
      }

      audio.src = option.src;
      audio.currentTime = 0;
      audio.muted = false;
      audio.volume = 1;
      if (mode === 'preview') setLoadingSound(sound);

      audio.onended = () => {
        if (playbackTokenRef.current !== token) return;
        setIsPlayingAudio(false);
        setPreviewingSound(null);
        setLoadingSound(null);
      };

      audio.onerror = () => {
        if (playbackTokenRef.current !== token) return;
        setLoadingSound(null);
        startChimeFallback(
          `File audio "${option.label}" tidak dapat dimuat. Memutar nada pengingat alternatif.`
        );
      };

      try {
        await audio.play();
        if (playbackTokenRef.current !== token) {
          audio.pause();
          return 'silent';
        }
        setLoadingSound(null);
        setIsPlayingAudio(true);
        setPreviewingSound(mode === 'preview' ? sound : null);
        setAudioUnlocked(true);
        setAutoplayBlocked(false);
        return 'playing';
      } catch (err) {
        if (playbackTokenRef.current !== token) return 'silent';
        setLoadingSound(null);

        if (isAutoplayBlockedError(err)) {
          setIsPlayingAudio(false);
          setPreviewingSound(null);
          setAutoplayBlocked(true);
          return 'blocked';
        }

        // Media decode / missing file error -> safe Web Audio fallback
        const started = startChimeFallback(
          `Audio "${option.label}" mengalami kendala, memutar nada pengingat alternatif.`
        );
        return started ? 'fallback' : 'blocked';
      }
    },
    [ensureAudioElement, stopAudio]
  );

  // Unlock browser audio policy via user gesture
  const unlockAudio = useCallback(async (): Promise<boolean> => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        if (ctx.state === 'suspended') {
          await ctx.resume();
        }
        // Very brief silent buffer to warm up audio hardware cleanly
        const buffer = ctx.createBuffer(1, 1, 22050);
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.start(0);
        setTimeout(() => {
          ctx.close().catch(() => {});
        }, 120);
      }

      const audio = ensureAudioElement();
      if (audio) {
        const prevSrc = audio.src;
        audio.muted = true;
        if (!prevSrc) {
          audio.src = ALARM_SOUND_MAP['adzan-default'].src || '';
        }
        try {
          await audio.play();
          audio.pause();
          audio.currentTime = 0;
        } catch {
          // ignore if metadata not yet loaded
        }
        audio.muted = false;
      }

      if (isNativeApp) {
        const res = await syncNativeAdzanAlarms(cityRef.current, settingsRef.current, true);
        setNativeScheduledCount(res.scheduledCount);
        if (res.permission === 'granted') {
          setNotificationPermission('granted');
          setSettings((prev) => ({ ...prev, browserNotifications: true }));
        }
      }

      setAudioUnlocked(true);
      setAutoplayBlocked(false);
      return true;
    } catch {
      return false;
    }
  }, [ensureAudioElement, isNativeApp]);

  const fireAlarmEvent = useCallback(
    async (event: ActiveAlarmEvent, source: 'schedule' | 'snooze' | 'test') => {
      if (source === 'schedule') {
        triggeredIdsRef.current.add(event.triggerId);
        saveTriggeredIdsForToday(Array.from(triggeredIdsRef.current), new Date());
      } else if (source === 'snooze') {
        setSnoozedAlarm(null);
      }

      setActiveAlarm(event);
      setAutoplayBlocked(false);
      setFallbackNotice(null);

      if (settingsRef.current.browserNotifications) {
        sendPrayerBrowserNotification(event);
      }

      await playSound(event.sound, 'alarm');
    },
    [playSound]
  );

  // Monitor clock every 2 seconds & on visibility change
  useEffect(() => {
    const evaluateNow = () => {
      const now = new Date();
      // Prune stale triggered IDs when date rolls over past midnight
      const todayLoaded = loadTriggeredIdsForToday(now);
      if (todayLoaded.length === 0 && triggeredIdsRef.current.size > 0) {
        const firstId = Array.from(triggeredIdsRef.current)[0];
        const todayPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}:`;
        if (firstId && !firstId.startsWith(todayPrefix)) {
          triggeredIdsRef.current.clear();
        }
      }

      const match = checkAlarmTrigger({
        now,
        city: cityRef.current,
        settings: settingsRef.current,
        triggeredIds: triggeredIdsRef.current,
        snoozedAlarm: snoozedRef.current,
      });

      if (match) {
        void fireAlarmEvent(match.event, match.source);
      }
    };

    const intervalId = window.setInterval(evaluateNow, 2000);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        evaluateNow();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [fireAlarmEvent]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio]);

  const toggleMasterEnabled = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      masterEnabled: !prev.masterEnabled,
    }));
  }, []);

  const updatePrayerAlarm = useCallback(
    (key: AlarmPrayerKey, patch: Partial<PrayerAlarmConfig>) => {
      setSettings((prev) => ({
        ...prev,
        prayers: {
          ...prev.prayers,
          [key]: {
            ...prev.prayers[key],
            ...patch,
          },
        },
      }));
    },
    []
  );

  const setSnoozeMinutes = useCallback((minutes: number) => {
    const clamped = Math.max(1, Math.min(30, Math.round(minutes)));
    setSettings((prev) => ({
      ...prev,
      snoozeMinutes: clamped,
    }));
  }, []);

  const togglePreview = useCallback(
    async (sound: AlarmSoundType) => {
      if (previewingSound === sound && isPlayingAudio) {
        stopAudio();
        return;
      }
      await playSound(sound, 'preview');
    },
    [isPlayingAudio, playSound, previewingSound, stopAudio]
  );

  const retryPlayActiveAlarm = useCallback(async () => {
    if (!activeAlarm) return;
    await playSound(activeAlarm.sound, 'alarm');
  }, [activeAlarm, playSound]);

  const snoozeActiveAlarm = useCallback(() => {
    if (!activeAlarm) return;
    stopAudio();
    const target = createSnoozeTarget(activeAlarm, Date.now(), settingsRef.current.snoozeMinutes);
    setSnoozedAlarm(target);
    setActiveAlarm(null);
    setFallbackNotice(null);
  }, [activeAlarm, stopAudio]);

  const dismissActiveAlarm = useCallback(() => {
    stopAudio();
    setActiveAlarm(null);
    setFallbackNotice(null);
  }, [stopAudio]);

  const cancelSnooze = useCallback(() => {
    setSnoozedAlarm(null);
  }, []);

  const triggerTestAlarm = useCallback(
    async (prayerKey: AlarmPrayerKey) => {
      const meta = ALARM_PRAYER_LIST.find((p) => p.key === prayerKey) ?? ALARM_PRAYER_LIST[1];
      const now = new Date();
      const prayers = calculatePrayerTimes(now, cityRef.current.lat, cityRef.current.lng, cityRef.current.tz);
      const config = settingsRef.current.prayers[meta.key];
      const event: ActiveAlarmEvent = {
        triggerId: `test:${meta.key}:${Date.now()}`,
        prayerKey: meta.key,
        prayerLabel: meta.label,
        arabicLabel: meta.arabicLabel,
        scheduledTime: prayers[meta.key],
        cityName: cityRef.current.name,
        tzLabel: cityRef.current.tzLabel,
        sound: config?.sound ?? meta.defaultSound,
        isTest: true,
      };
      await fireAlarmEvent(event, 'test');
    },
    [fireAlarmEvent]
  );

  const requestNotificationPermission = useCallback(async (): Promise<BrowserNotificationState> => {
    if (isNativeApp) {
      const res = await syncNativeAdzanAlarms(cityRef.current, settingsRef.current, true);
      setNativeScheduledCount(res.scheduledCount);
      const mapped: BrowserNotificationState =
        res.permission === 'granted'
          ? 'granted'
          : res.permission === 'denied'
            ? 'denied'
            : 'default';
      setNotificationPermission(mapped);
      if (mapped === 'granted') {
        setSettings((prev) => ({ ...prev, browserNotifications: true }));
      }
      return mapped;
    }

    const current = getBrowserNotificationState();
    if (current === 'unsupported') {
      setNotificationPermission('unsupported');
      return 'unsupported';
    }
    try {
      const result = await Notification.requestPermission();
      setNotificationPermission(result);
      if (result === 'granted') {
        setSettings((prev) => ({ ...prev, browserNotifications: true }));
      }
      return result;
    } catch {
      const latest = getBrowserNotificationState();
      setNotificationPermission(latest);
      return latest;
    }
  }, []);

  const toggleBrowserNotifications = useCallback(async () => {
    if (settingsRef.current.browserNotifications) {
      setSettings((prev) => ({ ...prev, browserNotifications: false }));
      return;
    }
    const perm = getBrowserNotificationState();
    if (perm === 'granted') {
      setNotificationPermission('granted');
      setSettings((prev) => ({ ...prev, browserNotifications: true }));
      return;
    }
    if (perm === 'default') {
      await requestNotificationPermission();
      return;
    }
    setNotificationPermission(perm);
  }, [requestNotificationPermission]);

  const enabledCount = useMemo(() => countEnabledAlarms(settings), [settings]);

  return {
    settings,
    city,
    setCity,
    enabledCount,
    activeAlarm,
    snoozedAlarm,
    isPlayingAudio,
    previewingSound,
    loadingSound,
    audioUnlocked,
    autoplayBlocked,
    fallbackNotice,
    notificationPermission,
    isNativeApp,
    nativeScheduledCount,
    toggleMasterEnabled,
    updatePrayerAlarm,
    setSnoozeMinutes,
    unlockAudio,
    togglePreview,
    stopAudio,
    retryPlayActiveAlarm,
    snoozeActiveAlarm,
    dismissActiveAlarm,
    cancelSnooze,
    triggerTestAlarm,
    requestNotificationPermission,
    toggleBrowserNotifications,
  };
}
