import { useCallback, useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import {
  AppOverlay,
  AppScreen,
  BackNavController,
  createBackNavController,
  decideNativeBackAction,
  exitNativeAppIfSupported,
  getCapacitorAppPlugin,
  NavState,
} from '../utils/backNavigation';

const EXIT_PROMPT_WINDOW_MS = 2000;

export function useBackNavigation() {
  const controllerRef = useRef<BackNavController | null>(null);
  const [navState, setNavState] = useState<NavState>(() => {
    const ctrl = createBackNavController({
      history: window.history,
      location: window.location,
      onChange: (next) => setNavState(next),
    });
    controllerRef.current = ctrl;
    return ctrl.getState();
  });

  const [exitToastVisible, setExitToastVisible] = useState(false);
  const lastExitPromptRef = useRef<number | null>(null);
  const exitToastTimerRef = useRef<number | null>(null);

  const triggerNativeBack = useCallback(() => {
    const ctrl = controllerRef.current;
    if (!ctrl) return;
    const current = ctrl.getState();
    const now = Date.now();
    const action = decideNativeBackAction(
      current.depth,
      now,
      lastExitPromptRef.current,
      EXIT_PROMPT_WINDOW_MS
    );

    if (action === 'history-back') {
      ctrl.goBack();
      return;
    }

    if (action === 'exit-app') {
      lastExitPromptRef.current = null;
      setExitToastVisible(false);
      if (exitToastTimerRef.current !== null) {
        window.clearTimeout(exitToastTimerRef.current);
        exitToastTimerRef.current = null;
      }
      if (Capacitor.isNativePlatform()) {
        void CapacitorApp.exitApp();
      } else {
        exitNativeAppIfSupported();
      }
      return;
    }

    // action === 'prompt-exit' (di halaman beranda tanpa modal terbuka)
    lastExitPromptRef.current = now;
    setExitToastVisible(true);
    if (exitToastTimerRef.current !== null) {
      window.clearTimeout(exitToastTimerRef.current);
    }
    exitToastTimerRef.current = window.setTimeout(() => {
      setExitToastVisible(false);
      lastExitPromptRef.current = null;
      exitToastTimerRef.current = null;
    }, EXIT_PROMPT_WINDOW_MS);
  }, []);

  useEffect(() => {
    // Pastikan controller aktif (termasuk setelah StrictMode cleanup/remount)
    if (!controllerRef.current) {
      const ctrl = createBackNavController({
        history: window.history,
        location: window.location,
        onChange: (next) => setNavState(next),
      });
      controllerRef.current = ctrl;
      setNavState(ctrl.getState());
    }

    const onPopState = (event: PopStateEvent) => {
      controllerRef.current?.handlePopState(event.state);
    };

    const onNativeBackEvent = () => {
      triggerNativeBack();
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('albarokah:native-back', onNativeBackEvent);

    // Integrasi penuh @capacitor/app bila dijalankan di dalam APK Android Capacitor
    let disposed = false;
    let removeCapListener: (() => void) | null = null;
    if (Capacitor.isNativePlatform()) {
      void CapacitorApp.addListener('backButton', () => {
        triggerNativeBack();
      })
        .then((handle) => {
          if (disposed) {
            void handle.remove();
          } else {
            removeCapListener = () => {
              void handle.remove();
            };
          }
        })
        .catch(() => {});
    } else {
      const capApp = getCapacitorAppPlugin();
      if (capApp?.addListener) {
        try {
          const handleOrPromise = capApp.addListener('backButton', () => {
            triggerNativeBack();
          });
          Promise.resolve(handleOrPromise)
            .then((handle) => {
              if (!handle) return;
              if (disposed) {
                handle.remove();
              } else {
                removeCapListener = () => {
                  handle.remove();
                };
              }
            })
            .catch(() => {});
        } catch {
          // Abaikan jika plugin tidak tersedia
        }
      }
    }

    return () => {
      disposed = true;
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('albarokah:native-back', onNativeBackEvent);
      removeCapListener?.();
      controllerRef.current?.dispose();
      if (exitToastTimerRef.current !== null) {
        window.clearTimeout(exitToastTimerRef.current);
        exitToastTimerRef.current = null;
      }
    };
  }, [triggerNativeBack]);

  // Bersihkan toast keluar jika pengguna membuka layar/modal baru
  useEffect(() => {
    if (navState.depth > 0 && exitToastVisible) {
      setExitToastVisible(false);
      lastExitPromptRef.current = null;
    }
  }, [navState.depth, exitToastVisible]);

  const openScreen = useCallback((screen: Exclude<AppScreen, 'menu'>) => {
    controllerRef.current?.openScreen(screen);
  }, []);

  const openOverlay = useCallback((overlay: Exclude<AppOverlay, null>) => {
    controllerRef.current?.openOverlay(overlay);
  }, []);

  const closeOverlay = useCallback(() => {
    controllerRef.current?.closeOverlay();
  }, []);

  const closeAllOverlays = useCallback(() => {
    controllerRef.current?.closeAllOverlays();
  }, []);

  const switchScreenFromOverlay = useCallback((screen: Exclude<AppScreen, 'menu'>) => {
    controllerRef.current?.switchScreenFromOverlay(screen);
  }, []);

  const goBack = useCallback(() => {
    controllerRef.current?.goBack();
  }, []);

  const returnToHome = useCallback(() => {
    controllerRef.current?.returnToHome();
  }, []);

  return {
    screen: navState.screen,
    overlay: navState.overlay,
    depth: navState.depth,
    exitToastVisible,
    openScreen,
    openOverlay,
    closeOverlay,
    closeAllOverlays,
    switchScreenFromOverlay,
    goBack,
    returnToHome,
  };
}
