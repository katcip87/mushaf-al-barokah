import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BellOff,
  BellRing,
  BookOpen,
  MapPin,
  X,
} from 'lucide-react';
import { MushafView } from './components/MushafView';
import { QuranTerjemahView } from './components/QuranTerjemahView';
import { BarzanjiView } from './components/BarzanjiView';
import { DoaTahlilView } from './components/DoaTahlilView';
import { KalenderView } from './components/KalenderView';
import { DomasiView } from './components/DomasiView';
import { AdzanAlarmBanner } from './components/AdzanAlarmBanner';
import { AdzanAlarmSettings } from './components/AdzanAlarmSettings';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import {
  useLocalWeather,
  WeatherConditionIcon,
  WeatherMapModal,
  WeatherMosqueBackdrop,
} from './components/DynamicMosqueHero';
import { DAILY_QUOTES, getHourlyQuoteIndex } from './data/dailyQuotes';
import { calculatePrayerTimes, gregorianToHijri } from './data/hijriJawa';
import { useAdzanAlarm } from './hooks/useAdzanAlarm';
import { useBackNavigation } from './hooks/useBackNavigation';
import { AppScreen } from './utils/backNavigation';

interface MenuCardItem {
  id: Exclude<AppScreen, 'menu'>;
  title: string;
  iconSrc: string;
}

const MENU_ITEMS: MenuCardItem[] = [
  {
    id: 'mushaf',
    title: 'Mushaf',
    iconSrc: '/assets/icons/mushaf.png',
  },
  {
    id: 'terjemah',
    title: 'Terjemah',
    iconSrc: '/assets/icons/terjemah.png',
  },
  {
    id: 'barzanji',
    title: 'Barzanji',
    iconSrc: '/assets/icons/barzanji.png',
  },
  {
    id: 'doa-tahlil',
    title: 'Doa & Tahlil',
    iconSrc: '/assets/icons/doa-tahlil.png',
  },
  {
    id: 'kalender',
    title: 'Kalender & Sholat',
    iconSrc: '/assets/icons/kalender.png',
  },
  {
    id: 'domasi',
    title: 'Donasi Al-Barokah',
    iconSrc: '/assets/icons/donasi.png',
  },
];

const MUSHAF_LAST_PAGE_KEY = 'albarokah_mushaf_last_page';
const MAIN_PRAYER_KEYS = new Set(['subuh', 'dzuhur', 'ashar', 'maghrib', 'isya']);

function readLastMushafPage(): number {
  try {
    const raw = parseInt(localStorage.getItem(MUSHAF_LAST_PAGE_KEY) || '1', 10);
    if (Number.isFinite(raw) && raw >= 1 && raw <= 604) return raw;
  } catch {
    // ignore
  }
  return 1;
}

export default function App() {
  const {
    screen,
    overlay,
    exitToastVisible,
    openScreen,
    openOverlay,
    closeOverlay,
    closeAllOverlays,
    switchScreenFromOverlay,
    goBack,
    returnToHome,
  } = useBackNavigation();
  const [mushafTargetPage, setMushafTargetPage] = useState<number | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [lastMushafPage, setLastMushafPage] = useState<number>(() => readLastMushafPage());
  const [now, setNow] = useState<Date>(() => new Date());
  const [quoteIdx, setQuoteIdx] = useState<number>(() => getHourlyQuoteIndex());
  const alarm = useAdzanAlarm();

  const mapOpen = screen === 'menu' && overlay === 'map';
  const alarmModalOpen = screen === 'menu' && overlay === 'alarm';

  const {
    coords,
    weather,
    skyPeriod,
    mood,
    gpsLoading,
    apiKey,
    handleLocateMe,
    handleMapClick,
  } = useLocalWeather();

  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  // Refresh clock every minute for live next prayer time
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(id);
  }, []);

  // Rotate Qur'an quote & Tafsir automatically every 1 hour on the hour
  useEffect(() => {
    let hourlyInterval: number | undefined;
    const msUntilNextHour = 3600000 - (Date.now() % 3600000);
    const timeoutId = window.setTimeout(() => {
      setQuoteIdx(getHourlyQuoteIndex());
      hourlyInterval = window.setInterval(() => {
        setQuoteIdx(getHourlyQuoteIndex());
      }, 3600000);
    }, msUntilNextHour);

    return () => {
      window.clearTimeout(timeoutId);
      if (hourlyInterval) window.clearInterval(hourlyInterval);
    };
  }, []);

  // Refresh last read Mushaf page whenever returning to the home menu
  useEffect(() => {
    if (screen === 'menu') {
      setLastMushafPage(readLastMushafPage());
    }
  }, [screen]);

  // Close home modals (WeatherMapModal / AlarmModal) on Escape via synchronized history back
  useEffect(() => {
    if (!mapOpen && !alarmModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeOverlay();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mapOpen, alarmModalOpen, closeOverlay]);

  const handleOpenInMushafFromHome = (page: number) => {
    setMushafTargetPage(page);
    openScreen('mushaf');
  };

  const handleOpenInMushafFromTerjemah = (page: number) => {
    setMushafTargetPage(page);
    switchScreenFromOverlay('mushaf');
  };

  const hijriToday = useMemo(() => gregorianToHijri(now), [now]);

  const nextPrayer = useMemo(() => {
    const pt = calculatePrayerTimes(now, alarm.city.lat, alarm.city.lng, alarm.city.tz);
    const currentMin = now.getHours() * 60 + now.getMinutes();
    const list = pt.minutesMap.filter((item) => MAIN_PRAYER_KEYS.has(item.key));
    const upcoming = list.find((item) => item.minutes > currentMin);
    if (upcoming) return upcoming;
    return list[0]; // Subuh keesokan hari
  }, [now, alarm.city.lat, alarm.city.lng, alarm.city.tz]);

  const currentQuote = DAILY_QUOTES[quoteIdx % DAILY_QUOTES.length];

  // Pure full-screen reading modes (ZERO top/bottom bar chrome) + global Alarm Adzan overlay
  if (screen === 'mushaf') {
    return (
      <>
        <MushafView
          initialPage={mushafTargetPage}
          onConsumeInitialPage={() => setMushafTargetPage(null)}
          overlay={overlay}
          onOpenOverlay={openOverlay}
          onCloseOverlay={closeOverlay}
          onCloseAllOverlays={closeAllOverlays}
          onBackToMenu={returnToHome}
        />
        <AdzanAlarmBanner alarm={alarm} />
        <OfflineIndicator />
      </>
    );
  }
  if (screen === 'terjemah') {
    return (
      <>
        <QuranTerjemahView
          onOpenInMushaf={handleOpenInMushafFromTerjemah}
          overlay={overlay}
          onOpenOverlay={openOverlay}
          onCloseOverlay={closeOverlay}
          onCloseAllOverlays={closeAllOverlays}
          onBackToMenu={returnToHome}
        />
        <AdzanAlarmBanner alarm={alarm} />
        <OfflineIndicator />
      </>
    );
  }
  if (screen === 'barzanji') {
    return (
      <>
        <BarzanjiView
          overlay={overlay}
          onOpenOverlay={openOverlay}
          onCloseOverlay={closeOverlay}
          onCloseAllOverlays={closeAllOverlays}
          onBackToMenu={returnToHome}
        />
        <AdzanAlarmBanner alarm={alarm} />
        <OfflineIndicator />
      </>
    );
  }
  if (screen === 'doa-tahlil') {
    return (
      <>
        <DoaTahlilView
          overlay={overlay}
          onOpenOverlay={openOverlay}
          onCloseOverlay={closeOverlay}
          onCloseAllOverlays={closeAllOverlays}
          onBackToMenu={returnToHome}
        />
        <AdzanAlarmBanner alarm={alarm} />
        <OfflineIndicator />
      </>
    );
  }

  // Kalender & Domasi views with compact back-to-menu top bar
  if (screen === 'kalender' || screen === 'domasi') {
    return (
      <>
        <div className="h-[100dvh] w-full flex flex-col overflow-hidden bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
          <header className="h-[52px] shrink-0 bg-[#0f3f22] text-white border-b border-emerald-950 px-4 flex items-center justify-between gap-3 z-30">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={goBack}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Menu</span>
              </button>
              <h1 className="text-sm sm:text-base font-bold truncate">
                {screen === 'kalender' ? 'Kalender Hijriah & Jadwal Sholat' : 'Donasi Al-Barokah'}
              </h1>
            </div>
          </header>

          <main className="flex-1 min-h-0 overflow-hidden">
            {screen === 'kalender' ? <KalenderView alarm={alarm} /> : <DomasiView />}
          </main>
        </div>
        <AdzanAlarmBanner alarm={alarm} />
        <OfflineIndicator />
      </>
    );
  }

  // HOME MENU: Full-bleed atmospheric dynamic weather mosque + hourly quote + circular glass menu + Last Read + Tafsir
  return (
    <div className="relative min-h-[100dvh] w-full text-white overflow-x-hidden">
      <WeatherMosqueBackdrop mood={mood} skyPeriod={skyPeriod} />

      {quotaExceeded && (
        <div className="fixed top-0 inset-x-0 z-50 bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2 text-xs text-center shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <div className="relative z-10 w-full max-w-lg mx-auto px-4 sm:px-5 pt-4 pb-10 flex flex-col gap-5 sm:gap-6 animate-view-in">
        {/* Top bar: Location pill (opens Google Maps modal) + Alarm Adzan shortcut */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => openOverlay('map')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#071c28]/55 hover:bg-[#071c28]/75 border border-white/18 backdrop-blur-md text-xs sm:text-[13px] font-bold tracking-wide uppercase text-white transition-colors cursor-pointer min-w-0"
            aria-label="Pilih lokasi cuaca di peta"
          >
            <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
            <span className="truncate">{coords.label}</span>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={() => openOverlay('alarm')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-[#071c28]/55 hover:bg-[#071c28]/75 border border-white/18 backdrop-blur-md text-xs font-bold text-white transition-colors cursor-pointer shrink-0"
              aria-label="Pengaturan Alarm Adzan"
            >
              {alarm.settings.masterEnabled && alarm.enabledCount > 0 ? (
                <BellRing className="w-4 h-4 text-amber-300 shrink-0" />
              ) : (
                <BellOff className="w-4 h-4 text-white/65 shrink-0" />
              )}
              <span>Alarm</span>
              {alarm.settings.masterEnabled && alarm.enabledCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-md bg-emerald-600/90 text-[10px] font-extrabold leading-none tabular-nums">
                  {alarm.enabledCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Pure Hijriah Date (tanpa tanggal Masehi) */}
        <div className="space-y-4 pt-1">
          <p className="text-[13px] sm:text-sm font-semibold text-amber-200 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
            {hijriToday.day} {hijriToday.monthHijriName} ({hijriToday.monthJawaName}) {hijriToday.year} H · {hijriToday.dayName} {hijriToday.pasaran}
          </p>

          {/* Hourly Rotating Qur'an Quote & Translation (ketuk untuk ganti cepat) */}
          <button
            type="button"
            onClick={() => setQuoteIdx((i) => (i + 1) % DAILY_QUOTES.length)}
            className="w-full text-center space-y-2.5 cursor-pointer focus:outline-none group"
            title="Berganti otomatis tiap 1 jam — ketuk untuk melihat ayat berikutnya"
          >
            <p
              dir="rtl"
              className="font-arabic text-2xl sm:text-[28px] leading-[1.9] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] px-1"
            >
              {currentQuote.arab}
            </p>
            <p className="text-xs sm:text-[13px] italic font-medium text-white/92 leading-relaxed max-w-md mx-auto drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
              “{currentQuote.translation}”
            </p>
            <p className="text-xs font-bold tracking-wide text-amber-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)] group-hover:text-amber-200 transition-colors">
              {currentQuote.ref}
            </p>
          </button>
        </div>

        {/* Clean inline Next Prayer & Live Weather status line */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-sm sm:text-[15px] drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
          <button
            type="button"
            onClick={() => openScreen('kalender')}
            className="inline-flex items-baseline gap-1.5 text-white/95 hover:text-white cursor-pointer"
          >
            <span>Waktu {nextPrayer.label} pukul</span>
            <span className="font-bold text-amber-300 tabular-nums">{nextPrayer.time}</span>
          </button>

          <button
            type="button"
            onClick={() => openOverlay('map')}
            className="inline-flex items-center gap-1.5 text-white/95 hover:text-white font-medium cursor-pointer"
          >
            <WeatherConditionIcon mood={mood} skyPeriod={skyPeriod} className="w-4 h-4" />
            <span className="tabular-nums">
              {weather ? `${weather.tempC}°C ${weather.conditionLabel}` : 'Memuat...'}
            </span>
          </button>
        </div>

        {/* 3-Column Floating Custom Circular Medallion Menu Icons with labels */}
        <section
          className="grid grid-cols-3 gap-x-4 gap-y-5 py-2 justify-items-center"
          aria-label="Menu Utama"
        >
          {MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openScreen(item.id)}
              className="group flex flex-col items-center gap-2 active:scale-95 transition-transform cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 rounded-2xl p-1"
            >
              <div className="w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] rounded-full flex items-center justify-center drop-shadow-[0_8px_18px_rgba(0,0,0,0.48)] group-hover:scale-108 transition-transform duration-200">
                <img
                  src={item.iconSrc}
                  alt=""
                  draggable={false}
                  className="w-full h-full object-contain rounded-full select-none"
                />
              </div>
              <span className="text-[11px] sm:text-xs font-semibold text-white/95 text-center leading-tight drop-shadow-[0_1px_5px_rgba(0,0,0,0.85)]">
                {item.title}
              </span>
            </button>
          ))}
        </section>

        {/* Last Read Shortcut Card */}
        <section
          className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-white/[0.08] border border-white/[0.14] backdrop-blur-md"
          aria-label="Terakhir Dibaca"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-amber-200/15 border border-amber-200/30 flex items-center justify-center text-amber-200 shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-white/65">Terakhir Dibaca</p>
              <p className="text-sm font-bold text-white truncate">
                Mushaf · Hal. {lastMushafPage}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleOpenInMushafFromHome(lastMushafPage)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-md active:scale-95 transition-all cursor-pointer shrink-0"
          >
            Lanjut
          </button>
        </section>

        {/* Tafsir Ayat Section synchronized with the Hourly Quote */}
        <section
          className="pt-2 space-y-2"
          aria-label="Tafsir Ayat"
        >
          <h2 className="text-xs sm:text-[13px] font-bold tracking-wide text-amber-300">
            Tafsir Ayat · {currentQuote.ref}
          </h2>
          <p className="text-xs sm:text-[13.5px] leading-relaxed text-white/90">
            {currentQuote.tafsir}
          </p>
        </section>
      </div>

      {/* Interactive Google Maps Weather & Location Modal */}
      <WeatherMapModal
        open={mapOpen}
        onClose={closeOverlay}
        coords={coords}
        weather={weather}
        apiKey={apiKey}
        gpsLoading={gpsLoading}
        onMapClick={handleMapClick}
        onLocateMe={handleLocateMe}
      />

      {/* Quick Alarm Adzan Settings Modal (synchronized with system back button) */}
      {alarmModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/65 backdrop-blur-sm animate-view-in"
          role="dialog"
          aria-modal="true"
          aria-label="Pengaturan Alarm Adzan"
          onClick={closeOverlay}
        >
          <div
            className="w-full sm:max-w-2xl max-h-[88dvh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#0f3f22] text-white shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <BellRing className="w-4 h-4 text-amber-300 shrink-0" />
                <h2 className="text-sm sm:text-base font-bold truncate">
                  Alarm Adzan &amp; Pengingat Sholat
                </h2>
              </div>
              <button
                type="button"
                onClick={closeOverlay}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Tutup pengaturan alarm"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 sm:p-4">
              <AdzanAlarmSettings alarm={alarm} showCitySelector />
            </div>
          </div>
        </div>
      )}

      {/* Global Active Alarm Notification Banner & Offline Indicator */}
      <AdzanAlarmBanner alarm={alarm} />
      <OfflineIndicator />

      {/* Native Android / Capacitor double-back exit confirmation toast */}
      {exitToastVisible && (
        <div className="pointer-events-none fixed bottom-6 inset-x-4 z-50 flex justify-center">
          <div
            role="status"
            aria-live="polite"
            className="px-4 py-2.5 rounded-full bg-emerald-950/95 text-amber-50 border border-amber-300/35 shadow-[0_10px_28px_rgba(0,0,0,0.65)] text-xs font-semibold text-center backdrop-blur-md"
          >
            Tekan kembali sekali lagi untuk keluar
          </div>
        </div>
      )}
    </div>
  );
}
