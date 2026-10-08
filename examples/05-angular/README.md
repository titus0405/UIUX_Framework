# BPJS Kesehatan — Starter Kit 5: Angular 17/18 Standalone

Starter kit resmi implementasi Design System BPJS Kesehatan untuk ekosistem **Angular 17/18 Standalone Components** tanpa ketergantungan `NgModule`.

---

## 🌟 Fitur Utama
* **Standalone Architecture:** Menggunakan arsitektur Angular modern (`standalone: true`) berbasis TypeScript dan Signals/ControlValueAccessor.
* **Integrasi Reactive Forms & Template-Driven Forms:** Komponen `<bpjs-input>` mengimplementasikan `ControlValueAccessor` sehingga mendukung `[(ngModel)]` dan `formControlName`.
* **Zero External Component Libraries:** Tidak memerlukan Angular Material atau pustaka pihak ketiga; murni memanfaatkan CSS BEM `bpjs.css`.
* **Komponen Standalone:**
  * `BpjsButtonComponent` (`<bpjs-button>`)
  * `BpjsCardComponent` (`<bpjs-card>`)
  * `BpjsInputComponent` (`<bpjs-input>`)
  * `BpjsAlertComponent` (`<bpjs-alert>`)
  * `BpjsBadgeComponent` (`<bpjs-badge>`)
  * `BpjsModalComponent` (`<bpjs-modal>`)

---

## 🚀 Cara Menjalankan

1. Masuk ke direktori:
   ```bash
   cd examples/05-angular
   ```
2. Pasang dependensi dan jalankan dev server:
   ```bash
   npm install
   npm start
   ```

---

## 💡 Konfigurasi `angular.json` pada Proyek Angular Eksisting

Daftarkan berkas `bpjs.css` ke dalam bagian `styles` pada `angular.json`:

```json
{
  "projects": {
    "my-app": {
      "architect": {
        "build": {
          "options": {
            "styles": [
              "src/styles.css",
              "node_modules/@bpjs/design-system/dist/bpjs.css"
            ]
          }
        }
      }
    }
  }
}
```
