import test from 'node:test';
import assert from 'node:assert/strict';
import { CITY_PRESETS, calculatePrayerTimes } from '../data/hijriJawa';
import {
  ALARM_SOUND_MAP,
  checkAlarmTrigger,
  countEnabledAlarms,
  createDefaultAlarmSettings,
  createSnoozeTarget,
  makeTriggerId,
  sanitizeAlarmSettings,
} from './adzanAlarm';

test('default alarm mapping assigns attached tarhim, subuh, and standard adzan assets', () => {
  const defaults = createDefaultAlarmSettings();

  assert.equal(defaults.masterEnabled, true);
  assert.equal(defaults.prayers.imsak.sound, 'tarhim');
  assert.equal(defaults.prayers.subuh.sound, 'adzan-subuh');
  assert.equal(defaults.prayers.dzuhur.sound, 'adzan-default');
  assert.equal(defaults.prayers.ashar.sound, 'adzan-default');
  assert.equal(defaults.prayers.maghrib.sound, 'adzan-default');
  assert.equal(defaults.prayers.isya.sound, 'adzan-default');

  assert.equal(ALARM_SOUND_MAP.tarhim.src, '/assets/aistudio/tarhim-imsak_e59ce6ad.mpeg');
  assert.equal(ALARM_SOUND_MAP['adzan-subuh'].src, '/assets/aistudio/adzan-subuh_958774bc.mpeg');
  assert.equal(ALARM_SOUND_MAP['adzan-default'].src, '/assets/aistudio/adzan-default_126c4673.mpeg');
  assert.equal(countEnabledAlarms(defaults), 6);
});

test('checkAlarmTrigger fires on exact prayer minute and prevents duplicate firing in same minute', () => {
  const city = CITY_PRESETS[0]; // Tanjungkerta, Indramayu
  const sampleDay = new Date(2026, 11, 16, 0, 0, 0);
  const prayers = calculatePrayerTimes(sampleDay, city.lat, city.lng, city.tz);
  const [subuhH, subuhM] = prayers.subuh.split(':').map(Number);
  const exactSubuh = new Date(2026, 11, 16, subuhH, subuhM, 12);

  const settings = createDefaultAlarmSettings();
  const firstMatch = checkAlarmTrigger({
    now: exactSubuh,
    city,
    settings,
    triggeredIds: [],
    snoozedAlarm: null,
  });

  assert.ok(firstMatch, 'should trigger at exact Subuh time');
  assert.equal(firstMatch.source, 'schedule');
  assert.equal(firstMatch.event.prayerKey, 'subuh');
  assert.equal(firstMatch.event.sound, 'adzan-subuh');
  assert.equal(firstMatch.event.scheduledTime, prayers.subuh);

  // Calling again 15 seconds later in the same minute with the triggerId recorded must NOT re-fire
  const laterSameMinute = new Date(2026, 11, 16, subuhH, subuhM, 45);
  const duplicateMatch = checkAlarmTrigger({
    now: laterSameMinute,
    city,
    settings,
    triggeredIds: [firstMatch.event.triggerId],
    snoozedAlarm: null,
  });
  assert.equal(duplicateMatch, null);
});

test('checkAlarmTrigger respects per-prayer toggle and master toggle', () => {
  const city = CITY_PRESETS[0];
  const sampleDay = new Date(2026, 11, 16, 0, 0, 0);
  const prayers = calculatePrayerTimes(sampleDay, city.lat, city.lng, city.tz);
  const [maghribH, maghribM] = prayers.maghrib.split(':').map(Number);
  const exactMaghrib = new Date(2026, 11, 16, maghribH, maghribM, 0);

  const settings = createDefaultAlarmSettings();
  settings.prayers.maghrib.enabled = false;

  const skippedPerPrayer = checkAlarmTrigger({
    now: exactMaghrib,
    city,
    settings,
    triggeredIds: [],
    snoozedAlarm: null,
  });
  assert.equal(skippedPerPrayer, null);

  settings.prayers.maghrib.enabled = true;
  settings.masterEnabled = false;
  const skippedMaster = checkAlarmTrigger({
    now: exactMaghrib,
    city,
    settings,
    triggeredIds: [],
    snoozedAlarm: null,
  });
  assert.equal(skippedMaster, null);
  assert.equal(countEnabledAlarms(settings), 0);
});

test('snooze target schedules cleanly and triggers once due even after scheduled minute passes', () => {
  const city = CITY_PRESETS[0];
  const baseMs = new Date(2026, 11, 16, 12, 0, 0).getTime();
  const activeEvent = {
    triggerId: makeTriggerId(new Date(baseMs), 'dzuhur', '11:55'),
    prayerKey: 'dzuhur' as const,
    prayerLabel: 'Dzuhur',
    arabicLabel: 'الظهر',
    scheduledTime: '11:55',
    cityName: city.name,
    tzLabel: city.tzLabel,
    sound: 'adzan-default' as const,
  };

  const snoozed = createSnoozeTarget(activeEvent, baseMs, 5);
  assert.equal(snoozed.fireAtMs, baseMs + 5 * 60_000);
  assert.equal(snoozed.alarm.isSnooze, true);

  // Before snooze due
  const beforeDue = checkAlarmTrigger({
    now: new Date(baseMs + 4 * 60_000),
    city,
    settings: createDefaultAlarmSettings(),
    triggeredIds: [activeEvent.triggerId],
    snoozedAlarm: snoozed,
  });
  assert.equal(beforeDue, null);

  // At snooze due
  const atDue = checkAlarmTrigger({
    now: new Date(baseMs + 5 * 60_000),
    city,
    settings: createDefaultAlarmSettings(),
    triggeredIds: [activeEvent.triggerId],
    snoozedAlarm: snoozed,
  });
  assert.ok(atDue);
  assert.equal(atDue.source, 'snooze');
  assert.equal(atDue.event.prayerKey, 'dzuhur');
  assert.equal(atDue.event.isSnooze, true);
});

test('sanitizeAlarmSettings safely recovers partial or corrupted localStorage data', () => {
  const cleaned = sanitizeAlarmSettings({
    masterEnabled: false,
    snoozeMinutes: 999, // invalid -> fallback to default 5
    prayers: {
      subuh: { enabled: false, sound: 'invalid-sound' },
      imsak: { enabled: true, sound: 'chime' },
    },
  });

  assert.equal(cleaned.masterEnabled, false);
  assert.equal(cleaned.snoozeMinutes, 5);
  assert.equal(cleaned.prayers.subuh.enabled, false);
  assert.equal(cleaned.prayers.subuh.sound, 'adzan-subuh');
  assert.equal(cleaned.prayers.imsak.sound, 'chime');
  assert.equal(cleaned.prayers.maghrib.sound, 'adzan-default');
});
