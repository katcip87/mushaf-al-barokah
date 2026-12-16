import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Crosshair,
  MapPin,
} from 'lucide-react';
import {
  BULAN_MASEHI,
  calculatePrayerTimes,
  CITY_PRESETS,
  CityPreset,
  getMonthlyPrayerSchedule,
  gregorianToHijri,
  HARI_INDONESIA,
} from '../data/hijriJawa';
import { UseAdzanAlarmResult } from '../hooks/useAdzanAlarm';
import { AdzanAlarmSettings } from './AdzanAlarmSettings';

const STORAGE_CITY = 'albarokah_prayer_city';
const STORAGE_HIJRI_OFFSET = 'albarokah_hijri_offset';

interface KalenderViewProps {
  alarm?: UseAdzanAlarmResult;
}

export const KalenderView: React.FC<KalenderViewProps> = ({ alarm }) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [viewYear, setViewYear] = useState(() => new Date().getFullYear());
  const [viewMonth, setViewMonth] = useState(() => new Date().getMonth());
  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  });

  const [localCity, setLocalCity] = useState<CityPreset>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CITY);
      if (saved) return JSON.parse(saved) as CityPreset;
    } catch {
      // ignore
    }
    return CITY_PRESETS[0]; // Tanjungkerta, Indramayu
  });

  const city = alarm ? alarm.city : localCity;
  const setCity = (nextCity: CityPreset) => {
    if (alarm) {
      alarm.setCity(nextCity);
    } else {
      setLocalCity(nextCity);
      localStorage.setItem(STORAGE_CITY, JSON.stringify(nextCity));
    }
  };

  const [hijriOffset, setHijriOffset] = useState<number>(() => {
    const saved = parseInt(localStorage.getItem(STORAGE_HIJRI_OFFSET) || '0', 10);
    return Number.isFinite(saved) && saved >= -2 && saved <= 2 ? saved : 0;
  });

  const [gpsStatus, setGpsStatus] = useState<string>('');

  // Update clock every 15 seconds for accurate next prayer countdown
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_HIJRI_OFFSET, String(hijriOffset));
  }, [hijriOffset]);

  const handleUseGPS = () => {
    if (!navigator.geolocation) {
      setGpsStatus('GPS tidak didukung di perangkat ini.');
      return;
    }
    setGpsStatus('Mencari lokasi...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const tzOffset = -Math.round(new Date().getTimezoneOffset() / 60);
        const tzLabel = tzOffset === 8 ? 'WITA' : tzOffset === 9 ? 'WIT' : 'WIB';
        setCity({
          id: 'gps',
          name: `Lokasi Anda (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          tz: tzOffset,
          tzLabel,
        });
        setGpsStatus('Lokasi GPS diterapkan.');
        setTimeout(() => setGpsStatus(''), 3000);
      },
      () => {
        setGpsStatus('Izin lokasi ditolak.');
        setTimeout(() => setGpsStatus(''), 3000);
      },
      { timeout: 8000 }
    );
  };

  const todayDate = useMemo(
    () => new Date(now.getFullYear(), now.getMonth(), now.getDate()),
    [now.getFullYear(), now.getMonth(), now.getDate()]
  );

  const selectedHijri = useMemo(
    () => gregorianToHijri(selectedDate, hijriOffset),
    [selectedDate, hijriOffset]
  );

  const selectedPrayers = useMemo(
    () => calculatePrayerTimes(selectedDate, city.lat, city.lng, city.tz),
    [selectedDate, city]
  );

  const monthlyPrayers = useMemo(
    () => getMonthlyPrayerSchedule(viewYear, viewMonth, city.lat, city.lng, city.tz),
    [viewYear, viewMonth, city]
  );

  // Next prayer countdown relative to current live time
  const nextPrayerInfo = useMemo(() => {
    const todayPrayers = calculatePrayerTimes(todayDate, city.lat, city.lng, city.tz);
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const wajibKeys = ['subuh', 'dzuhur', 'ashar', 'maghrib', 'isya'];
    const candidates = todayPrayers.minutesMap.filter((p) => wajibKeys.includes(p.key));
    const upcoming = candidates.find((p) => p.minutes > nowMinutes);

    if (upcoming) {
      const diff = upcoming.minutes - nowMinutes;
      const h = Math.floor(diff / 60);
      const m = diff % 60;
      return {
        key: upcoming.key,
        label: upcoming.label,
        time: upcoming.time,
        countdown: h > 0 ? `${h} jam ${m} menit lagi` : `${m} menit lagi`,
      };
    }

    const subuhTomorrow = candidates[0];
    const diff = 1440 - nowMinutes + subuhTomorrow.minutes;
    const h = Math.floor(diff / 60);
    const m = diff % 60;
    return {
      key: 'subuh',
      label: 'Subuh (Besok)',
      time: subuhTomorrow.time,
      countdown: `${h} jam ${m} menit lagi`,
    };
  }, [todayDate, now, city]);

  // Build calendar cells for viewYear/viewMonth
  const calendarData = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstDay.getDay(); // 0 = Ahad
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells: {
      date: Date;
      inCurrentMonth: boolean;
      hijri: ReturnType<typeof gregorianToHijri>;
    }[] = [];

    // Leading days from previous month
    for (let i = startWeekday - 1; i >= 0; i--) {
      const d = new Date(viewYear, viewMonth, -i);
      cells.push({ date: d, inCurrentMonth: false, hijri: gregorianToHijri(d, hijriOffset) });
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(viewYear, viewMonth, day);
      cells.push({ date: d, inCurrentMonth: true, hijri: gregorianToHijri(d, hijriOffset) });
    }

    // Trailing days to complete grid rows
    const remainder = cells.length % 7;
    if (remainder !== 0) {
      const needed = 7 - remainder;
      for (let i = 1; i <= needed; i++) {
        const d = new Date(viewYear, viewMonth + 1, i);
        cells.push({ date: d, inCurrentMonth: false, hijri: gregorianToHijri(d, hijriOffset) });
      }
    }

    const firstHijri = gregorianToHijri(new Date(viewYear, viewMonth, 1), hijriOffset);
    const lastHijri = gregorianToHijri(new Date(viewYear, viewMonth, daysInMonth), hijriOffset);

    const hijriRange =
      firstHijri.month === lastHijri.month
        ? `${firstHijri.monthHijriName} ${firstHijri.year} H`
        : `${firstHijri.monthHijriName} – ${lastHijri.monthHijriName} ${lastHijri.year} H`;

    const jawaRange =
      firstHijri.month === lastHijri.month
        ? `Bulan ${firstHijri.monthJawaName}`
        : `Bulan ${firstHijri.monthJawaName} – ${lastHijri.monthJawaName}`;

    return { cells, hijriRange, jawaRange };
  }, [viewYear, viewMonth, hijriOffset]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    const t = new Date();
    setViewYear(t.getFullYear());
    setViewMonth(t.getMonth());
    setSelectedDate(new Date(t.getFullYear(), t.getMonth(), t.getDate()));
  };

  const isSameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  return (
    <div className="h-full overflow-y-auto animate-view-in">
      <div className="max-w-6xl mx-auto p-3 sm:p-5 space-y-5 pb-10">
        {/* Top Hero: Selected Day Hijriah + Jawa + Live Next Prayer */}
        <section className="rounded-2xl bg-gradient-to-br from-[#0f3f22] via-[#14532d] to-[#166534] text-white p-5 sm:p-6 shadow-md">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-medium text-emerald-200">
                {selectedHijri.dayName} {selectedHijri.pasaran}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-balance">
                {selectedHijri.day} {selectedHijri.monthHijriName} {selectedHijri.year} H
              </h2>
              <div className="text-xs sm:text-sm text-emerald-100/90">
                Bulan Jawa: <strong>{selectedHijri.monthJawaName}</strong> · Pasaran:{' '}
                <strong>{selectedHijri.pasaran}</strong>
              </div>
            </div>

            <div className="rounded-xl bg-black/20 px-4 py-3 flex items-center gap-3.5 shrink-0">
              <Clock className="w-5 h-5 text-emerald-300 shrink-0" />
              <div>
                <div className="text-[11px] text-emerald-200">
                  Menuju {nextPrayerInfo.label} ({city.name.split(',')[0]})
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-extrabold tabular-nums">
                    {nextPrayerInfo.time} {city.tzLabel}
                  </span>
                  <span className="text-[11px] text-emerald-200/90">
                    {nextPrayerInfo.countdown}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Prayer Times Strip + Location Controls */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-emerald-950 dark:text-emerald-200">
                Jadwal Sholat Akurat ({selectedHijri.day} {selectedHijri.monthHijriName})
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Standar Kemenag RI (Subuh -20°, Isya -18°, ihtiyat +2 menit)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex items-center">
                <MapPin className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 absolute left-2.5 pointer-events-none" />
                <select
                  value={city.id}
                  onChange={(e) => {
                    const found = CITY_PRESETS.find((c) => c.id === e.target.value);
                    if (found) setCity(found);
                  }}
                  className="pl-7 pr-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  aria-label="Pilih kota jadwal sholat"
                >
                  {city.id === 'gps' && <option value="gps">{city.name}</option>}
                  {CITY_PRESETS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.tzLabel})
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={handleUseGPS}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-emerald-700 dark:border-emerald-500 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 cursor-pointer whitespace-nowrap"
              >
                <Crosshair className="w-3.5 h-3.5" />
                <span>GPS</span>
              </button>
              {gpsStatus && (
                <span className="text-[11px] text-emerald-700 dark:text-emerald-400">
                  {gpsStatus}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {selectedPrayers.minutesMap.map((p) => {
              const isNext = isSameDay(selectedDate, todayDate) && p.key === nextPrayerInfo.key;
              return (
                <div
                  key={p.key}
                  className={`rounded-xl p-2.5 text-center border transition-colors ${
                    isNext
                      ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200/80 dark:border-slate-700/80 text-slate-900 dark:text-slate-100'
                  }`}
                >
                  <div
                    className={`text-[11px] font-medium ${
                      isNext ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {p.label}
                  </div>
                  <div className="text-sm sm:text-base font-bold tabular-nums mt-0.5">
                    {p.time}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Alarm Adzan & Pengingat Waktu Sholat */}
        {alarm && <AdzanAlarmSettings alarm={alarm} />}

        {/* Full Month Hijriah + Jawa Calendar Grid */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                {calendarData.hijriRange}
              </h3>
              <p className="text-xs text-emerald-800 dark:text-emerald-400 font-medium">
                {calendarData.jawaRange}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400 mr-1">
                <span>Koreksi H:</span>
                <select
                  value={hijriOffset}
                  onChange={(e) => setHijriOffset(parseInt(e.target.value, 10))}
                  className="px-1.5 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-[11px] font-semibold tabular-nums"
                  aria-label="Koreksi tanggal Hijriah"
                >
                  <option value={-2}>-2 hari</option>
                  <option value={-1}>-1 hari</option>
                  <option value={0}>0</option>
                  <option value={1}>+1 hari</option>
                  <option value={2}>+2 hari</option>
                </select>
              </div>
              <button
                type="button"
                onClick={goToday}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Hari Ini
              </button>
              <button
                type="button"
                onClick={goPrevMonth}
                className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Bulan sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNextMonth}
                className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Bulan berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5 text-center">
            {HARI_INDONESIA.map((h, idx) => (
              <div
                key={h}
                className={`py-1.5 text-[11px] sm:text-xs font-bold ${
                  idx === 0
                    ? 'text-red-600 dark:text-red-400'
                    : idx === 5
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {h.slice(0, 3)}
                <span className="hidden sm:inline">{h.slice(3)}</span>
              </div>
            ))}
          </div>

          {/* Calendar Cells with Pasaran Jawa underneath each date */}
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
            {calendarData.cells.map((cell, idx) => {
              const isToday = isSameDay(cell.date, todayDate);
              const isSelected = isSameDay(cell.date, selectedDate);
              const isSunday = cell.date.getDay() === 0;
              const isFriday = cell.date.getDay() === 5;
              const isFirstHijri = cell.hijri.day === 1;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSelectedDate(cell.date);
                    if (!cell.inCurrentMonth) {
                      setViewYear(cell.date.getFullYear());
                      setViewMonth(cell.date.getMonth());
                    }
                  }}
                  className={`min-h-[60px] sm:min-h-[76px] rounded-xl p-1 sm:p-2 border flex flex-col justify-between text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
                      : isToday
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-600 text-slate-900 dark:text-slate-100'
                        : cell.inCurrentMonth
                          ? 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 text-slate-900 dark:text-slate-100'
                          : 'bg-slate-50/70 dark:bg-slate-950/50 border-slate-100 dark:border-slate-800/40 text-slate-400 dark:text-slate-600'
                  }`}
                >
                  <div className="w-full flex items-start justify-between gap-0.5">
                    <span
                      className={`text-sm sm:text-base font-bold tabular-nums leading-none ${
                        isSelected
                          ? 'text-white'
                          : isFirstHijri
                            ? 'text-amber-700 dark:text-amber-400'
                            : cell.inCurrentMonth && isSunday
                              ? 'text-red-600 dark:text-red-400'
                              : cell.inCurrentMonth && isFriday
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : ''
                      }`}
                    >
                      {cell.hijri.day}
                    </span>
                    {isFirstHijri && (
                      <span
                        className={`text-[8.5px] sm:text-[9.5px] font-bold truncate leading-none pt-0.5 ${
                          isSelected ? 'text-amber-200' : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {cell.hijri.monthJawaName}
                      </span>
                    )}
                  </div>

                  {/* Pasaran Jawa directly below Hijri date */}
                  <div className="w-full mt-auto pt-1">
                    <div
                      className={`text-[9.5px] sm:text-[11px] font-medium truncate leading-tight ${
                        isSelected
                          ? 'text-emerald-100'
                          : cell.inCurrentMonth
                            ? 'text-slate-600 dark:text-slate-400'
                            : 'text-slate-400 dark:text-slate-600'
                      }`}
                    >
                      {cell.hijri.pasaran}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Jadwal Sholat Satu Bulan Penuh (Masehi) */}
        <section
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4"
          aria-label="Jadwal Sholat Bulanan Masehi"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-emerald-950 dark:text-emerald-200">
                Jadwal Sholat Bulanan · {BULAN_MASEHI[viewMonth]} {viewYear}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {city.name} ({city.tzLabel}) · Kalender Masehi ({monthlyPrayers.length} hari) · Standar Kemenag RI
              </p>
            </div>

            <div className="flex items-center gap-1.5 self-start sm:self-auto">
              <select
                value={viewMonth}
                onChange={(e) => setViewMonth(parseInt(e.target.value, 10))}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                aria-label="Pilih bulan Masehi jadwal sholat"
              >
                {BULAN_MASEHI.map((name, idx) => (
                  <option key={name} value={idx}>
                    {name} {viewYear}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={goPrevMonth}
                className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Bulan Masehi sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNextMonth}
                className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Bulan Masehi berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="max-h-[540px] sm:max-h-[620px] overflow-auto -mx-4 sm:mx-0 border-y sm:border border-slate-200 dark:border-slate-800 sm:rounded-xl">
            <table className="w-full min-w-[600px] border-collapse text-xs">
              <thead>
                <tr className="bg-emerald-900 text-white">
                  <th
                    scope="col"
                    className="sticky top-0 left-0 z-30 bg-emerald-900 text-left font-bold px-3 py-2.5 whitespace-nowrap border-b border-emerald-950"
                  >
                    Tanggal ({BULAN_MASEHI[viewMonth].slice(0, 3)})
                  </th>
                  <th scope="col" className="sticky top-0 z-20 bg-emerald-900 px-2 py-2.5 text-center font-semibold border-b border-emerald-950">Imsak</th>
                  <th scope="col" className="sticky top-0 z-20 bg-emerald-900 px-2 py-2.5 text-center font-semibold border-b border-emerald-950">Subuh</th>
                  <th scope="col" className="sticky top-0 z-20 bg-emerald-900 px-2 py-2.5 text-center font-semibold border-b border-emerald-950">Terbit</th>
                  <th scope="col" className="sticky top-0 z-20 bg-emerald-900 px-2 py-2.5 text-center font-semibold border-b border-emerald-950">Dhuha</th>
                  <th scope="col" className="sticky top-0 z-20 bg-emerald-900 px-2 py-2.5 text-center font-semibold border-b border-emerald-950">Dzuhur</th>
                  <th scope="col" className="sticky top-0 z-20 bg-emerald-900 px-2 py-2.5 text-center font-semibold border-b border-emerald-950">Ashar</th>
                  <th scope="col" className="sticky top-0 z-20 bg-emerald-900 px-2 py-2.5 text-center font-semibold border-b border-emerald-950">Maghrib</th>
                  <th scope="col" className="sticky top-0 z-20 bg-emerald-900 px-2 py-2.5 text-center font-semibold border-b border-emerald-950">Isya</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                {monthlyPrayers.map((row) => {
                  const isToday = isSameDay(row.date, todayDate);
                  const isSelected = isSameDay(row.date, selectedDate);
                  const rowBg = isSelected
                    ? 'bg-emerald-100/90 dark:bg-emerald-900/50'
                    : isToday
                      ? 'bg-emerald-50/80 dark:bg-emerald-950/50'
                      : row.day % 2 === 0
                        ? 'bg-slate-50/70 dark:bg-slate-800/30'
                        : 'bg-white dark:bg-slate-900';

                  const stickyBg = isSelected
                    ? 'bg-emerald-100 dark:bg-emerald-900'
                    : isToday
                      ? 'bg-emerald-50 dark:bg-emerald-950'
                      : row.day % 2 === 0
                        ? 'bg-slate-50 dark:bg-slate-800'
                        : 'bg-white dark:bg-slate-900';

                  return (
                    <tr
                      key={row.day}
                      onClick={() => setSelectedDate(row.date)}
                      className={`${rowBg} hover:bg-emerald-50/90 dark:hover:bg-emerald-950/60 transition-colors cursor-pointer`}
                    >
                      <td
                        className={`sticky left-0 z-10 px-3 py-2 whitespace-nowrap border-r border-slate-200/70 dark:border-slate-800 ${stickyBg}`}
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedDate(row.date);
                          }}
                          className="inline-flex items-center gap-1.5 text-left cursor-pointer focus:outline-none"
                          aria-label={`Pilih tanggal ${row.day} ${BULAN_MASEHI[viewMonth]} ${viewYear}`}
                        >
                          <span
                            className={`inline-block w-5 text-right font-bold tabular-nums ${
                              isSelected || isToday
                                ? 'text-emerald-800 dark:text-emerald-300'
                                : row.isSunday
                                  ? 'text-red-600 dark:text-red-400'
                                  : row.isFriday
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {row.day}
                          </span>
                          <span
                            className={`text-[11px] font-medium ${
                              row.isSunday
                                ? 'text-red-600/90 dark:text-red-400'
                                : row.isFriday
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {row.dayShort}
                          </span>
                          {isToday && (
                            <span className="ml-0.5 px-1.5 py-0.5 rounded bg-emerald-700 text-white text-[9.5px] font-bold leading-none">
                              Hari ini
                            </span>
                          )}
                        </button>
                      </td>
                      <td className="px-2.5 py-2 text-center tabular-nums text-slate-600 dark:text-slate-400">
                        {row.prayers.imsak}
                      </td>
                      <td className="px-2.5 py-2 text-center tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                        {row.prayers.subuh}
                      </td>
                      <td className="px-2.5 py-2 text-center tabular-nums text-slate-600 dark:text-slate-400">
                        {row.prayers.terbit}
                      </td>
                      <td className="px-2.5 py-2 text-center tabular-nums text-slate-600 dark:text-slate-400">
                        {row.prayers.dhuha}
                      </td>
                      <td className="px-2.5 py-2 text-center tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                        {row.prayers.dzuhur}
                      </td>
                      <td className="px-2.5 py-2 text-center tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                        {row.prayers.ashar}
                      </td>
                      <td className="px-2.5 py-2 text-center tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                        {row.prayers.maghrib}
                      </td>
                      <td className="px-2.5 py-2 text-center tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                        {row.prayers.isya}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
