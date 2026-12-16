export const PASARAN_JAWA = ['Legi', 'Pahing', 'Pon', 'Wage', 'Kliwon'] as const;
export type PasaranJawa = (typeof PASARAN_JAWA)[number];

export const HARI_INDONESIA = [
  'Ahad',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
] as const;

export const BULAN_MASEHI = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const;

export const BULAN_HIJRIAH = [
  'Muharram',
  'Safar',
  'Rabiul Awal',
  'Rabiul Akhir',
  'Jumadil Awal',
  'Jumadil Akhir',
  'Rajab',
  'Sya\'ban',
  'Ramadhan',
  'Syawwal',
  'Dzulqa\'dah',
  'Dzulhijjah',
] as const;

// Nama bulan Jawa/Sunda-Jawa akrab di Indramayu / Pantura Jawa
export const BULAN_JAWA = [
  'Sura',
  'Sapar',
  'Mulud',
  'Bakda Mulud',
  'Jumadil Awal',
  'Jumadil Akhir',
  'Rejeb',
  'Ruwah',
  'Pasa',
  'Sawal',
  'Kapit',
  'Haji',
] as const;

// Nama alternatif bulan Jawa klasik (Kraton/Besar)
export const BULAN_JAWA_ALT: Record<number, string> = {
  10: 'Syawwal',
  11: 'Sela / Dzulqa\'dah',
  12: 'Besar / Mulud Ageng',
};

/**
 * Menghitung Hari Pasaran Jawa secara akurat berdasarkan jangkar historis:
 * 17 Agustus 1945 = Jumat Legi (index 0).
 */
export function getPasaranJawa(date: Date): PasaranJawa {
  const utcTarget = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const utcAnchor = Date.UTC(1945, 7, 17); // 17 Agustus 1945 = Legi
  const diffDays = Math.round((utcTarget - utcAnchor) / 86400000);
  const idx = ((diffDays % 5) + 5) % 5;
  return PASARAN_JAWA[idx];
}

export interface HijriDateInfo {
  day: number;
  month: number; // 1..12
  year: number;
  monthHijriName: string;
  monthJawaName: string;
  pasaran: PasaranJawa;
  dayName: string;
}

/**
 * Konversi Masehi ke Hijriah menggunakan kalender Umm al-Qura (Intl)
 * dengan koreksi opsional (offset hari, default 0).
 */
export function gregorianToHijri(date: Date, dayOffset = 0): HijriDateInfo {
  const adjusted = new Date(date.getFullYear(), date.getMonth(), date.getDate() + dayOffset);

  let day = 1;
  let month = 1;
  let year = 1446;

  try {
    const formatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    });
    const parts = formatter.formatToParts(adjusted);
    for (const part of parts) {
      if (part.type === 'day') day = parseInt(part.value, 10);
      if (part.type === 'month') month = parseInt(part.value, 10);
      if (part.type === 'year') year = parseInt(part.value, 10);
    }
  } catch {
    // Fallback Julian / tabular Islamic calendar
    const jd =
      Math.floor(Date.UTC(adjusted.getFullYear(), adjusted.getMonth(), adjusted.getDate()) / 86400000) +
      2440588;
    const l = jd - 1948440 + 10632;
    const n = Math.floor((l - 1) / 10631);
    const l2 = l - 10631 * n + 354;
    const j =
      Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) +
      Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
    const l3 =
      l2 -
      Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
      Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
      29;
    month = Math.floor((24 * l3) / 709);
    day = l3 - Math.floor((709 * month) / 24);
    year = 30 * n + j - 30;
  }

  const safeMonth = Math.min(12, Math.max(1, month));
  return {
    day,
    month: safeMonth,
    year,
    monthHijriName: BULAN_HIJRIAH[safeMonth - 1],
    monthJawaName: BULAN_JAWA[safeMonth - 1],
    pasaran: getPasaranJawa(date),
    dayName: HARI_INDONESIA[date.getDay()],
  };
}

export interface CityPreset {
  id: string;
  name: string;
  lat: number;
  lng: number;
  tz: number; // UTC offset in hours
  tzLabel: string;
}

export const CITY_PRESETS: CityPreset[] = [
  { id: 'indramayu', name: 'Tanjungkerta, Indramayu', lat: -6.4625, lng: 108.0815, tz: 7, tzLabel: 'WIB' },
  { id: 'subang', name: 'Subang', lat: -6.5716, lng: 107.7587, tz: 7, tzLabel: 'WIB' },
  { id: 'cirebon', name: 'Cirebon', lat: -6.732, lng: 108.5523, tz: 7, tzLabel: 'WIB' },
  { id: 'bandung', name: 'Bandung', lat: -6.9175, lng: 107.6191, tz: 7, tzLabel: 'WIB' },
  { id: 'jakarta', name: 'Jakarta', lat: -6.2088, lng: 106.8456, tz: 7, tzLabel: 'WIB' },
  { id: 'semarang', name: 'Semarang', lat: -6.9667, lng: 110.4167, tz: 7, tzLabel: 'WIB' },
  { id: 'yogyakarta', name: 'Yogyakarta', lat: -7.7956, lng: 110.3695, tz: 7, tzLabel: 'WIB' },
  { id: 'surabaya', name: 'Surabaya', lat: -7.2575, lng: 112.7521, tz: 7, tzLabel: 'WIB' },
  { id: 'makassar', name: 'Makassar', lat: -5.1477, lng: 119.4327, tz: 8, tzLabel: 'WITA' },
  { id: 'jayapura', name: 'Jayapura', lat: -2.5337, lng: 140.7181, tz: 9, tzLabel: 'WIT' },
];

export interface PrayerTimesResult {
  imsak: string;
  subuh: string;
  terbit: string;
  dhuha: string;
  dzuhur: string;
  ashar: string;
  maghrib: string;
  isya: string;
  minutesMap: {
    key: string;
    label: string;
    time: string;
    minutes: number;
  }[];
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

function fixAngle(a: number): number {
  return a - 360 * Math.floor(a / 360);
}

function fixHour(h: number): number {
  return h - 24 * Math.floor(h / 24);
}

function formatMinutes(totalMinutes: number): string {
  const m = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const hh = Math.floor(m / 60);
  const mm = m % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

/**
 * Perhitungan Jadwal Sholat astronomis standar Kemenag RI:
 * - Subuh: sudut matahari -20°
 * - Isya: sudut matahari -18°
 * - Ashar: madzhab Syafi'i (panjang bayangan = 1 + tan|lat - decl|)
 * - Ihtiyat (pengaman): +2 menit
 */
export function calculatePrayerTimes(
  date: Date,
  lat: number,
  lng: number,
  tz: number
): PrayerTimesResult {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  const JD =
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    B -
    1524.5;

  const d = JD - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * d);
  const q = fixAngle(280.459 + 0.98564736 * d);
  const L = fixAngle(q + 1.915 * Math.sin(toRad(g)) + 0.02 * Math.sin(toRad(2 * g)));
  const e = 23.439 - 0.00000036 * d;

  const RA = toDeg(Math.atan2(Math.cos(toRad(e)) * Math.sin(toRad(L)), Math.cos(toRad(L)))) / 15;
  const eqT = q / 15 - fixHour(RA);
  const decl = toDeg(Math.asin(Math.sin(toRad(e)) * Math.sin(toRad(L))));

  const noonHours = 12 + tz - lng / 15 - eqT;

  const hourAngle = (angleDeg: number): number => {
    const cosH =
      (Math.sin(toRad(angleDeg)) - Math.sin(toRad(lat)) * Math.sin(toRad(decl))) /
      (Math.cos(toRad(lat)) * Math.cos(toRad(decl)));
    const clamped = Math.min(1, Math.max(-1, cosH));
    return toDeg(Math.acos(clamped)) / 15;
  };

  const asrAngle = (): number => {
    const t = Math.abs(lat - decl);
    const angle = toDeg(Math.atan(1 / (1 + Math.tan(toRad(t)))));
    return hourAngle(angle);
  };

  const ihtiyat = 2; // +2 menit standar Kemenag RI
  const fajrMin = (noonHours - hourAngle(-20)) * 60 + ihtiyat;
  const imsakMin = fajrMin - 10;
  const sunriseMin = (noonHours - hourAngle(-0.833)) * 60 - ihtiyat;
  const dhuhaMin = (noonHours - hourAngle(4.5)) * 60 + ihtiyat;
  const dhuhrMin = noonHours * 60 + ihtiyat;
  const asrMin = (noonHours + asrAngle()) * 60 + ihtiyat;
  const maghribMin = (noonHours + hourAngle(-0.833)) * 60 + ihtiyat;
  const ishaMin = (noonHours + hourAngle(-18)) * 60 + ihtiyat;

  const subuh = formatMinutes(fajrMin);
  const imsak = formatMinutes(imsakMin);
  const terbit = formatMinutes(sunriseMin);
  const dhuha = formatMinutes(dhuhaMin);
  const dzuhur = formatMinutes(dhuhrMin);
  const ashar = formatMinutes(asrMin);
  const maghrib = formatMinutes(maghribMin);
  const isya = formatMinutes(ishaMin);

  return {
    imsak,
    subuh,
    terbit,
    dhuha,
    dzuhur,
    ashar,
    maghrib,
    isya,
    minutesMap: [
      { key: 'imsak', label: 'Imsak', time: imsak, minutes: Math.round(imsakMin) },
      { key: 'subuh', label: 'Subuh', time: subuh, minutes: Math.round(fajrMin) },
      { key: 'terbit', label: 'Terbit', time: terbit, minutes: Math.round(sunriseMin) },
      { key: 'dhuha', label: 'Dhuha', time: dhuha, minutes: Math.round(dhuhaMin) },
      { key: 'dzuhur', label: 'Dzuhur', time: dzuhur, minutes: Math.round(dhuhrMin) },
      { key: 'ashar', label: 'Ashar', time: ashar, minutes: Math.round(asrMin) },
      { key: 'maghrib', label: 'Maghrib', time: maghrib, minutes: Math.round(maghribMin) },
      { key: 'isya', label: 'Isya', time: isya, minutes: Math.round(ishaMin) },
    ],
  };
}

export interface MonthlyPrayerRow {
  day: number;
  date: Date;
  dayName: string;
  dayShort: string;
  isFriday: boolean;
  isSunday: boolean;
  prayers: PrayerTimesResult;
}

/**
 * Menghasilkan daftar jadwal sholat harian selama satu bulan Masehi penuh.
 * @param year Tahun Masehi (misal 2026)
 * @param monthIndex Index bulan Masehi 0..11 (0 = Januari, 11 = Desember)
 */
export function getMonthlyPrayerSchedule(
  year: number,
  monthIndex: number,
  lat: number,
  lng: number,
  tz: number
): MonthlyPrayerRow[] {
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const rows: MonthlyPrayerRow[] = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, monthIndex, day);
    const weekday = date.getDay();
    const dayName = HARI_INDONESIA[weekday];
    rows.push({
      day,
      date,
      dayName,
      dayShort: dayName.slice(0, 3),
      isFriday: weekday === 5,
      isSunday: weekday === 0,
      prayers: calculatePrayerTimes(date, lat, lng, tz),
    });
  }

  return rows;
}

