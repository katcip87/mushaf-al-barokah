export type AppScreen =
  | 'menu'
  | 'mushaf'
  | 'terjemah'
  | 'barzanji'
  | 'doa-tahlil'
  | 'kalender'
  | 'domasi';

export type AppOverlay = null | 'map' | 'alarm' | 'popup' | 'drawer' | 'ayah';

export interface NavState {
  __albarokah: true;
  depth: number;
  screen: AppScreen;
  overlay: AppOverlay;
}

const VALID_SCREENS = new Set<AppScreen>([
  'menu',
  'mushaf',
  'terjemah',
  'barzanji',
  'doa-tahlil',
  'kalender',
  'domasi',
]);

const SCREEN_HASH_MAP: Record<AppScreen, string> = {
  menu: '',
  mushaf: 'mushaf',
  terjemah: 'terjemah',
  barzanji: 'barzanji',
  'doa-tahlil': 'doa-tahlil',
  kalender: 'kalender',
  domasi: 'donasi',
};

const HASH_SCREEN_MAP: Record<string, AppScreen> = {
  '': 'menu',
  menu: 'menu',
  mushaf: 'mushaf',
  terjemah: 'terjemah',
  barzanji: 'barzanji',
  'doa-tahlil': 'doa-tahlil',
  kalender: 'kalender',
  donasi: 'domasi',
  domasi: 'domasi',
};

export function createNavState(
  screen: AppScreen,
  overlay: AppOverlay = null,
  depth = 0
): NavState {
  return {
    __albarokah: true,
    depth: Math.max(0, depth),
    screen,
    overlay,
  };
}

export function isNavState(value: unknown): value is NavState {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<NavState>;
  return (
    candidate.__albarokah === true &&
    typeof candidate.depth === 'number' &&
    typeof candidate.screen === 'string' &&
    VALID_SCREENS.has(candidate.screen as AppScreen) &&
    (candidate.overlay === null ||
      candidate.overlay === 'map' ||
      candidate.overlay === 'alarm' ||
      candidate.overlay === 'popup' ||
      candidate.overlay === 'drawer' ||
      candidate.overlay === 'ayah')
  );
}

/**
 * Membangun URL hash yang rapi & deskriptif untuk setiap layar dan overlay.
 */
export function buildNavHash(screen: AppScreen, overlay: AppOverlay): string {
  if (screen === 'menu') {
    if (overlay === 'map') return '#peta-cuaca';
    if (overlay === 'alarm') return '#alarm-adzan';
    return '';
  }
  const base = SCREEN_HASH_MAP[screen] || '';
  if (!base) return '';
  if (overlay === 'popup') return `#${base}/menu`;
  if (overlay === 'ayah') return `#${base}/ayat`;
  if (overlay === 'drawer') {
    const suffix =
      screen === 'terjemah' ? 'surah' : screen === 'barzanji' ? 'rawi' : 'daftar';
    return `#${base}/${suffix}`;
  }
  return `#${base}`;
}

/**
 * Mengurai hash URL menjadi layar awal yang valid (mengabaikan overlay setengah terbuka saat reload).
 */
export function parseInitialScreenFromHash(hash: string): AppScreen {
  const cleaned = (hash || '').replace(/^#\/?/, '').trim().toLowerCase();
  if (!cleaned || cleaned === 'peta-cuaca' || cleaned === 'alarm-adzan') return 'menu';
  const [segment] = cleaned.split('/');
  return HASH_SCREEN_MAP[segment] ?? 'menu';
}

/**
 * Menghitung rencana inisialisasi history agar halaman utama selalu di depth 0
 * (tidak menimbulkan history loop saat tombol kembali ditekan di Beranda).
 */
export function createInitialHistoryPlan(hash: string): {
  root: NavState;
  deepTarget: NavState | null;
} {
  const initialScreen = parseInitialScreenFromHash(hash);
  const root = createNavState('menu', null, 0);
  if (initialScreen === 'menu') {
    return { root, deepTarget: null };
  }
  return {
    root,
    deepTarget: createNavState(initialScreen, null, 1),
  };
}

/**
 * Menghitung berapa langkah history yang perlu di-pop agar semua overlay
 * pada layar saat ini tertutup rapi hingga kembali ke konten layar utama.
 */
export function computeBackStepsForCloseAllOverlays(
  overlay: AppOverlay,
  depth: number
): number {
  if (overlay === 'drawer') return Math.min(2, depth);
  if (overlay === 'popup' || overlay === 'map' || overlay === 'alarm' || overlay === 'ayah') {
    return Math.min(1, depth);
  }
  return 0;
}

export type NativeBackAction = 'history-back' | 'prompt-exit' | 'exit-app';

/**
 * Menentukan aksi tombol kembali native (Capacitor / Android WebView):
 * - Jika masih ada layar/modal aktif (depth > 0), lakukan history back.
 * - Jika sudah di beranda (depth === 0), tampilkan konfirmasi tekan 2x dalam windowMs sebelum keluar.
 */
export function decideNativeBackAction(
  depth: number,
  nowMs: number,
  lastExitPromptMs: number | null,
  windowMs = 2000
): NativeBackAction {
  if (depth > 0) return 'history-back';
  if (lastExitPromptMs !== null && nowMs - lastExitPromptMs <= windowMs) {
    return 'exit-app';
  }
  return 'prompt-exit';
}

export interface HistoryLike {
  state: unknown;
  pushState: (data: unknown, unused: string, url?: string | URL | null) => void;
  replaceState: (data: unknown, unused: string, url?: string | URL | null) => void;
  go: (delta?: number) => void;
}

export interface LocationLike {
  pathname: string;
  search: string;
  hash: string;
}

export interface CapacitorAppPlugin {
  addListener?: (
    eventName: 'backButton',
    listenerFunc: (event: { canGoBack?: boolean }) => void
  ) => Promise<{ remove: () => Promise<void> | void }> | { remove: () => Promise<void> | void };
  exitApp?: () => Promise<void> | void;
}

interface CapacitorWindow extends Window {
  Capacitor?: {
    Plugins?: {
      App?: CapacitorAppPlugin;
    };
  };
  Android?: {
    exitApp?: () => void;
  };
}

/**
 * Deteksi aman apakah aplikasi dibungkus oleh Capacitor / Android WebView bridge.
 */
export function getCapacitorAppPlugin(): CapacitorAppPlugin | null {
  if (typeof window === 'undefined') return null;
  const w = window as CapacitorWindow;
  return w.Capacitor?.Plugins?.App ?? null;
}

export function exitNativeAppIfSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as CapacitorWindow;
  const capApp = w.Capacitor?.Plugins?.App;
  if (capApp?.exitApp) {
    capApp.exitApp();
    return true;
  }
  if (w.Android?.exitApp) {
    w.Android.exitApp();
    return true;
  }
  return false;
}

/**
 * Membangun URL lengkap (pathname + search + hash) untuk pushState/replaceState.
 */
export function buildNavUrl(
  location: LocationLike,
  screen: AppScreen,
  overlay: AppOverlay
): string {
  const hash = buildNavHash(screen, overlay);
  return `${location.pathname}${location.search}${hash}`;
}

export interface BackNavController {
  getState: () => NavState;
  openScreen: (screen: Exclude<AppScreen, 'menu'>) => void;
  openOverlay: (overlay: Exclude<AppOverlay, null>) => void;
  closeOverlay: () => void;
  closeAllOverlays: () => void;
  switchScreenFromOverlay: (screen: Exclude<AppScreen, 'menu'>) => void;
  goBack: () => void;
  returnToHome: () => void;
  handlePopState: (eventState: unknown) => void;
  dispose: () => void;
}

/**
 * Pengelola stack navigasi yang menyinkronkan React state dengan Browser History API.
 * Mencegah history loop di beranda sekaligus memastikan tombol kembali di layar dan
 * tombol kembali bawaan HP (popstate / swipe-back / Capacitor) selalu 100% sinkron.
 */
export function createBackNavController(options: {
  history: HistoryLike;
  location: LocationLike;
  onChange: (state: NavState) => void;
  fallbackDelayMs?: number;
}): BackNavController {
  const { history, location, onChange, fallbackDelayMs = 140 } = options;

  let current: NavState;
  let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
  // Stack internal sebagai jaring pengaman apabila history.go(-n) tidak memicu popstate
  const stack: NavState[] = [];

  const clearFallback = () => {
    if (fallbackTimer !== null) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
  };

  // Inisialisasi history entry awal tanpa menciptakan loop
  if (isNavState(history.state)) {
    current = history.state;
    // Bangun ulang stack fallback hingga depth saat ini
    for (let d = 0; d < current.depth; d++) {
      stack.push(createNavState(d === 0 ? 'menu' : current.screen, null, d));
    }
    stack.push(current);
  } else {
    const plan = createInitialHistoryPlan(location.hash);
    history.replaceState(plan.root, '', buildNavUrl(location, plan.root.screen, plan.root.overlay));
    stack.push(plan.root);
    current = plan.root;

    if (plan.deepTarget) {
      history.pushState(
        plan.deepTarget,
        '',
        buildNavUrl(location, plan.deepTarget.screen, plan.deepTarget.overlay)
      );
      stack.push(plan.deepTarget);
      current = plan.deepTarget;
    }
  }

  const pushNext = (nextScreen: AppScreen, nextOverlay: AppOverlay) => {
    clearFallback();
    if (current.screen === nextScreen && current.overlay === nextOverlay) return;
    const next = createNavState(nextScreen, nextOverlay, current.depth + 1);
    history.pushState(next, '', buildNavUrl(location, next.screen, next.overlay));
    stack.push(next);
    current = next;
    onChange(current);
  };

  const popSteps = (steps: number, fallbackTarget: NavState) => {
    if (steps <= 0) return;
    clearFallback();
    history.go(-steps);

    // Fallback aman bila environment (mis. iframe tertentu) menahan popstate
    fallbackTimer = setTimeout(() => {
      fallbackTimer = null;
      const clampedDepth = Math.max(0, current.depth - steps);
      const target =
        stack[clampedDepth] ?? createNavState(fallbackTarget.screen, fallbackTarget.overlay, clampedDepth);
      stack.length = Math.min(stack.length, clampedDepth + 1);
      if (stack.length === 0) stack.push(target);
      history.replaceState(target, '', buildNavUrl(location, target.screen, target.overlay));
      current = target;
      onChange(current);
    }, fallbackDelayMs);
  };

  return {
    getState: () => current,

    openScreen: (screen) => {
      pushNext(screen, null);
    },

    openOverlay: (overlay) => {
      if (current.overlay === overlay) return;
      pushNext(current.screen, overlay);
    },

    closeOverlay: () => {
      if (current.overlay === null || current.depth <= 0) return;
      const fallbackOverlay: AppOverlay = current.overlay === 'drawer' ? 'popup' : null;
      popSteps(1, createNavState(current.screen, fallbackOverlay, current.depth - 1));
    },

    closeAllOverlays: () => {
      const steps = computeBackStepsForCloseAllOverlays(current.overlay, current.depth);
      if (steps <= 0) return;
      popSteps(steps, createNavState(current.screen, null, current.depth - steps));
    },

    switchScreenFromOverlay: (screen) => {
      clearFallback();
      if (current.overlay !== null) {
        // Ganti entry overlay saat ini dengan layar tujuan agar tombol kembali
        // dari layar tujuan langsung kembali ke layar sebelumnya tanpa popup lama.
        const next = createNavState(screen, null, current.depth);
        history.replaceState(next, '', buildNavUrl(location, next.screen, next.overlay));
        stack[stack.length - 1] = next;
        current = next;
        onChange(current);
      } else {
        pushNext(screen, null);
      }
    },

    goBack: () => {
      if (current.depth <= 0) return;
      const fallback =
        stack[current.depth - 1] ?? createNavState('menu', null, Math.max(0, current.depth - 1));
      popSteps(1, fallback);
    },

    returnToHome: () => {
      if (current.depth <= 0) {
        if (current.screen !== 'menu' || current.overlay !== null) {
          const root = createNavState('menu', null, 0);
          history.replaceState(root, '', buildNavUrl(location, 'menu', null));
          stack.length = 0;
          stack.push(root);
          current = root;
          onChange(current);
        }
        return;
      }
      popSteps(current.depth, createNavState('menu', null, 0));
    },

    handlePopState: (eventState) => {
      clearFallback();
      if (isNavState(eventState)) {
        current = eventState;
        if (eventState.depth < stack.length) {
          stack.length = eventState.depth + 1;
          stack[eventState.depth] = eventState;
        } else {
          stack[eventState.depth] = eventState;
        }
        onChange(current);
        return;
      }

      // Fallback jika state eksternal/kosong muncul (mis. perubahan hash manual)
      const screen = parseInitialScreenFromHash(location.hash);
      const fallbackDepth = screen === 'menu' ? 0 : 1;
      const recovered = createNavState(screen, null, fallbackDepth);
      current = recovered;
      onChange(current);
    },

    dispose: () => {
      clearFallback();
    },
  };
}
