import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectIOSUserAgent,
  detectStandaloneMode,
  getPWAInstallMode,
  validateManifestCompliance,
} from './pwaHelpers';

test('detectStandaloneMode detects both CSS display-mode and iOS navigator.standalone', () => {
  assert.equal(detectStandaloneMode(true, false), true);
  assert.equal(detectStandaloneMode(false, true), true);
  assert.equal(detectStandaloneMode(false, false), false);
});

test('detectIOSUserAgent identifies iPhone, iPad, and iPod while excluding Android/Desktop', () => {
  assert.equal(
    detectIOSUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X)'),
    true
  );
  assert.equal(
    detectIOSUserAgent('Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/126.0.0.0'),
    false
  );
});

test('getPWAInstallMode hides inside native Capacitor APK or installed standalone PWA', () => {
  assert.equal(
    getPWAInstallMode({
      isNativeApp: true,
      isStandalone: false,
      hasDeferredPrompt: true,
      isIOS: false,
    }),
    'hidden'
  );
  assert.equal(
    getPWAInstallMode({
      isNativeApp: false,
      isStandalone: true,
      hasDeferredPrompt: true,
      isIOS: true,
    }),
    'hidden'
  );
});

test('getPWAInstallMode selects prompt on Chromium and ios-guide on iOS Safari', () => {
  assert.equal(
    getPWAInstallMode({
      isNativeApp: false,
      isStandalone: false,
      hasDeferredPrompt: true,
      isIOS: false,
    }),
    'prompt'
  );
  assert.equal(
    getPWAInstallMode({
      isNativeApp: false,
      isStandalone: false,
      hasDeferredPrompt: false,
      isIOS: true,
    }),
    'ios-guide'
  );
  assert.equal(
    getPWAInstallMode({
      isNativeApp: false,
      isStandalone: false,
      hasDeferredPrompt: false,
      isIOS: false,
    }),
    'hidden'
  );
});

test('validateManifestCompliance approves Mushaf Al-Barokah manifest and rejects invalid ones', () => {
  const validResult = validateManifestCompliance({
    id: '/',
    name: 'Mushaf Al-Barokah',
    short_name: 'Al-Barokah',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    icons: [
      { src: '/assets/app-icon/icon-192.png', sizes: '192x192', purpose: 'any' },
      { src: '/assets/app-icon/icon-512.png', sizes: '512x512', purpose: 'any' },
      { src: '/assets/app-icon/icon-maskable-512.png', sizes: '512x512', purpose: 'maskable' },
    ],
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, []);

  const invalidResult = validateManifestCompliance({
    name: 'Mushaf Al-Barokah',
    short_name: 'Mushaf Al-Barokah Panjang',
    display: 'browser',
    icons: [{ src: '/icon.png', sizes: '512x512', purpose: 'any maskable' }],
  });
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.length >= 4);
});
