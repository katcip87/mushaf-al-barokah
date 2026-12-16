import React, { useEffect, useState } from 'react';
import { Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { installMode, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    if (!showIOSGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowIOSGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIOSGuide]);

  if (installMode === 'hidden') {
    return null;
  }

  if (installMode === 'prompt') {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-emerald-600/90 hover:bg-emerald-500 border border-amber-300/35 backdrop-blur-md text-xs font-bold text-white shadow-md transition-colors cursor-pointer shrink-0"
        aria-label="Pasang Aplikasi Mushaf Al-Barokah"
      >
        <Download className="w-3.5 h-3.5 text-amber-200 shrink-0" />
        <span>Pasang</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowIOSGuide(true)}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-emerald-600/90 hover:bg-emerald-500 border border-amber-300/35 backdrop-blur-md text-xs font-bold text-white shadow-md transition-colors cursor-pointer shrink-0"
        aria-label="Cara Pasang di iPhone atau iPad"
      >
        <Smartphone className="w-3.5 h-3.5 text-amber-200 shrink-0" />
        <span>Pasang</span>
      </button>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Panduan Pasang di iPhone atau iPad"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-[#0b2a4a] text-white border border-amber-300/25 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#081f38] border-b border-white/10">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-amber-300 shrink-0" />
                <h3 className="text-sm font-bold">Pasang di iPhone / iPad</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="Tutup panduan pasang"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3 text-xs sm:text-sm text-white/90 leading-relaxed">
              <p className="flex items-start gap-2">
                <span className="font-bold text-amber-300">1.</span>
                <span>
                  Ketuk tombol <strong className="inline-flex items-center gap-1 text-white">Bagikan <Share className="w-3.5 h-3.5 inline" /></strong> di bilah bawah Safari.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span className="font-bold text-amber-300">2.</span>
                <span>
                  Gulir ke bawah lalu pilih <strong className="text-white">Tambah ke Layar Utama</strong> (<em>Add to Home Screen</em>).
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span className="font-bold text-amber-300">3.</span>
                <span>
                  Ketuk <strong className="text-white">Tambah</strong> agar Mushaf Al-Barokah muncul seperti aplikasi layar penuh.
                </span>
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-2 w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer transition-colors"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-700/95 border border-amber-300/40 px-3 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md"
    >
      <WifiOff className="w-3.5 h-3.5 text-amber-200 shrink-0" />
      <span>Mode Offline — Data tersimpan tetap dapat dibaca</span>
    </div>
  );
};
