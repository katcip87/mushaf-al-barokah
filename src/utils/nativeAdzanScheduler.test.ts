import test from 'node:test';
import assert from 'node:assert/strict';
import { CITY_PRESETS } from '../data/hijriJawa';
import { createDefaultAlarmSettings } from './adzanAlarm';
import {
  buildUpcomingNativePrayerNotifications,
  NATIVE_ADZAN_CHANNELS,
  NATIVE_ADZAN_ID_MAX,
  NATIVE_ADZAN_ID_MIN,
} from './nativeAdzanScheduler';

test('buildUpcomingNativePrayerNotifications plans 7 days of future exact alarms with raw MP3 sounds', () => {
  const city = CITY_PRESETS[0]; // Tanjungkerta, Indramayu
  const settings = createDefaultAlarmSettings();
  const earlyMorning = new Date(2026, 11, 16, 1, 0, 0); // 01:00 -> all 6 prayers today are in the future

  const planned = buildUpcomingNativePrayerNotifications({
    now: earlyMorning,
    city,
    settings,
    daysAhead: 7,
  });

  // 7 days * 6 prayers = 42 alarms
  assert.equal(planned.length, 42);

  // Verify sound & channel mapping on day 0
  const imsak = planned[0];
  const subuh = planned[1];
  const dzuhur = planned[2];

  assert.equal(imsak.prayerKey, 'imsak');
  assert.equal(imsak.sound, 'tarhim_imsak.mp3');
  assert.equal(imsak.channelId, NATIVE_ADZAN_CHANNELS.tarhim.id);
  assert.equal(imsak.allowWhileIdle, true);

  assert.equal(subuh.prayerKey, 'subuh');
  assert.equal(subuh.sound, 'adzan_subuh.mp3');
  assert.equal(subuh.channelId, NATIVE_ADZAN_CHANNELS['adzan-subuh'].id);

  assert.equal(dzuhur.prayerKey, 'dzuhur');
  assert.equal(dzuhur.sound, 'adzan_default.mp3');
  assert.equal(dzuhur.channelId, NATIVE_ADZAN_CHANNELS['adzan-default'].id);

  // Ensure every ID is unique and within reserved range
  const ids = new Set(planned.map((p) => p.id));
  assert.equal(ids.size, planned.length);
  for (const item of planned) {
    assert.ok(item.id >= NATIVE_ADZAN_ID_MIN && item.id <= NATIVE_ADZAN_ID_MAX);
    assert.ok(item.at.getTime() > earlyMorning.getTime());
  }
});

test('buildUpcomingNativePrayerNotifications skips past prayers today, disabled prayers, and master-off', () => {
  const city = CITY_PRESETS[0];
  const settings = createDefaultAlarmSettings();
  settings.prayers.imsak.enabled = false;
  settings.prayers.ashar.sound = 'silent';

  // At 12:30, Imsak, Subuh, Dzuhur today have already passed; only Ashar, Maghrib, Isya remain today
  const midday = new Date(2026, 11, 16, 12, 30, 0);
  const planned = buildUpcomingNativePrayerNotifications({
    now: midday,
    city,
    settings,
    daysAhead: 2,
  });

  // Day 0: 3 remaining (ashar, maghrib, isya); Day 1: 5 enabled (all except imsak) = 8 total
  assert.equal(planned.length, 8);
  assert.equal(planned[0].prayerKey, 'ashar');
  assert.equal(planned[0].sound, undefined);
  assert.equal(planned[0].channelId, NATIVE_ADZAN_CHANNELS.silent.id);

  // Master off yields zero notifications
  settings.masterEnabled = false;
  assert.equal(
    buildUpcomingNativePrayerNotifications({ now: midday, city, settings, daysAhead: 7 }).length,
    0
  );
});
