export const routePairs = [
  ['', 'en/'],
  ['fitur/', 'en/features/'],
  ['fitur/layanan/', 'en/features/services/'],
  ['fitur/produktivitas/', 'en/features/productivity/'],
  ['fitur/fokus/', 'en/features/focus/'],
  ['fitur/keamanan-sistem/', 'en/features/security/'],
  ['panduan/', 'en/guide/'],
  ['panduan/memulai/', 'en/guide/getting-started/'],
  ['panduan/layanan-custom-multi-akun/', 'en/guide/custom-services-multi-account/'],
  ['panduan/kelompok-pin-hidup-bareng/', 'en/guide/groups-pins-running-limit/'],
  ['panduan/split-view-command-palette/', 'en/guide/split-view-command-palette/'],
  ['panduan/mode-senyap-notifikasi/', 'en/guide/silent-mode-notifications/'],
  ['panduan/kunci-pin-windows-hello/', 'en/guide/pin-lock-windows-hello/'],
  ['panduan/shortcut/', 'en/guide/shortcuts/'],
  ['download/', 'en/download/'],
  ['tema/', 'en/themes/'],
  ['rilis/', 'en/releases/'],
  ['bandingkan/', 'en/compare/'],
  ['tentang/', 'en/about/'],
  ['bantuan/', 'en/help/'],
  ['beta/', 'en/beta/'],
  ['privasi/', 'en/privacy/'],
] as const;

export function pairFor(path: string) {
  const clean = path.replace(/^\/+/, '');
  return routePairs.find(([id, en]) => id === clean || en === clean);
}
