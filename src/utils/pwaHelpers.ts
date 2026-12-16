export type PWAInstallMode = 'hidden' | 'prompt' | 'ios-guide';

export interface PWAInstallDecisionInput {
  isNativeApp: boolean;
  isStandalone: boolean;
  hasDeferredPrompt: boolean;
  isIOS: boolean;
}

export function detectStandaloneMode(
  matchMediaStandalone: boolean,
  navigatorStandalone?: boolean
): boolean {
  return Boolean(matchMediaStandalone || navigatorStandalone === true);
}

export function detectIOSUserAgent(userAgent: string): boolean {
  return /iphone|ipad|ipod/i.test(userAgent);
}

export function getPWAInstallMode(input: PWAInstallDecisionInput): PWAInstallMode {
  if (input.isNativeApp || input.isStandalone) {
    return 'hidden';
  }
  if (input.hasDeferredPrompt) {
    return 'prompt';
  }
  if (input.isIOS) {
    return 'ios-guide';
  }
  return 'hidden';
}

export interface ManifestComplianceInput {
  id?: string;
  name?: string;
  short_name?: string;
  start_url?: string;
  scope?: string;
  display?: string;
  icons?: Array<{ src?: string; sizes?: string; purpose?: string }>;
}

export function validateManifestCompliance(manifest: ManifestComplianceInput): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!manifest.id) errors.push('Missing manifest id');
  if (!manifest.name) errors.push('Missing manifest name');
  if (!manifest.short_name) {
    errors.push('Missing manifest short_name');
  } else if (manifest.short_name.length > 12) {
    errors.push(`short_name exceeds 12 characters (${manifest.short_name.length})`);
  }
  if (manifest.start_url !== '/') errors.push('start_url should be "/"');
  if (manifest.scope !== '/') errors.push('scope should be "/"');
  if (manifest.display !== 'standalone') errors.push('display should be "standalone"');

  const icons = manifest.icons || [];
  const has192Any = icons.some((i) => i.sizes === '192x192' && i.purpose === 'any');
  const has512Any = icons.some((i) => i.sizes === '512x512' && i.purpose === 'any');
  const has512Maskable = icons.some((i) => i.sizes === '512x512' && i.purpose === 'maskable');
  const hasCombinedAnyMaskable = icons.some(
    (i) => i.purpose?.includes('any') && i.purpose?.includes('maskable')
  );

  if (!has192Any) errors.push('Missing 192x192 icon with purpose "any"');
  if (!has512Any) errors.push('Missing 512x512 icon with purpose "any"');
  if (!has512Maskable) errors.push('Missing 512x512 dedicated maskable icon');
  if (hasCombinedAnyMaskable) errors.push('Icon purpose must not combine "any maskable"');

  return { valid: errors.length === 0, errors };
}
