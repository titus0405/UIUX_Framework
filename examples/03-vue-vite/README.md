# BPJS Kesehatan — Starter Kit 3: Vue 3 / Vite

Starter kit resmi implementasi Design System BPJS Kesehatan untuk ekosistem **Vue 3 (Composition API / Vite / Nuxt 3)**.

---

## 🌟 Fitur Utama
* **Single File Components (SFC):** Komponen siap pakai berbasis `<script setup lang="ts">`.
* **Dukungan v-model Dua Arah:** `<BpjsInput v-model="nama" />` dan `<BpjsModal v-model="isModalOpen" />`.
* **Zero Runtime Overhead:** Menggunakan murni kelas CSS BEM `bpjs.css`.
* **Komponen Wrapper:**
  * `BpjsButton.vue` (varian: primary, secondary, outline, danger)
  * `BpjsCard.vue` (header, body, subtitle)
  * `BpjsInput.vue` (v-model, validasi, label, error)
  * `BpjsAlert.vue` (info, success, warning, danger, dismissible)
  * `BpjsBadge.vue` (status indikator)
  * `BpjsModal.vue` (dialog aksesibel)

---

## 🚀 Cara Menjalankan

1. Masuk ke direktori:
   ```bash
   cd examples/03-vue-vite
   ```
2. Pasang dependensi dan jalankan dev server:
   ```bash
   npm install
   npm run dev
   ```

---

## 💡 Contoh Penggunaan Cepat

```vue
<script setup>
import { ref } from "vue";
import BpjsButton from "./components/bpjs/BpjsButton.vue";
import BpjsCard from "./components/bpjs/BpjsCard.vue";
import BpjsInput from "./components/bpjs/BpjsInput.vue";

const nik = ref("");
</script>

<template>
  <BpjsCard title="Pencarian Pasien JKN">
    <BpjsInput v-model="nik" label="Nomor Induk Kependudukan (NIK)" placeholder="16 digit" />
    <BpjsButton @click="alert(nik)">Cari Data</BpjsButton>
  </BpjsCard>
</template>
```
