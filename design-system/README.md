# Design System Web BPJS Kesehatan

Pustaka CSS framework-agnostic (Sass / PostCSS) dengan konvensi BEM ber-prefiks (`bpjs-`).

## Struktur

```
design-system/
  tokens/         — Design Token JSON (W3C format): Primitive, Semantic, Component
  src/styles/      — Sass/SCSS (variables, reset, base, components)
  src/components/  — File SCSS per komponen (BEM ber-prefiks)
  src/templates/   — Skeleton HTML statis (minimal 12 template)
  assets/fonts/    — Font self-hosted WOFF2
  docs/            — Storybook / VitePress / Docusaurus (struktur dokumentasi)
```

## Aturan Utama (BRD & PRD)

- CSS framework-agnostic: tidak bergantung runtime JS.
- Konvensi BEM dengan prefiks `bpjs-`: `.bpjs-button`, `.bpjs-card__title`.
- Design Token berbasis JSON (W3C) dikompilasi ke CSS custom properties (`--bpjs-*`) dan Sass variables (`$bpjs-*`).
- WCAG 2.1 Level AA: kontras 4.5:1 teks normal / 3:1 teks besar, navigasi keyboard, ARIA tepat.
- Minimal 40 komponen dalam 4 kategori; minimal 12 template/skeleton halaman.
- Font self-hosted (`assets/fonts/`).
- Tema: Light (`data-theme="light"`) & Dark (`data-theme="dark"`); Kerapatan: Comfortable (`data-density="comfortable"`) & Compact (`data-density="compact"`).
- Mobile-first (CSS Grid + Flexbox).
- Browser: 2 versi terakhir Chrome, Edge, Firefox, Safari.
