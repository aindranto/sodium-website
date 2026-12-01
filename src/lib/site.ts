// Satu-satunya sumber kebenaran untuk base URL situs.
//
// `import.meta.env.BASE_URL` di Astro TIDAK dijamin berakhiran "/"
// (dengan base '/sodium-website' nilainya persis '/sodium-website'),
// sehingga pola `${base}fitur/` menghasilkan '/sodium-websitefitur/'.
// Helper ini menormalkan base agar SELALU berakhiran "/", dan `url()`
// membangun URL internal yang aman dari path relatif apa pun.
const rawBase: string = import.meta.env.BASE_URL ?? '/';

export const base: string = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export function url(path: string = ''): string {
  return base + path.replace(/^\/+/, '');
}
