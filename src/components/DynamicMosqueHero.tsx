import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  Map as GoogleMap,
  MapMouseEvent,
} from '@vis.gl/react-google-maps';
import {
  Cloud,
  CloudDrizzle,
  CloudLightning,
  CloudRain,
  Crosshair,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { CITY_PRESETS } from '../data/hijriJawa';
import masjid3dBg from '../assets/images/masjid_3d_bg_1797411244944.jpg';

export type SkyPeriod = 'pagi' | 'siang' | 'sore' | 'malam';
export type WeatherMood = 'cerah' | 'berawan' | 'mendung' | 'gerimis' | 'hujan' | 'petir';

export interface LocalWeather {
  lat: number;
  lng: number;
  tempC: number;
  humidity: number;
  windKmh: number;
  conditionLabel: string;
  mood: WeatherMood;
  source: 'google' | 'open-meteo' | 'fallback';
  isDaytime?: boolean;
}

export interface WeatherCoords {
  lat: number;
  lng: number;
  label: string;
}

const STORAGE_LOC = 'albarokah_weather_loc';

function formatRegencyLabel(raw: string): string {
  const s = raw.trim();
  if (!s) return '';
  if (/^(kab\.?|kabupaten|kota)\b/i.test(s)) {
    return s.replace(/^kabupaten\s+/i, 'Kab. ');
  }
  return `Kab. ${s}`;
}

function formatVillageLabel(raw: string): string {
  const s = raw.trim();
  if (!s) return '';
  if (/^(desa|kel\.?|kelurahan)\b/i.test(s)) {
    return s.replace(/^kelurahan\s+/i, 'Kel. ');
  }
  return `Desa ${s}`;
}

/**
 * Mengambil nama Desa dan Kabupaten/Kota dari koordinat (reverse geocoding).
 * Mencoba Google Geocoding API terlebih dahulu, lalu fallback ke Nominatim (OSM).
 */
async function resolveVillageAndRegency(lat: number, lng: number): Promise<string> {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (apiKey) {
    try {
      const url = new URL('https://maps.googleapis.com/maps/api/geocode/json');
      url.searchParams.append('latlng', `${lat},${lng}`);
      url.searchParams.append('language', 'id');
      url.searchParams.append('key', apiKey);
      const res = await fetch(url.toString());
      if (res.ok) {
        const json = await res.json();
        const comps: Array<{ long_name: string; types: string[] }> =
          json?.results?.[0]?.address_components || [];
        let village = '';
        let regency = '';
        for (const c of comps) {
          if (!village && (c.types.includes('administrative_area_level_4') || c.types.includes('sublocality_level_1') || c.types.includes('neighborhood'))) {
            village = c.long_name;
          }
          if (!regency && (c.types.includes('administrative_area_level_2') || c.types.includes('locality'))) {
            regency = c.long_name;
          }
        }
        const parts = [
          village ? formatVillageLabel(village) : '',
          regency ? formatRegencyLabel(regency) : '',
        ].filter(Boolean);
        if (parts.length > 0) return parts.join(', ');
      }
    } catch {
      // Fallback ke Nominatim
    }
  }

  try {
    const omUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat.toFixed(5)}&lon=${lng.toFixed(5)}&zoom=14&addressdetails=1&accept-language=id`;
    const res = await fetch(omUrl);
    if (res.ok) {
      const data = await res.json();
      const addr = data?.address || {};
      const villageRaw =
        addr.village ||
        addr.hamlet ||
        addr.suburb ||
        addr.neighbourhood ||
        addr.quarter ||
        addr.town ||
        '';
      const regencyRaw =
        addr.county ||
        addr.regency ||
        addr.city ||
        addr.state_district ||
        addr.municipality ||
        '';
      const parts = [
        villageRaw ? formatVillageLabel(String(villageRaw)) : '',
        regencyRaw ? formatRegencyLabel(String(regencyRaw)) : '',
      ].filter(Boolean);
      if (parts.length > 0) return parts.join(', ');
    }
  } catch {
    // Fallback koordinat singkat
  }

  return `${lat.toFixed(3)}, ${lng.toFixed(3)}`;
}

function mapGoogleCondition(type: string, qpfMm: number): { mood: WeatherMood; label: string } {
  const t = (type || '').toUpperCase();
  if (t.includes('THUNDER') || t.includes('STORM')) {
    return { mood: 'petir', label: 'Hujan Petir' };
  }
  if (t.includes('HEAVY_RAIN') || qpfMm >= 4) {
    return { mood: 'hujan', label: 'Hujan Deras' };
  }
  if (t.includes('RAIN') || t.includes('SHOWER')) {
    return qpfMm > 0 && qpfMm < 1.2
      ? { mood: 'gerimis', label: 'Gerimis' }
      : { mood: 'hujan', label: 'Hujan' };
  }
  if (t.includes('DRIZZLE')) {
    return { mood: 'gerimis', label: 'Gerimis' };
  }
  if (t.includes('OVERCAST') || t.includes('FOG') || t.includes('MIST')) {
    return { mood: 'mendung', label: 'Mendung' };
  }
  if (t.includes('CLOUD')) {
    return { mood: 'berawan', label: 'Berawan' };
  }
  return { mood: 'cerah', label: 'Cerah' };
}

function mapWmoCode(code: number): { mood: WeatherMood; label: string } {
  if (code === 0 || code === 1) return { mood: 'cerah', label: 'Cerah' };
  if (code === 2) return { mood: 'berawan', label: 'Berawan' };
  if (code === 3 || code === 45 || code === 48) return { mood: 'mendung', label: 'Mendung' };
  if (code >= 51 && code <= 57) return { mood: 'gerimis', label: 'Gerimis' };
  if (code === 61 || code === 80) return { mood: 'gerimis', label: 'Gerimis' };
  if ((code >= 62 && code <= 67) || code === 81 || code === 82) {
    return { mood: 'hujan', label: 'Hujan Deras' };
  }
  if (code >= 95) return { mood: 'petir', label: 'Hujan Petir' };
  return { mood: 'berawan', label: 'Berawan' };
}

export function getSkyPeriodByHour(hour: number): SkyPeriod {
  if (hour >= 4 && hour < 7) return 'pagi';
  if (hour >= 7 && hour < 15) return 'siang';
  if (hour >= 15 && hour < 18) return 'sore';
  return 'malam';
}

async function fetchLiveWeather(lat: number, lng: number): Promise<LocalWeather> {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  // Primary: Google Maps Platform Weather API
  if (apiKey) {
    try {
      const url = new URL('https://weather.googleapis.com/v1/currentConditions:lookup');
      url.searchParams.append('key', apiKey);
      url.searchParams.append('location.latitude', String(lat));
      url.searchParams.append('location.longitude', String(lng));

      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: {
          'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
        },
      });

      if (res.status === 429) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      } else if (res.ok) {
        const json = await res.json();
        const condType = json?.weatherCondition?.type || 'CLEAR';
        const qpf = Number(json?.precipitation?.qpf?.quantity ?? 0);
        const mapped = mapGoogleCondition(condType, qpf);
        return {
          lat,
          lng,
          tempC: Math.round(Number(json?.temperature?.degrees ?? 28)),
          humidity: Math.round(Number(json?.relativeHumidity ?? 70)),
          windKmh: Math.round(Number(json?.wind?.speed?.value ?? 8)),
          conditionLabel: mapped.label,
          mood: mapped.mood,
          source: 'google',
          isDaytime: typeof json?.isDaytime === 'boolean' ? json.isDaytime : undefined,
        };
      }
    } catch {
      // Fallback below
    }
  }

  // Fallback: Open-Meteo (free, no key needed)
  try {
    const omUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lng.toFixed(4)}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day`;
    const res = await fetch(omUrl);
    if (res.ok) {
      const data = await res.json();
      const cur = data?.current;
      if (cur) {
        const mapped = mapWmoCode(Number(cur.weather_code ?? 0));
        return {
          lat,
          lng,
          tempC: Math.round(Number(cur.temperature_2m ?? 28)),
          humidity: Math.round(Number(cur.relative_humidity_2m ?? 70)),
          windKmh: Math.round(Number(cur.wind_speed_10m ?? 8)),
          conditionLabel: mapped.label,
          mood: mapped.mood,
          source: 'open-meteo',
          isDaytime: Number(cur.is_day) === 1,
        };
      }
    }
  } catch {
    // Fallback static
  }

  return {
    lat,
    lng,
    tempC: 28,
    humidity: 72,
    windKmh: 6,
    conditionLabel: 'Berawan',
    mood: 'berawan',
    source: 'fallback',
  };
}

export function useLocalWeather() {
  const defaultCity = CITY_PRESETS[0]; // Tanjungkerta, Indramayu
  const [coords, setCoords] = useState<WeatherCoords>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LOC);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      lat: defaultCity.lat,
      lng: defaultCity.lng,
      label: 'Desa Tanjungkerta, Kab. Indramayu',
    };
  });

  const [weather, setWeather] = useState<LocalWeather | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [hour, setHour] = useState(() => new Date().getHours());
  const lastFetchKeyRef = useRef<string>('');

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  useEffect(() => {
    const id = window.setInterval(() => setHour(new Date().getHours()), 60000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_LOC, JSON.stringify(coords));
  }, [coords]);

  const latKey = coords.lat.toFixed(3);
  const lngKey = coords.lng.toFixed(3);

  useEffect(() => {
    const key = `${latKey},${lngKey}`;
    if (lastFetchKeyRef.current === key) return;
    let cancelled = false;

    fetchLiveWeather(Number(latKey), Number(lngKey)).then((w) => {
      if (cancelled) return;
      lastFetchKeyRef.current = key;
      setWeather(w);
    });

    return () => {
      cancelled = true;
    };
  }, [latKey, lngKey]);

  const handleLocateMe = useCallback(() => {
    if (!navigator.geolocation) return;
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setCoords({ lat, lng, label: 'Mencari nama desa...' });
        const label = await resolveVillageAndRegency(lat, lng);
        setCoords({ lat, lng, label });
        setGpsLoading(false);
      },
      () => setGpsLoading(false),
      { timeout: 8000 }
    );
  }, []);

  const handleMapClick = useCallback(async (ev: MapMouseEvent) => {
    const ll = ev.detail?.latLng;
    if (!ll) return;
    setCoords({ lat: ll.lat, lng: ll.lng, label: 'Mencari nama desa...' });
    const label = await resolveVillageAndRegency(ll.lat, ll.lng);
    setCoords({ lat: ll.lat, lng: ll.lng, label });
  }, []);

  // Automatically upgrade old saved labels like "Kab. Indramayu" / "Titik Peta (...)" to Desa + Kab.
  useEffect(() => {
    if (
      coords.label === 'Kab. Indramayu' ||
      coords.label.startsWith('Titik Peta') ||
      coords.label.startsWith('Lokasi Anda')
    ) {
      let cancelled = false;
      resolveVillageAndRegency(coords.lat, coords.lng).then((resolved) => {
        if (cancelled) return;
        setCoords((prev) =>
          Math.abs(prev.lat - coords.lat) < 0.0005 && Math.abs(prev.lng - coords.lng) < 0.0005
            ? { ...prev, label: resolved }
            : prev
        );
      });
      return () => {
        cancelled = true;
      };
    }
  }, [coords.lat, coords.lng, coords.label]);

  const skyPeriod = useMemo(() => getSkyPeriodByHour(hour), [hour]);
  const mood: WeatherMood = weather?.mood || 'berawan';

  return {
    coords,
    setCoords,
    weather,
    skyPeriod,
    mood,
    gpsLoading,
    apiKey,
    handleLocateMe,
    handleMapClick,
  };
}

export const WeatherConditionIcon: React.FC<{ mood: WeatherMood; skyPeriod: SkyPeriod; className?: string }> = ({
  mood,
  skyPeriod,
  className = 'w-4 h-4',
}) => {
  if (mood === 'petir') return <CloudLightning className={`${className} text-amber-300`} />;
  if (mood === 'hujan') return <CloudRain className={`${className} text-sky-200`} />;
  if (mood === 'gerimis') return <CloudDrizzle className={`${className} text-sky-200`} />;
  if (mood === 'berawan' || mood === 'mendung') return <Cloud className={`${className} text-slate-200`} />;
  if (skyPeriod === 'malam') return <Moon className={`${className} text-amber-200`} />;
  return <Sun className={`${className} text-amber-300`} />;
};

const BG_STARS = [
  { top: '5%', left: '10%', size: 2, delay: '0s', dur: '3.8s' },
  { top: '8%', left: '28%', size: 1.5, delay: '1.1s', dur: '4.6s' },
  { top: '12%', left: '46%', size: 2, delay: '2.3s', dur: '4.1s' },
  { top: '6%', left: '64%', size: 1.5, delay: '0.5s', dur: '5.2s' },
  { top: '18%', left: '18%', size: 2.5, delay: '1.7s', dur: '4.4s' },
  { top: '22%', left: '36%', size: 1.5, delay: '0.8s', dur: '3.6s' },
  { top: '16%', left: '54%', size: 2, delay: '2.9s', dur: '5.0s' },
  { top: '26%', left: '8%', size: 2, delay: '1.4s', dur: '4.2s' },
  { top: '30%', left: '24%', size: 1.5, delay: '3.1s', dur: '4.9s' },
  { top: '32%', left: '72%', size: 2, delay: '0.3s', dur: '4.0s' },
  { top: '24%', left: '88%', size: 2.5, delay: '2.0s', dur: '4.7s' },
  { top: '38%', left: '14%', size: 1.5, delay: '1.9s', dur: '5.1s' },
  { top: '42%', left: '91%', size: 2, delay: '0.7s', dur: '3.9s' },
  { top: '11%', left: '90%', size: 1.5, delay: '2.4s', dur: '3.7s' },
  { top: '36%', left: '50%', size: 1.5, delay: '1.0s', dur: '4.9s' },
];

const RAIN_DROPS_LIGHT = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 3.8 + (i % 3) * 1.1) % 106}%`,
  delay: `${(i * 0.23) % 1.8}s`,
  dur: `${1.35 + (i % 4) * 0.2}s`,
}));

const RAIN_DROPS_HEAVY = Array.from({ length: 62 }, (_, i) => ({
  left: `${(i * 1.75 + (i % 5) * 0.6) % 108}%`,
  delay: `${(i * 0.11) % 1.1}s`,
  dur: `${0.75 + (i % 4) * 0.12}s`,
}));

export const WeatherMosqueBackdrop: React.FC<{
  mood: WeatherMood;
  skyPeriod: SkyPeriod;
}> = ({ mood, skyPeriod }) => {
  const isRaining = mood === 'gerimis' || mood === 'hujan' || mood === 'petir';
  const isHeavyRain = mood === 'hujan' || mood === 'petir';
  const isCloudy = mood === 'berawan' || mood === 'mendung' || isRaining;
  const isNightOrRain =
    skyPeriod === 'malam' || mood === 'petir' || mood === 'mendung' || isRaining;

  const skyGradient = useMemo(() => {
    if (mood === 'petir') {
      return 'linear-gradient(180deg, #0b1824 0%, #173042 42%, #132c36 68%, #071923 100%)';
    }
    if (isRaining || mood === 'mendung') {
      if (skyPeriod === 'malam') {
        return 'linear-gradient(180deg, #0d2130 0%, #1a3b4c 38%, #214a56 58%, #0c222e 82%, #071620 100%)';
      }
      return 'linear-gradient(180deg, #1b4358 0%, #346072 40%, #447180 58%, #163342 84%, #0b1d28 100%)';
    }
    if (skyPeriod === 'pagi') {
      return 'linear-gradient(180deg, #132d46 0%, #2d5570 36%, #9b6b58 62%, #18363e 86%, #091c22 100%)';
    }
    if (skyPeriod === 'siang') {
      return 'linear-gradient(180deg, #174e78 0%, #2a78a8 38%, #3c8bb5 58%, #123c4e 84%, #0a202c 100%)';
    }
    if (skyPeriod === 'sore') {
      return 'linear-gradient(180deg, #1e1c3a 0%, #5c3144 38%, #9e5842 60%, #1e2d34 86%, #091820 100%)';
    }
    return 'linear-gradient(180deg, #040d18 0%, #0a2230 38%, #11343a 62%, #081e24 85%, #05131a 100%)';
  }, [skyPeriod, mood, isRaining]);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
      style={{ background: skyGradient }}
      aria-hidden="true"
    >
      {/* Subtle atmospheric glow above mosque dome */}
      <div
        className="absolute inset-x-0 top-[26%] h-[42vh]"
        style={{
          background: isRaining
            ? 'radial-gradient(ellipse at 50% 60%, rgba(186,230,253,0.16) 0%, rgba(125,211,252,0.05) 45%, transparent 72%)'
            : skyPeriod === 'pagi' || skyPeriod === 'sore'
              ? 'radial-gradient(ellipse at 50% 60%, rgba(253,186,116,0.22) 0%, rgba(251,146,60,0.06) 45%, transparent 72%)'
              : skyPeriod === 'siang'
                ? 'radial-gradient(ellipse at 50% 55%, rgba(224,242,254,0.24) 0%, rgba(125,211,252,0.08) 45%, transparent 72%)'
                : 'radial-gradient(ellipse at 50% 60%, rgba(254,243,199,0.11) 0%, rgba(16,185,129,0.06) 46%, transparent 72%)',
        }}
      />

      {/* Photorealistic 3D colorful mosque background tinted by local time & live weather */}
      <img
        src={masjid3dBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-[center_24%] transition-all duration-1000"
        style={{
          filter:
            mood === 'petir'
              ? 'brightness(0.58) contrast(1.18) saturate(0.82) hue-rotate(8deg)'
              : isHeavyRain
                ? 'brightness(0.68) contrast(1.08) saturate(0.8) hue-rotate(6deg)'
                : mood === 'gerimis' || mood === 'mendung'
                  ? 'brightness(0.76) contrast(1.04) saturate(0.88)'
                  : skyPeriod === 'siang'
                    ? 'brightness(1.08) contrast(1.02) saturate(1.14)'
                    : skyPeriod === 'pagi'
                      ? 'brightness(0.98) contrast(1.04) saturate(1.12) sepia(0.12)'
                      : skyPeriod === 'sore'
                        ? 'brightness(0.92) contrast(1.08) saturate(1.18) sepia(0.18)'
                        : 'brightness(0.74) contrast(1.08) saturate(1.04)',
        }}
      />

      {/* Subtle weather-responsive atmospheric color tint & sky scrim */}
      <div
        className="absolute inset-0 transition-colors duration-1000"
        style={{
          background:
            mood === 'petir'
              ? 'linear-gradient(180deg, rgba(10,20,34,0.58) 0%, rgba(16,38,54,0.34) 38%, rgba(5,18,28,0.82) 72%, rgba(4,14,22,0.94) 100%)'
              : isRaining
                ? 'linear-gradient(180deg, rgba(12,34,48,0.52) 0%, rgba(22,56,68,0.28) 38%, rgba(6,22,32,0.78) 72%, rgba(4,15,24,0.92) 100%)'
                : skyPeriod === 'pagi'
                  ? 'linear-gradient(180deg, rgba(22,42,64,0.42) 0%, rgba(180,120,86,0.16) 40%, rgba(7,22,30,0.72) 72%, rgba(4,14,22,0.9) 100%)'
                  : skyPeriod === 'siang'
                    ? 'linear-gradient(180deg, rgba(14,56,92,0.38) 0%, rgba(24,84,122,0.12) 40%, rgba(6,22,32,0.72) 72%, rgba(4,14,22,0.9) 100%)'
                    : skyPeriod === 'sore'
                      ? 'linear-gradient(180deg, rgba(36,24,48,0.45) 0%, rgba(168,88,52,0.18) 40%, rgba(7,20,28,0.76) 72%, rgba(4,14,22,0.92) 100%)'
                      : 'linear-gradient(180deg, rgba(4,13,24,0.52) 0%, rgba(8,28,38,0.22) 40%, rgba(5,19,28,0.78) 72%, rgba(4,14,22,0.93) 100%)',
        }}
      />

      {/* Twinkling stars & occasional shooting stars on clear/partly cloudy night */}
      {skyPeriod === 'malam' && !isHeavyRain && (
        <>
          {BG_STARS.map((s, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-[#fefce8] animate-twinkle"
              style={{
                top: s.top,
                left: s.left,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDelay: s.delay,
                animationDuration: s.dur,
              }}
            />
          ))}
          <span
            className="absolute top-[14%] left-[74%] w-28 sm:w-36 h-[1.5px] rounded-full animate-shooting-star"
            style={{
              background:
                'linear-gradient(90deg, rgba(254,249,195,0.95) 0%, rgba(255,255,255,0) 100%)',
              animationDuration: '12s',
              animationDelay: '1.8s',
            }}
          />
          <span
            className="absolute top-[28%] left-[92%] w-24 sm:w-32 h-[1.5px] rounded-full animate-shooting-star"
            style={{
              background:
                'linear-gradient(90deg, rgba(209,250,229,0.9) 0%, rgba(255,255,255,0) 100%)',
              animationDuration: '16s',
              animationDelay: '7.5s',
            }}
          />
        </>
      )}

      {/* Drifting soft clouds */}
      {isCloudy && (
        <div className="absolute inset-x-0 top-0 h-[48%] overflow-hidden">
          <div
            className={`absolute top-10 left-[2%] w-64 h-20 rounded-full blur-[24px] animate-cloud-drift ${
              isNightOrRain ? 'bg-slate-200/12' : 'bg-white/25'
            }`}
          />
          <div
            className={`absolute top-20 right-[4%] w-72 h-24 rounded-full blur-[28px] animate-cloud-drift-slow ${
              isNightOrRain ? 'bg-sky-100/12' : 'bg-white/22'
            }`}
          />
        </div>
      )}

      {/* Thunderstorm subtle lightning flash */}
      {mood === 'petir' && (
        <div className="absolute inset-0 bg-sky-100/60 animate-lightning-flash" />
      )}

      {/* Full-screen slanted atmospheric rain streaks */}
      {isRaining && (
        <div className="absolute inset-0 overflow-hidden">
          {(isHeavyRain ? RAIN_DROPS_HEAVY : RAIN_DROPS_LIGHT).map((d, i) => (
            <span
              key={i}
              className={`absolute -top-[10vh] rounded-full animate-rain-fall ${
                isHeavyRain
                  ? 'w-[1.3px] h-7 bg-sky-100/50'
                  : 'w-[1px] h-5 bg-sky-100/32'
              }`}
              style={{
                left: d.left,
                animationDelay: d.delay,
                animationDuration: d.dur,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const WeatherMapModal: React.FC<{
  open: boolean;
  onClose: () => void;
  coords: WeatherCoords;
  weather: LocalWeather | null;
  apiKey?: string;
  gpsLoading: boolean;
  onMapClick: (ev: MapMouseEvent) => void;
  onLocateMe: () => void;
}> = ({ open, onClose, coords, weather, apiKey, gpsLoading, onMapClick, onLocateMe }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-300 truncate">
              Peta &amp; Cuaca Setempat
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {coords.label}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Tutup peta"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative w-full h-[300px] sm:h-[340px] bg-slate-200 dark:bg-slate-800">
          {apiKey ? (
            <APIProvider apiKey={apiKey} language="id" region="ID">
              <GoogleMap
                mapId="DEMO_MAP_ID"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                defaultCenter={{ lat: coords.lat, lng: coords.lng }}
                center={{ lat: coords.lat, lng: coords.lng }}
                defaultZoom={13}
                gestureHandling="greedy"
                disableDefaultUI={false}
                onClick={onMapClick}
                style={{ width: '100%', height: '100%' }}
              >
                <AdvancedMarker position={{ lat: coords.lat, lng: coords.lng }} />
              </GoogleMap>
            </APIProvider>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs text-slate-500 px-4 text-center">
              Kunci peta belum tersedia. Cuaca tetap terbaca untuk koordinat terpilih.
            </div>
          )}

          {/* Label nama desa & kabupaten tepat di dalam peta */}
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex justify-center">
            <div className="px-3.5 py-1.5 rounded-full bg-slate-900/85 backdrop-blur-md text-white text-xs font-semibold shadow-lg border border-white/15 truncate max-w-full">
              {coords.label}
            </div>
          </div>
        </div>

        <div className="p-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 dark:border-slate-800">
          <div className="text-xs space-y-0.5">
            <div className="font-bold text-slate-900 dark:text-slate-100">
              {weather ? `${weather.conditionLabel} · ${weather.tempC}°C` : 'Memuat...'}
            </div>
            {weather && (
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Kelembapan {weather.humidity}% · Angin {weather.windKmh} km/j
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onLocateMe}
            disabled={gpsLoading}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-800 text-white text-xs font-semibold hover:bg-emerald-900 disabled:opacity-60 cursor-pointer"
          >
            <Crosshair className="w-3.5 h-3.5" />
            <span>{gpsLoading ? 'Mencari...' : 'Gunakan GPS'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
