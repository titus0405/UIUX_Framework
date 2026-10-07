# Self-Hosted Fonts — Design System Web BPJS Kesehatan (PRD §2.2)

Folder ini dialokasikan untuk berkas huruf mandiri (*self-hosted*) dalam format **WOFF2** untuk lingkungan produksi luring (*offline*) / intranet BPJS Kesehatan tanpa ketergantungan koneksi internet publik.

## Berkas Font Wajib
- `OpenSans-Regular.woff2` (Font utama - Bobot 400)
- `OpenSans-SemiBold.woff2` (Font utama - Bobot 600)
- `OpenSans-Bold.woff2` (Font utama - Bobot 700)
- `PlusJakartaSans-Bold.woff2` (Font alternatif/judul korporat)

## Deklarasi CSS (@font-face)
Sertakan deklarasi berikut dalam berkas CSS aplikasi Anda saat menggunakan mode *self-hosted*:

```css
@font-face {
  font-family: 'Open Sans';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('/fonts/OpenSans-Regular.woff2') format('woff2');
}

@font-face {
  font-family: 'Open Sans';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url('/fonts/OpenSans-SemiBold.woff2') format('woff2');
}

@font-face {
  font-family: 'Open Sans';
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url('/fonts/OpenSans-Bold.woff2') format('woff2');
}
```
Variabel token `--bpjs-font-family-sans` secara otomatis mendahulukan `'Open Sans'`, kemudian `system-ui`, dan `sans-serif`.
