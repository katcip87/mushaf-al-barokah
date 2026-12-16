import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildNavHash,
  computeBackStepsForCloseAllOverlays,
  createBackNavController,
  createInitialHistoryPlan,
  decideNativeBackAction,
  HistoryLike,
  LocationLike,
  NavState,
  parseInitialScreenFromHash,
} from './backNavigation';

function createMockBrowserEnv(initialHash = '') {
  const entries: { state: unknown; url: string }[] = [
    { state: null, url: `/${initialHash}` },
  ];
  let index = 0;
  let onPop: ((state: unknown) => void) | null = null;

  const location: LocationLike = {
    pathname: '/',
    search: '',
    hash: initialHash,
  };

  const syncLocationHash = (url: string) => {
    const hashIdx = url.indexOf('#');
    location.hash = hashIdx >= 0 ? url.slice(hashIdx) : '';
  };

  const history: HistoryLike = {
    get state() {
      return entries[index]?.state ?? null;
    },
    pushState(data, _unused, url) {
      entries.length = index + 1;
      const strUrl = typeof url === 'string' ? url : '/';
      entries.push({ state: data, url: strUrl });
      index = entries.length - 1;
      syncLocationHash(strUrl);
    },
    replaceState(data, _unused, url) {
      const strUrl = typeof url === 'string' ? url : entries[index]?.url ?? '/';
      entries[index] = { state: data, url: strUrl };
      syncLocationHash(strUrl);
    },
    go(delta = 0) {
      const nextIndex = index + delta;
      if (nextIndex < 0 || nextIndex >= entries.length) return;
      index = nextIndex;
      syncLocationHash(entries[index].url);
      if (onPop) onPop(entries[index].state);
    },
  };

  return {
    history,
    location,
    entries,
    getIndex: () => index,
    setPopListener: (fn: (state: unknown) => void) => {
      onPop = fn;
    },
    simulateSystemBack: () => history.go(-1),
  };
}

test('buildNavHash and parseInitialScreenFromHash map screens and overlays cleanly', () => {
  assert.equal(buildNavHash('menu', null), '');
  assert.equal(buildNavHash('menu', 'map'), '#peta-cuaca');
  assert.equal(buildNavHash('mushaf', null), '#mushaf');
  assert.equal(buildNavHash('mushaf', 'popup'), '#mushaf/menu');
  assert.equal(buildNavHash('mushaf', 'ayah'), '#mushaf/ayat');
  assert.equal(buildNavHash('mushaf', 'drawer'), '#mushaf/daftar');
  assert.equal(buildNavHash('terjemah', 'drawer'), '#terjemah/surah');
  assert.equal(buildNavHash('barzanji', 'drawer'), '#barzanji/rawi');
  assert.equal(buildNavHash('domasi', null), '#donasi');

  assert.equal(parseInitialScreenFromHash(''), 'menu');
  assert.equal(parseInitialScreenFromHash('#peta-cuaca'), 'menu');
  assert.equal(parseInitialScreenFromHash('#mushaf/daftar'), 'mushaf');
  assert.equal(parseInitialScreenFromHash('#mushaf/ayat'), 'mushaf');
  assert.equal(parseInitialScreenFromHash('#donasi'), 'domasi');
  assert.equal(parseInitialScreenFromHash('#unknown'), 'menu');
});

test('createInitialHistoryPlan avoids history loop at home and builds safe root for deep hash', () => {
  const homePlan = createInitialHistoryPlan('');
  assert.equal(homePlan.root.screen, 'menu');
  assert.equal(homePlan.root.depth, 0);
  assert.equal(homePlan.deepTarget, null);

  const deepPlan = createInitialHistoryPlan('#kalender');
  assert.equal(deepPlan.root.screen, 'menu');
  assert.equal(deepPlan.root.depth, 0);
  assert.equal(deepPlan.deepTarget?.screen, 'kalender');
  assert.equal(deepPlan.deepTarget?.depth, 1);
});

test('computeBackStepsForCloseAllOverlays computes exact pop count', () => {
  assert.equal(computeBackStepsForCloseAllOverlays(null, 1), 0);
  assert.equal(computeBackStepsForCloseAllOverlays('map', 1), 1);
  assert.equal(computeBackStepsForCloseAllOverlays('popup', 2), 1);
  assert.equal(computeBackStepsForCloseAllOverlays('ayah', 2), 1);
  assert.equal(computeBackStepsForCloseAllOverlays('drawer', 3), 2);
});

test('decideNativeBackAction steps back when depth > 0 and uses double-back exit at root', () => {
  assert.equal(decideNativeBackAction(1, 1000, null), 'history-back');
  assert.equal(decideNativeBackAction(0, 1000, null), 'prompt-exit');
  assert.equal(decideNativeBackAction(0, 2500, 1000, 2000), 'exit-app');
  assert.equal(decideNativeBackAction(0, 3500, 1000, 2000), 'prompt-exit');
});

test('system back unwinds nested Drawer -> Popup -> Screen -> Home without leaving stale entries', () => {
  const env = createMockBrowserEnv();
  const observed: NavState[] = [];
  const ctrl = createBackNavController({
    history: env.history,
    location: env.location,
    onChange: (s) => observed.push(s),
  });
  env.setPopListener((st) => ctrl.handlePopState(st));

  assert.equal(env.entries.length, 1);
  assert.equal(ctrl.getState().depth, 0);

  ctrl.openScreen('mushaf');
  ctrl.openOverlay('popup');
  ctrl.openOverlay('drawer');
  assert.equal(ctrl.getState().depth, 3);
  assert.equal(env.location.hash, '#mushaf/daftar');

  // 1st system back: Drawer -> Popup
  env.simulateSystemBack();
  assert.equal(ctrl.getState().screen, 'mushaf');
  assert.equal(ctrl.getState().overlay, 'popup');
  assert.equal(ctrl.getState().depth, 2);

  // 2nd system back: Popup -> Mushaf
  env.simulateSystemBack();
  assert.equal(ctrl.getState().screen, 'mushaf');
  assert.equal(ctrl.getState().overlay, null);
  assert.equal(ctrl.getState().depth, 1);

  // 3rd system back: Mushaf -> Menu (root, depth 0)
  env.simulateSystemBack();
  assert.equal(ctrl.getState().screen, 'menu');
  assert.equal(ctrl.getState().overlay, null);
  assert.equal(ctrl.getState().depth, 0);
  assert.equal(env.getIndex(), 0);

  ctrl.dispose();
});

test('on-screen closeAllOverlays and returnToHome keep history index synchronized', () => {
  const env = createMockBrowserEnv();
  const ctrl = createBackNavController({
    history: env.history,
    location: env.location,
    onChange: () => {},
  });
  env.setPopListener((st) => ctrl.handlePopState(st));

  // Menu -> Barzanji -> Popup -> Drawer -> pick item (closeAllOverlays)
  ctrl.openScreen('barzanji');
  ctrl.openOverlay('popup');
  ctrl.openOverlay('drawer');
  ctrl.closeAllOverlays();
  assert.equal(ctrl.getState().screen, 'barzanji');
  assert.equal(ctrl.getState().overlay, null);
  assert.equal(ctrl.getState().depth, 1);
  assert.equal(env.getIndex(), 1);

  // Now open popup and click "Kembali ke Menu Utama" (returnToHome)
  ctrl.openOverlay('popup');
  assert.equal(ctrl.getState().depth, 2);
  ctrl.returnToHome();
  assert.equal(ctrl.getState().screen, 'menu');
  assert.equal(ctrl.getState().overlay, null);
  assert.equal(ctrl.getState().depth, 0);
  assert.equal(env.getIndex(), 0);

  ctrl.dispose();
});

test('switchScreenFromOverlay navigates Terjemah -> Mushaf cleanly without reopening stale popup on back', () => {
  const env = createMockBrowserEnv();
  const ctrl = createBackNavController({
    history: env.history,
    location: env.location,
    onChange: () => {},
  });
  env.setPopListener((st) => ctrl.handlePopState(st));

  ctrl.openScreen('terjemah');
  ctrl.openOverlay('popup');
  ctrl.switchScreenFromOverlay('mushaf');

  assert.equal(ctrl.getState().screen, 'mushaf');
  assert.equal(ctrl.getState().overlay, null);
  assert.equal(ctrl.getState().depth, 2);

  // Pressing back from Mushaf returns cleanly to Terjemah (overlay: null), not Terjemah popup!
  env.simulateSystemBack();
  assert.equal(ctrl.getState().screen, 'terjemah');
  assert.equal(ctrl.getState().overlay, null);
  assert.equal(ctrl.getState().depth, 1);

  // Pressing back again returns to Home Menu
  env.simulateSystemBack();
  assert.equal(ctrl.getState().screen, 'menu');
  assert.equal(ctrl.getState().depth, 0);

  ctrl.dispose();
});
