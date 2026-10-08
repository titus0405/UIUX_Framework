import React, { useState } from "react";
import {
  BpjsButton,
  BpjsCard,
  BpjsInput,
  BpjsAlert,
  BpjsBadge,
  BpjsModal,
  BpjsTable,
} from "./components/bpjs";

interface Patient {
  id: string;
  jknNumber: string;
  name: string;
  maskedNik: string;
  fktp: string;
  status: "Aktif" | "Nonaktif" | "Mutasi";
}

const INITIAL_PATIENTS: Patient[] = [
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
    name: "Kartini Pratama",
    maskedNik: "320114******0008",
    fktp: "Puskesmas Tebet",
    status: "Aktif",
  },
  {
    id: "3",
    jknNumber: "0002135468792",
    name: "Sudirman Alamsyah",
    maskedNik: "357801******0004",
    fktp: "Klinik Medika Utama",
    status: "Mutasi",
  },
];

export function App() {
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(true);

  // Form State
  const [formNik, setFormNik] = useState("");
  const [formName, setFormName] = useState("");
  const [formFktp, setFormFktp] = useState("");

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.jknNumber.includes(search)
  );

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNik || !formName) return;

    const newPatient: Patient = {
      id: Date.now().toString(),
      jknNumber: `000${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      name: formName,
      maskedNik: `${formNik.slice(0, 6)}******${formNik.slice(12)}`,
      fktp: formFktp || "Klinik Pratama BPJS",
      status: "Aktif",
    };

    setPatients([newPatient, ...patients]);
    setIsModalOpen(false);
    setFormNik("");
    setFormName("");
    setFormFktp("");
  };

  return (
    <div className="bpjs-body" style={{ minHeight: "100vh" }}>
      {/* App Bar */}
      <header className="bpjs-app-bar">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span className="bpjs-app-bar__brand" style={{ fontWeight: 800 }}>
            BPJS <span style="color:#4ade80;">Kesehatan</span> — React / Next.js
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <BpjsBadge variant="success">Stack 2: React 18/19</BpjsBadge>
        </div>
      </header>

      {/* Main Container */}
      <main className="bpjs-container" style={{ paddingTop: "2rem", paddingBottom: "3rem" }}>
        {showAlert && (
          <BpjsAlert
            type="info"
            title="Integrasi React Framework-Agnostic Berhasil"
            onClose={() => setShowAlert(false)}
            style={{ marginBottom: "1.5rem" }}
          >
            Pustaka komponen React di bawah ini menggunakan murni kelas BEM <code>bpjs.css</code> tanpa dependensi CSS eksternal seperti Tailwind atau CSS-in-JS.
          </BpjsAlert>
        )}

        {/* Toolbar & Filter */}
        <BpjsCard
          title="Manajemen Peserta JKN (React Component)"
          subtitle="Contoh implementasi state reaktif hooks (useState) pada ekosistem Design System BPJS Kesehatan."
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "1.25rem" }}>
            <div style={{ width: "280px" }}>
              <BpjsInput
                placeholder="Cari nama atau No. JKN..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <BpjsButton onClick={() => setIsModalOpen(true)}>
              + Daftarkan Pasien Baru
            </BpjsButton>
          </div>

          {/* Table */}
          <BpjsTable>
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
              {filteredPatients.map((p) => (
                <tr key={p.id}>
                  <td style={{ fontWeight: 600 }}>{p.jknNumber}</td>
                  <td>{p.name}</td>
                  <td style={{ fontFamily: "monospace" }}>{p.maskedNik}</td>
                  <td>{p.fktp}</td>
                  <td>
                    <BpjsBadge variant={p.status === "Aktif" ? "success" : "warning"}>
                      {p.status}
                    </BpjsBadge>
                  </td>
                  <td>
                    <BpjsButton
                      variant="outline"
                      size="sm"
                      onClick={() => alert(`Detail Pasien: ${p.name}`)}
                    >
                      Detail
                    </BpjsButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </BpjsTable>
        </BpjsCard>
      </main>

      {/* Modal Dialog */}
      <BpjsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Formulir Pendaftaran Pasien"
        footer={
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
            <BpjsButton variant="secondary" onClick={() => setIsModalOpen(false)}>
              Batal
            </BpjsButton>
            <BpjsButton type="submit" form="add-patient-form">
              Simpan Pasien
            </BpjsButton>
          </div>
        }
      >
        <form id="add-patient-form" onSubmit={handleAddPatient} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <BpjsInput
            label="Nomor Induk Kependudukan (NIK)"
            placeholder="16 digit angka KTP"
            value={formNik}
            onChange={(e) => setFormNik(e.target.value)}
            maxLength={16}
            required
            helperText="Data NIK dilindungi oleh UU PDP No. 27/2022"
          />
          <BpjsInput
            label="Nama Lengkap Pasien"
            placeholder="Sesuai kartu identitas resmi"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            required
          />
          <BpjsInput
            label="Faskes Tingkat Pertama (FKTP)"
            placeholder="Contoh: Puskesmas Menteng"
            value={formFktp}
            onChange={(e) => setFormFktp(e.target.value)}
          />
        </form>
      </BpjsModal>
    </div>
  );
}

export default App;
