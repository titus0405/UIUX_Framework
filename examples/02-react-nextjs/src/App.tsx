import React, { useState } from "react";
import "./bpjs-adminlte.css";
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
  queueNo: string;
  jknNumber: string;
  name: string;
  maskedNik: string;
  poli: string;
  status: "Terverifikasi (SEP Terbit)" | "Menunggu Validasi" | "Dalam Antrean";
}

const INITIAL_PATIENTS: Patient[] = [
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
  {
    id: "4",
    queueNo: "C-021",
    jknNumber: "0003456789123",
    name: "Dewi Sartika",
    maskedNik: "327305******0002",
    poli: "Poli Anak",
    status: "Terverifikasi (SEP Terbit)",
  },
];

export function App() {
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [search, setSearch] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(true);

  // Form State
  const [formNik, setFormNik] = useState("");
  const [formName, setFormName] = useState("");
  const [formPoli, setFormPoli] = useState("Poli Umum");

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.jknNumber.includes(search) ||
      p.queueNo.toLowerCase().includes(search.toLowerCase())
  );

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  const toggleDensity = () => {
    const nextDensity = density === "comfortable" ? "compact" : "comfortable";
    setDensity(nextDensity);
    document.documentElement.setAttribute("data-density", nextDensity);
  };

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNik || !formName) return;

    const newPatient: Patient = {
      id: Date.now().toString(),
      queueNo: `A-${Math.floor(100 + Math.random() * 900)}`,
      jknNumber: `000${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      name: formName,
      maskedNik: `${formNik.slice(0, 6)}******${formNik.slice(12)}`,
      poli: formPoli,
      status: "Terverifikasi (SEP Terbit)",
    };

    setPatients([newPatient, ...patients]);
    setIsModalOpen(false);
    setFormNik("");
    setFormName("");
    alert("Pasien berhasil didaftarkan dan antrean baru diterbitkan!");
  };

  return (
    <div
      className={`bpjs-admin-layout ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}
      data-theme={theme}
      data-density={density}
    >
      {/* 1. TOP NAVBAR ADMINLTE */}
      <header className="bpjs-admin-navbar" role="banner">
        <div className="bpjs-navbar-left">
          <button
            type="button"
            className="bpjs-nav-toggle-btn"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label="Toggle Sidebar Menu"
            title="Sembunyikan/Tampilkan Menu Sidebar"
          >
            ☰
          </button>
          <ul className="bpjs-navbar-links">
            <li><a href="#" style={{ color: "#009b4d", fontWeight: 700 }}>Beranda</a></li>
            <li><a href="#tabel-antrean">Pelayanan Pasien</a></li>
            <li><a href="#verifikasi-kilat">Verifikasi SEP</a></li>
          </ul>
        </div>

        <div className="bpjs-navbar-right">
          <button
            type="button"
            className="bpjs-button bpjs-button--outline"
            style={{ padding: "0.3rem 0.65rem", fontSize: "0.75rem" }}
            onClick={toggleTheme}
            title="Beralih Tema Terang/Gelap"
          >
            {theme === "light" ? "🌙 Gelap" : "☀️ Terang"}
          </button>
          <button
            type="button"
            className="bpjs-button bpjs-button--outline"
            style={{ padding: "0.3rem 0.65rem", fontSize: "0.75rem" }}
            onClick={toggleDensity}
            title="Beralih Kerapatan Antarmuka"
          >
            ⚡ {density === "comfortable" ? "Ringkas" : "Nyaman"}
          </button>

          <span className="bpjs-badge bpjs-badge--success" title="Bridging VClaim v2.0 Aktif">
            ● VClaim Online
          </span>

          <div className="bpjs-user-pill">
            <div className="bpjs-user-avatar">DR</div>
            <span>dr. Hendra (FKTP 0124)</span>
          </div>
        </div>
      </header>

      {/* 2. MAIN SIDEBAR ADMINLTE */}
      <aside className="bpjs-admin-sidebar" role="navigation" aria-label="Menu Utama Faskes">
        <a href="#" className="bpjs-sidebar-brand" title="Portal Faskes BPJS Kesehatan">
          <div className="bpjs-sidebar-brand-text">
            BPJS <span>Kesehatan</span> — React
          </div>
        </a>

        <div className="bpjs-sidebar-user">
          <div className="bpjs-sidebar-user-avatar">DR</div>
          <div className="bpjs-sidebar-user-info">
            <div className="bpjs-sidebar-user-name">dr. Hendra, Sp.PD</div>
            <div className="bpjs-sidebar-user-status">Petugas Medis Aktif</div>
          </div>
        </div>

        <nav className="bpjs-sidebar-nav">
          <div className="bpjs-nav-header">Modul Utama Faskes</div>
          <div className="bpjs-nav-item">
            <a href="#" className="bpjs-nav-link active">
              <div className="bpjs-nav-link-content">
                <span className="bpjs-nav-icon">📊</span>
                <span className="bpjs-nav-text">Dashboard Pelayanan</span>
              </div>
              <span className="bpjs-nav-badge bpjs-nav-badge--green">Live</span>
            </a>
          </div>

          <div className="bpjs-nav-item bpjs-treeview open">
            <a href="#" className="bpjs-nav-link">
              <div className="bpjs-nav-link-content">
                <span className="bpjs-nav-icon">👥</span>
                <span className="bpjs-nav-text">Pelayanan Pasien</span>
              </div>
              <span className="bpjs-treeview-arrow">▼</span>
            </a>
            <ul className="bpjs-treeview-menu">
              <li><a href="#tabel-antrean" className="bpjs-treeview-link">● Antrean Pasien Hari Ini</a></li>
              <li><a href="#" onClick={() => setIsModalOpen(true)} className="bpjs-treeview-link">● Registrasi Pasien Baru</a></li>
            </ul>
          </div>
        </nav>
      </aside>

      {/* 3. CONTENT WRAPPER ADMINLTE */}
      <main className="bpjs-admin-content-wrapper" role="main">
        <section className="bpjs-admin-content-header">
          <div>
            <h1 className="bpjs-content-title">Dashboard Faskes & Verifikasi Pasien JKN</h1>
            <p className="bpjs-content-subtitle">
              Template AdminLTE BPJS Edition berbasis React 18/19 & Next.js (TypeScript TSX).
            </p>
          </div>
          <nav aria-label="Breadcrumb">
            <ol className="bpjs-breadcrumb">
              <li><a href="#" className="bpjs-link">Beranda</a></li>
              <li><a href="#" className="bpjs-link">Pelayanan FKTP</a></li>
              <li aria-current="page">Dashboard React</li>
            </ol>
          </nav>
        </section>

        <div className="bpjs-admin-content-body">
          {showAlert && (
            <BpjsAlert
              type="info"
              title="Integrasi React AdminLTE BPJS Edition"
              onClose={() => setShowAlert(false)}
              style={{ marginBottom: "1.5rem" }}
            >
              Dashboard administratif ini mengadopsi arsitektur ColorlibHQ/AdminLTE dan 100% menggunakan komponen resmi <code>bpjs.css</code> tanpa dependensi Bootstrap maupun FontAwesome eksternal.
            </BpjsAlert>
          )}

          {/* 4 METRIC INFO BOXES */}
          <section className="bpjs-info-box-grid" aria-label="Metrik Ringkasan Faskes">
            <div className="bpjs-info-box bpjs-info-box--green">
              <div className="bpjs-info-box__icon">👥</div>
              <div className="bpjs-info-box__content">
                <div className="bpjs-info-box__label">Pasien Hari Ini</div>
                <div className="bpjs-info-box__number">1.284</div>
                <div className="bpjs-info-box__meta" style={{ color: "#009b4d" }}>
                  <span>↑ +14.2%</span>
                  <BpjsBadge variant="success">Terlayani</BpjsBadge>
                </div>
              </div>
            </div>

            <div className="bpjs-info-box bpjs-info-box--amber">
              <div className="bpjs-info-box__icon">💳</div>
              <div className="bpjs-info-box__content">
                <div className="bpjs-info-box__label">Klaim SEP Berjalan</div>
                <div className="bpjs-info-box__number">342</div>
                <div className="bpjs-info-box__meta" style={{ color: "#d97706" }}>
                  <span>⏳ Prioritas</span>
                  <BpjsBadge variant="warning">Verifikasi</BpjsBadge>
                </div>
              </div>
            </div>

            <div className="bpjs-info-box bpjs-info-box--blue">
              <div className="bpjs-info-box__icon">⏱️</div>
              <div className="bpjs-info-box__content">
                <div className="bpjs-info-box__label">Kepatuhan SLA Faskes</div>
                <div className="bpjs-info-box__number">99.8%</div>
                <div className="bpjs-info-box__meta" style={{ color: "#003366" }}>
                  <span>🎯 Target &gt;98%</span>
                  <BpjsBadge variant="success">Sesuai BRD</BpjsBadge>
                </div>
              </div>
            </div>

            <div className="bpjs-info-box bpjs-info-box--teal">
              <div className="bpjs-info-box__icon">🏥</div>
              <div className="bpjs-info-box__content">
                <div className="bpjs-info-box__label">Sisa Kuota Kamar Bed</div>
                <div className="bpjs-info-box__number">48</div>
                <div className="bpjs-info-box__meta" style={{ color: "#0078c8" }}>
                  <span>● Rawat Inap</span>
                  <BpjsBadge variant="success">Tersedia</BpjsBadge>
                </div>
              </div>
            </div>
          </section>

          {/* DASHBOARD ROW: TABLE (COL-8) & QUICK ACTION (COL-4) */}
          <div className="bpjs-dashboard-row">
            <section id="tabel-antrean" className="bpjs-card">
              <div className="bpjs-card-header-tools">
                <div>
                  <h2 className="bpjs-heading-2" style={{ fontSize: "1.15rem", margin: 0 }}>
                    Antrean Pasien & Verifikasi SEP
                  </h2>
                  <p className="bpjs-text-body" style={{ fontSize: "0.75rem", color: "#64748b", margin: "0.25rem 0 0" }}>
                    Daftar pasien aktif yang sedang mengantre di poliklinik faskes.
                  </p>
                </div>
                <div className="bpjs-card-tools-actions">
                  <button type="button" className="bpjs-tool-btn" onClick={() => setPatients([...INITIAL_PATIENTS])}>
                    🔄 Refresh
                  </button>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1rem" }}>
                <div style={{ width: "280px" }}>
                  <BpjsInput
                    placeholder="Cari nama, NIK, atau no antrean..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <BpjsButton onClick={() => setIsModalOpen(true)}>
                  + Registrasi Pasien Baru
                </BpjsButton>
              </div>

              <BpjsTable>
                <thead>
                  <tr>
                    <th>No. Antrean</th>
                    <th>No. Kartu JKN</th>
                    <th>Nama Lengkap</th>
                    <th>NIK</th>
                    <th>Poliklinik</th>
                    <th>Status Eligibilitas</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPatients.map((p) => (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 700, color: "#009b4d" }}>{p.queueNo}</td>
                      <td style={{ fontFamily: "monospace", fontWeight: 600 }}>{p.jknNumber}</td>
                      <td style={{ fontWeight: 600 }}>{p.name}</td>
                      <td style={{ fontFamily: "monospace", color: "#64748b" }}>{p.maskedNik}</td>
                      <td>{p.poli}</td>
                      <td>
                        <BpjsBadge variant={p.status.includes("Terverifikasi") ? "success" : "warning"}>
                          {p.status}
                        </BpjsBadge>
                      </td>
                      <td>
                        <div className="bpjs-button-group">
                          <BpjsButton variant="outline" size="sm" onClick={() => alert(`Pasien: ${p.name}`)}>
                            Detail
                          </BpjsButton>
                          <BpjsButton size="sm" onClick={() => alert(`Memanggil Antrean ${p.queueNo} (${p.name})`)}>
                            Panggil
                          </BpjsButton>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </BpjsTable>
            </section>

            <div className="space-y-4" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <BpjsCard title="🔍 Verifikasi NIK Kilat" subtitle="Pengecekan hak faskes peserta JKN">
                <form onSubmit={(e) => { e.preventDefault(); alert("Data NIK terverifikasi aktif!"); }}>
                  <div style={{ marginBottom: "0.75rem" }}>
                    <BpjsInput label="Nomor Induk Kependudukan (16 Digit)" placeholder="317101******0001" maxLength={16} required />
                  </div>
                  <BpjsButton type="submit" style={{ width: "100%" }}>
                    Verifikasi Data Peserta
                  </BpjsButton>
                </form>
              </BpjsCard>

              <BpjsCard title="📡 Status Koneksi BPJS Trust">
                <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", fontSize: "0.8125rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem", background: "#f8fafc", borderRadius: 8 }}>
                    <span>VClaim API v2.0</span>
                    <BpjsBadge variant="success">Online (18ms)</BpjsBadge>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem", background: "#f8fafc", borderRadius: 8 }}>
                    <span>P-Care Antrean</span>
                    <BpjsBadge variant="success">Online (24ms)</BpjsBadge>
                  </div>
                </div>
              </BpjsCard>
            </div>
          </div>
        </div>

        {/* 4. FOOTER ADMINLTE */}
        <footer className="bpjs-admin-footer">
          <div>Hak Cipta © 2026 <strong>BPJS Kesehatan</strong>. Seluruh hak cipta dilindungi undang-undang.</div>
          <div><strong>AdminLTE BPJS Edition</strong> • React 18/19 & Next.js 14</div>
        </footer>
      </main>

      {/* 5. MODAL REGISTRASI PASIEN */}
      <BpjsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Registrasi Pasien Faskes JKN"
        footer={
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
            <BpjsButton variant="secondary" onClick={() => setIsModalOpen(false)}>
              Batal
            </BpjsButton>
            <BpjsButton type="submit" form="add-patient-form">
              Simpan & Terbitkan Antrean
            </BpjsButton>
          </div>
        }
      >
        <form id="add-patient-form" onSubmit={handleAddPatient} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <BpjsInput
            label="NIK (16 Digit KTP) *"
            placeholder="Contoh: 3171012304900001"
            value={formNik}
            onChange={(e) => setFormNik(e.target.value)}
            maxLength={16}
            required
          />
          <BpjsInput
            label="Nama Lengkap Pasien *"
            placeholder="Masukkan nama sesuai KTP"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            required
          />
          <div>
            <label className="bpjs-label">Poliklinik Tujuan *</label>
            <select
              className="bpjs-select"
              value={formPoli}
              onChange={(e) => setFormPoli(e.target.value)}
              required
            >
              <option value="Poli Umum">Poli Umum</option>
              <option value="Poli Gigi">Poli Gigi & Mulut</option>
              <option value="Poli Anak">Poli Anak</option>
              <option value="Poli Penyakit Dalam">Poli Penyakit Dalam</option>
            </select>
          </div>
        </form>
      </BpjsModal>
    </div>
  );
}

export default App;
