<script setup lang="ts">
import { ref, computed } from "vue";
import BpjsButton from "./components/bpjs/BpjsButton.vue";
import BpjsCard from "./components/bpjs/BpjsCard.vue";
import BpjsInput from "./components/bpjs/BpjsInput.vue";
import BpjsAlert from "./components/bpjs/BpjsAlert.vue";
import BpjsBadge from "./components/bpjs/BpjsBadge.vue";
import BpjsModal from "./components/bpjs/BpjsModal.vue";

interface Patient {
  id: string;
  jknNumber: string;
  name: string;
  maskedNik: string;
  fktp: string;
  status: "Aktif" | "Nonaktif" | "Mutasi";
}

const patients = ref<Patient[]>([
  {
    id: "1",
    jknNumber: "0001234567890",
    name: "Dr. Sutomo",
    maskedNik: "317101******0001",
    fktp: "Klinik Pratama Sehat 1",
    status: "Aktif",
  },
  {
    id: "2",
    jknNumber: "0001987654321",
    name: "Dewi Sartika",
    maskedNik: "320114******0008",
    fktp: "Puskesmas Tebet",
    status: "Aktif",
  },
  {
    id: "3",
    jknNumber: "0002135468792",
    name: "Bung Hatta",
    maskedNik: "357801******0004",
    fktp: "Klinik Medika Sejahtera",
    status: "Mutasi",
  },
]);

const search = ref("");
const isModalOpen = ref(false);
const showAlert = ref(true);

const formNik = ref("");
const formName = ref("");
const formFktp = ref("");

const filteredPatients = computed(() =>
  patients.value.filter(
    (p) =>
      p.name.toLowerCase().includes(search.value.toLowerCase()) ||
      p.jknNumber.includes(search.value)
  )
);

const handleAddPatient = () => {
  if (!formNik.value || !formName.value) return;

  patients.value.unshift({
    id: Date.now().toString(),
    jknNumber: `000${Math.floor(1000000000 + Math.random() * 9000000000)}`,
    name: formName.value,
    maskedNik: `${formNik.value.slice(0, 6)}******${formNik.value.slice(12)}`,
    fktp: formFktp.value || "Klinik Pratama BPJS",
    status: "Aktif",
  });

  isModalOpen.value = false;
  formNik.value = "";
  formName.value = "";
  formFktp.value = "";
};
</script>

<template>
  <div class="bpjs-body" style="min-height: 100vh;">
    <!-- App Bar -->
    <header class="bpjs-app-bar">
      <div style="display: flex; align-items: center; gap: 0.75rem;">
        <span class="bpjs-app-bar__brand" style="font-weight: 800;">
          BPJS <span style="color:#4ade80;">Kesehatan</span> — Vue 3 / Vite
        </span>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <BpjsBadge variant="success">Stack 3: Vue 3 Composition API</BpjsBadge>
      </div>
    </header>

    <!-- Main Container -->
    <main class="bpjs-container" style="padding-top: 2rem; padding-bottom: 3rem;">
      <BpjsAlert
        v-if="showAlert"
        type="info"
        title="Integrasi Vue 3 SFC Framework-Agnostic"
        dismissible
        style="margin-bottom: 1.5rem;"
        @close="showAlert = false"
      >
        Komponen Single File Components (SFC) ini memanfaatkan reactivity <code>ref()</code> dan <code>computed()</code> terhubung langsung dengan CSS BEM <code>bpjs.css</code>.
      </BpjsAlert>

      <BpjsCard
        title="Pelayanan Pasien JKN (Vue 3)"
        subtitle="Kelola status faskes peserta dengan reactivity modern Vue 3."
      >
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.25rem;">
          <div style="width: 280px;">
            <BpjsInput
              v-model="search"
              placeholder="Cari nama atau No. JKN..."
            />
          </div>
          <BpjsButton @click="isModalOpen = true">
            + Daftarkan Pasien Baru
          </BpjsButton>
        </div>

        <div style="overflow-x: auto; width: 100%;">
          <table class="bpjs-table">
            <thead>
              <tr>
                <th>No. Kartu JKN</th>
                <th>Nama Pasien</th>
                <th>NIK (Disensor UU PDP)</th>
                <th>Faskes Terdaftar</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in filteredPatients" :key="p.id">
                <td style="font-weight: 600;">{{ p.jknNumber }}</td>
                <td>{{ p.name }}</td>
                <td style="font-family: monospace;">{{ p.maskedNik }}</td>
                <td>{{ p.fktp }}</td>
                <td>
                  <BpjsBadge :variant="p.status === 'Aktif' ? 'success' : 'warning'">
                    {{ p.status }}
                  </BpjsBadge>
                </td>
                <td>
                  <BpjsButton variant="outline" size="sm" @click="alert(`Detail: ${p.name}`)">
                    Detail
                  </BpjsButton>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </BpjsCard>
    </main>

    <!-- Modal Form -->
    <BpjsModal
      v-model="isModalOpen"
      title="Form Registrasi Pasien (Vue 3)"
    >
      <form id="vue-add-patient-form" style="display: flex; flex-direction: column; gap: 1rem;" @submit.prevent="handleAddPatient">
        <BpjsInput
          v-model="formNik"
          label="Nomor Induk Kependudukan (NIK)"
          placeholder="16 digit angka KTP"
          maxlength="16"
          required
          helper-text="Data NIK dilindungi oleh UU PDP No. 27/2022"
        />
        <BpjsInput
          v-model="formName"
          label="Nama Lengkap Pasien"
          placeholder="Sesuai kartu identitas resmi"
          required
        />
        <BpjsInput
          v-model="formFktp"
          label="Faskes Tingkat Pertama (FKTP)"
          placeholder="Contoh: Puskesmas Menteng"
        />
      </form>
      <template #footer>
        <div style="display: flex; justify-content: flex-end; gap: 0.5rem;">
          <BpjsButton variant="secondary" @click="isModalOpen = false">Batal</BpjsButton>
          <BpjsButton type="submit" form="vue-add-patient-form">Simpan Data</BpjsButton>
        </div>
      </template>
    </BpjsModal>
  </div>
</template>
