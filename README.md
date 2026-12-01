# Website Resmi Sodium (Fase 1)

Proyek Astro statis — versi lokal untuk review, belum di-push ke GitHub dan belum di-hosting.

## Isi Fase 1
- Fondasi Astro + design system (aksen kuning Na #FFC400, mode terang/gelap persisten, responsif)
- Layout bersama: header + footer 4 kolom sesuai sitemap final
- Halaman Beranda (`/`) dan Download (`/download/`) — nyata
- Halaman 404 sederhana
- Halaman lain di navigasi (Fitur, Panduan, Rilis, Bandingkan, Tentang, Beta, Bantuan, Privasi) masih placeholder menuju Fase 2–3

## Perintah
- `npm run dev` — server lokal pengembangan
- `npm run build` — build produksi ke `dist/`
- `npm run preview` — pratinjau hasil build

Catatan: `base` di `astro.config.mjs` disetel `/sodium-website` mengikuti rencana GitHub Pages; untuk pratinjau lokal pakai `npm run preview` agar path base ikut terlayani.
