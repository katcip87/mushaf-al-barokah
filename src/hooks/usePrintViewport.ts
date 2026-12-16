import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

export interface PrintViewportState {
  w: number;
  h: number;
  fontsReady: boolean;
}

/**
 * Mengukur dimensi aktual container lembaran dan memicu ulang paginasi cetak
 * begitu font web Arab/Latin selesai dimuat agar hitungan lebar baris presisi.
 */
export function usePrintViewport(ref: RefObject<HTMLDivElement | null>): PrintViewportState {
  const [size, setSize] = useState<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 420,
    h: typeof window !== 'undefined' ? window.innerHeight : 740,
  });
  const [fontsReady, setFontsReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      if (el.clientWidth > 0 && el.clientHeight > 0) {
        setSize((prev) =>
          prev.w === el.clientWidth && prev.h === el.clientHeight
            ? prev
            : { w: el.clientWidth, h: el.clientHeight }
        );
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  useEffect(() => {
    let active = true;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsReady(true);
      });
    } else {
      setFontsReady(true);
    }
    return () => {
      active = false;
    };
  }, []);

  return { w: size.w, h: size.h, fontsReady };
}
