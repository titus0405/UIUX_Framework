<script setup lang="ts">
import { ref, computed } from "vue";
import "./bpjs-adminlte.css";
import BpjsButton from "./components/bpjs/BpjsButton.vue";
import BpjsCard from "./components/bpjs/BpjsCard.vue";
import BpjsInput from "./components/bpjs/BpjsInput.vue";
import BpjsAlert from "./components/bpjs/BpjsAlert.vue";
import BpjsBadge from "./components/bpjs/BpjsBadge.vue";
import BpjsModal from "./components/bpjs/BpjsModal.vue";

interface Patient {
  id: string;
  queueNo: string;
  jknNumber: string;
  name: string;
  maskedNik: string;
  poli: string;
  status: "Terverifikasi (SEP Terbit)" | "Menunggu Validasi";
}

const patients = ref<Patient[]>([
  {
    id: "1",
    queueNo: "A-012",
    jknNumber: "0001234567890",
    name: "Ahmad Dahlan",
    maskedNik: "317101******0001",
    poli: "Poli Penyakit Dalam",
    status: "Terverifikasi (SEP Terbit)",
  },
  {
    id: "2",
    queueNo: "A-013",
    jknNumber: "0001987654321",
    name: "Siti Nurhaliza",
    maskedNik: "320114******0008",
    poli: "Poli Gigi & Mulut",
    status: "Terverifikasi (SEP Terbit)",
  },
  {
    id: "3",
    queueNo: "B-004",
    jknNumber: "0002135468792",
    name: "Bambang Pamungkas",
    maskedNik: "357801******0004",
    poli: "Poli Jantung",
    status: "Menunggu Validasi",
  },
]);

const search = ref("");
const sidebarCollapsed = ref(false);
const theme = ref<"light" | "dark">("light");
const density = ref<"comfortable" | "compact">("comfortable");
const isModalOpen = ref(false);
const showAlert = ref(true);

const formNik = ref("");
const formName = ref("");
const formPoli = ref("Poli Umum");

const filteredPatients = computed(() =>
  patients.value.filter(
    (p) =>
      p.name.toLowerCase().includes(search.value.toLowerCase()) ||
      p.jknNumber.includes(search.value) ||
      p.queueNo.toLowerCase().includes(search.value.toLowerCase())
  )
);

const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value;
};

const toggleTheme = () => {
  theme.value = theme.value === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", theme.value);
};

const toggleDensity = () => {
  density.value = density.value === "comfortable" ? "compact" : "comfortable";
  document.documentElement.setAttribute("data-density", density.value);
};

const handleAddPatient = () => {
  if (!formNik.value || !formName.value) return;

  patients.value.unshift({
    id: Date.now().toString(),
    queueNo: `A-${Math.floor(100 + Math.random() * 900)}`,
    jknNumber: `000${Math.floor(1000000000 + Math.random() * 9000000000)}`,
    name: formName.value,
    maskedNik: `${formNik.value.slice(0, 6)}******${formNik.value.slice(12)}`,
    poli: formPoli.value,
    status: "Terverifikasi (SEP Terbit)",
  });

  isModalOpen.value = false;
  formNik.value = "";
  formName.value = "";
  alert("Pasien berhasil didaftarkan di sistem Vue 3!");
};
</script>

<template>
  <div
    class="bpjs-admin-layout"
    :class="{ 'sidebar-collapsed': sidebarCollapsed }"
    :data-theme="theme"
    :data-density="density"
  >
    <!-- 1. TOP NAVBAR ADMINLTE -->
    <header class="bpjs-admin-navbar" role="banner">
      <div class="bpjs-navbar-left">
        <button
          type="button"
          class="bpjs-nav-toggle-btn"
          @click="toggleSidebar"
          aria-label="Toggle Sidebar Menu"
        >
          ☰
        </button>
        <ul class="bpjs-navbar-links">
          <li><a href="#" style="color:#009b4d;font-weight:700;">Beranda</a></li>
          <li><a href="#tabel-antrean">Pelayanan Pasien</a></li>
          <li><a href="#verifikasi-kilat">Verifikasi SEP</a></li>
        </ul>
      </div>

      <div class="bpjs-navbar-right">
        <button
          type="button"
          class="bpjs-button bpjs-button--outline"
          style="padding:0.3rem 0.65rem;font-size:0.75rem;"
          @click="toggleTheme"
        >
          {{ theme === 'light' ? '🌙 Gelap' : '☀️ Terang' }}
        </button>
        <button
          type="button"
          class="bpjs-button bpjs-button--outline"
          style="padding:0.3rem 0.65rem;font-size:0.75rem;"
          @click="toggleDensity"
        >
          ⚡ {{ density === 'comfortable' ? 'Ringkas' : 'Nyaman' }}
        </button>

        <span class="bpjs-badge bpjs-badge--success">● VClaim Online</span>

        <div class="bpjs-user-pill">
          <div class="bpjs-user-avatar">DR</div>
          <span>dr. Hendra (FKTP 0124)</span>
        </div>
      </div>
    </header>

    <!-- 2. MAIN SIDEBAR ADMINLTE -->
    <aside class="bpjs-admin-sidebar" role="navigation" aria-label="Menu Utama Faskes">
      <a href="#" class="bpjs-sidebar-brand">
        <div class="bpjs-sidebar-brand-text">
          BPJS <span>Kesehatan</span> — Vue 3
        </div>
      </a>

      <div class="bpjs-sidebar-user">
        <div class="bpjs-sidebar-user-avatar">DR</div>
        <div class="bpjs-sidebar-user-info">
          <div class="bpjs-sidebar-user-name">dr. Hendra, Sp.PD</div>
          <div class="bpjs-sidebar-user-status">Petugas Medis Aktif</div>
        </div>
      </div>

      <nav class="bpjs-sidebar-nav">
        <div class="bpjs-nav-header">Modul Utama Faskes</div>
        <div class="bpjs-nav-item">
          <a href="#" class="bpjs-nav-link active">
            <div class="bpjs-nav-link-content">
              <span class="bpjs-nav-icon">📊</span>
              <span class="bpjs-nav-text">Dashboard Pelayanan</span>
            </div>
            <span class="bpjs-nav-badge bpjs-nav-badge--green">Live</span>
          </a>
        </div>
        <div class="bpjs-nav-item bpjs-treeview open">
          <a href="#" class="bpjs-nav-link">
            <div class="bpjs-nav-link-content">
              <span class="bpjs-nav-icon">👥</span>
              <span class="bpjs-nav-text">Pelayanan Pasien</span>
            </div>
            <span class="bpjs-treeview-arrow">▼</span>
          </a>
          <ul class="bpjs-treeview-menu">
            <li><a href="#tabel-antrean" class="bpjs-treeview-link">● Antrean Pasien Hari Ini</a></li>
            <li><a href="#" @click="isModalOpen = true" class="bpjs-treeview-link">● Registrasi Pasien Baru</a></li>
          </ul>
        </div>
      </nav>
    </aside>

    <!-- 3. CONTENT WRAPPER ADMINLTE -->
    <main class="bpjs-admin-content-wrapper" role="main">
      <section class="bpjs-admin-content-header">
        <div>
          <h1 class="bpjs-content-title">Dashboard Faskes & Verifikasi Pasien JKN</h1>
          <p class="bpjs-content-subtitle">
            Template AdminLTE BPJS Edition berbasis Vue 3 SFC & Vite (Composition API).
          </p>
        </div>
        <nav aria-label="Breadcrumb">
          <ol class="bpjs-breadcrumb">
            <li><a href="#" class="bpjs-link">Beranda</a></li>
            <li aria-current="page">Dashboard Vue 3</li>
          </ol>
        </nav>
      </section>

      <div class="bpjs-admin-content-body">
        <BpjsAlert
          v-if="showAlert"
          type="info"
          title="Integrasi Vue 3 AdminLTE BPJS Edition"
          @close="showAlert = false"
          style="margin-bottom:1.5rem;"
        >
          Dashboard administratif ini 100% menggunakan komponen resmi <code>bpjs.css</code> tanpa dependensi Bootstrap maupun FontAwesome eksternal.
        </BpjsAlert>

        <!-- 4 METRIC INFO BOXES -->
        <section class="bpjs-info-box-grid" aria-label="Metrik Faskes">
          <div class="bpjs-info-box bpjs-info-box--green">
            <div class="bpjs-info-box__icon">👥</div>
            <div class="bpjs-info-box__content">
              <div class="bpjs-info-box__label">Pasien Hari Ini</div>
              <div class="bpjs-info-box__number">1.284</div>
            </div>
          </div>
          <div class="bpjs-info-box bpjs-info-box--amber">
            <div class="bpjs-info-box__icon">💳</div>
            <div class="bpjs-info-box__content">
              <div class="bpjs-info-box__label">Klaim SEP Berjalan</div>
              <div class="bpjs-info-box__number">342</div>
            </div>
          </div>
          <div class="bpjs-info-box bpjs-info-box--blue">
            <div class="bpjs-info-box__icon">⏱️</div>
            <div class="bpjs-info-box__content">
              <div class="bpjs-info-box__label">Kepatuhan SLA Faskes</div>
              <div class="bpjs-info-box__number">99.8%</div>
            </div>
          </div>
          <div class="bpjs-info-box bpjs-info-box--teal">
            <div class="bpjs-info-box__icon">🏥</div>
            <div class="bpjs-info-box__content">
              <div class="bpjs-info-box__label">Sisa Kuota Bed</div>
              <div class="bpjs-info-box__number">48</div>
            </div>
          </div>
        </section>

        <!-- DASHBOARD ROW: TABLE & SIDEBAR -->
        <div class="bpjs-dashboard-row">
          <section id="tabel-antrean" class="bpjs-card">
            <div class="bpjs-card-header-tools">
              <div>
                <h2 class="bpjs-heading-2" style="font-size:1.15rem;margin:0;">Antrean Pasien & Verifikasi SEP</h2>
                <p class="bpjs-text-body" style="font-size:0.75rem;color:#64748b;margin:0.25rem 0 0;">
                  Daftar antrean pasien reaktif Vue 3.
                </p>
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">
              <div style="width:280px;">
                <BpjsInput v-model="search" placeholder="Cari nama atau NIK..." />
              </div>
              <BpjsButton @click="isModalOpen = true">+ Registrasi Pasien Baru</BpjsButton>
            </div>

            <table class="bpjs-table">
              <thead>
                <tr>
                  <th>No. Antrean</th>
                  <th>No. Kartu JKN</th>
                  <th>Nama Lengkap</th>
                  <th>NIK</th>
                  <th>Poliklinik</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="p in filteredPatients" :key="p.id">
                  <td style="font-weight:700;color:#009b4d;">{{ p.queueNo }}</td>
                  <td style="font-family:monospace;font-weight:600;">{{ p.jknNumber }}</td>
                  <td style="font-weight:600;">{{ p.name }}</td>
                  <td style="font-family:monospace;color:#64748b;">{{ p.maskedNik }}</td>
                  <td>{{ p.poli }}</td>
                  <td>
                    <BpjsBadge :variant="p.status.includes('Terverifikasi') ? 'success' : 'warning'">
                      {{ p.status }}
                    </BpjsBadge>
                  </td>
                </tr>
              </tbody>
            </table>
          </section>

          <div class="space-y-4" style="display:flex;flex-direction:column;gap:1.25rem;">
            <BpjsCard title="🔍 Cek NIK Cepat" subtitle="Validasi kepesertaan aktif">
              <form @submit.prevent="alert('NIK terdaftar aktif!')">
                <div style="margin-bottom:0.75rem;">
                  <BpjsInput label="NIK 16 Digit" placeholder="317101******0001" maxlength="16" required />
                </div>
                <BpjsButton type="submit" style="width:100%;">Verifikasi Data</BpjsButton>
              </form>
            </BpjsCard>
          </div>
        </div>
      </div>

      <!-- 4. FOOTER ADMINLTE -->
      <footer class="bpjs-admin-footer">
        <div>Hak Cipta © 2026 <strong>BPJS Kesehatan</strong>. Seluruh hak cipta dilindungi.</div>
        <div><strong>AdminLTE BPJS Edition</strong> • Vue 3 SFC & Vite</div>
      </footer>
    </main>

    <!-- 5. MODAL REGISTRASI PASIEN -->
    <BpjsModal
      :is-open="isModalOpen"
      title="Registrasi Pasien Faskes JKN"
      @close="isModalOpen = false"
    >
      <form @submit.prevent="handleAddPatient" style="display:flex;flex-direction:column;gap:1rem;">
        <BpjsInput v-model="formNik" label="NIK (16 Digit KTP) *" maxlength="16" required />
        <BpjsInput v-model="formName" label="Nama Pasien *" required />
        <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:1rem;">
          <BpjsButton variant="secondary" type="button" @click="isModalOpen = false">Batal</BpjsButton>
          <BpjsButton type="submit">Simpan Pasien</BpjsButton>
        </div>
      </form>
    </BpjsModal>
  </div>
</template>
