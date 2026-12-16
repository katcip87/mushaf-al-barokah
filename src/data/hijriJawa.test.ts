import test from 'node:test';
import assert from 'node:assert/strict';
import { CITY_PRESETS, getMonthlyPrayerSchedule } from './hijriJawa';

const indramayu = CITY_PRESETS[0];

test('getMonthlyPrayerSchedule returns accurate day counts for 28, 29, 30, and 31-day Gregorian months', () => {
  const feb2026 = getMonthlyPrayerSchedule(2026, 1, indramayu.lat, indramayu.lng, indramayu.tz);
  const feb2024 = getMonthlyPrayerSchedule(2024, 1, indramayu.lat, indramayu.lng, indramayu.tz);
  const apr2026 = getMonthlyPrayerSchedule(2026, 3, indramayu.lat, indramayu.lng, indramayu.tz);
  const dec2026 = getMonthlyPrayerSchedule(2026, 11, indramayu.lat, indramayu.lng, indramayu.tz);

  assert.equal(feb2026.length, 28);
  assert.equal(feb2024.length, 29);
  assert.equal(apr2026.length, 30);
  assert.equal(dec2026.length, 31);
  assert.equal(dec2026[0].day, 1);
  assert.equal(dec2026[30].day, 31);
});

test('every day in the monthly prayer schedule has valid strictly increasing prayer times', () => {
  const dec2026 = getMonthlyPrayerSchedule(2026, 11, indramayu.lat, indramayu.lng, indramayu.tz);
  const timePattern = /^\d{2}:\d{2}$/;

  for (const row of dec2026) {
    const mins = row.prayers.minutesMap;
    assert.equal(mins.length, 8);
    for (let i = 0; i < mins.length; i++) {
      assert.match(mins[i].time, timePattern);
      if (i > 0) {
        assert.ok(
          mins[i].minutes > mins[i - 1].minutes,
          `Expected ${mins[i].key} (${mins[i].minutes}) > ${mins[i - 1].key} (${mins[i - 1].minutes}) on day ${row.day}`
        );
      }
    }
  }
});

test('weekday labels and Friday/Sunday flags match real Gregorian calendar dates', () => {
  // 16 December 2026 is Wednesday (Rabu); 18 Dec is Friday (Jumat); 20 Dec is Sunday (Ahad)
  const dec2026 = getMonthlyPrayerSchedule(2026, 11, indramayu.lat, indramayu.lng, indramayu.tz);
  assert.equal(dec2026[15].dayName, 'Rabu');
  assert.equal(dec2026[15].isFriday, false);
  assert.equal(dec2026[15].isSunday, false);

  assert.equal(dec2026[17].dayName, 'Jumat');
  assert.equal(dec2026[17].isFriday, true);
  assert.equal(dec2026[17].isSunday, false);

  assert.equal(dec2026[19].dayName, 'Ahad');
  assert.equal(dec2026[19].isSunday, true);
  assert.equal(dec2026[19].isFriday, false);
});
