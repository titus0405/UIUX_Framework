<x-bpjs.app-layout title="Dashboard Faskes & Verifikasi Pasien JKN (Laravel Blade)">
    <section class="bpjs-admin-content-header">
        <div>
            <h1 class="bpjs-content-title">Dashboard Faskes & Verifikasi Pasien JKN</h1>
            <p class="bpjs-content-subtitle">
                Template AdminLTE BPJS Edition berbasis native Laravel 10/11 Blade Components (<code>&lt;x-bpjs.*&gt;</code>).
            </p>
        </div>
        <nav aria-label="Breadcrumb">
            <ol class="bpjs-breadcrumb">
                <li><a href="#" class="bpjs-link">Beranda</a></li>
                <li aria-current="page">Dashboard Laravel</li>
            </ol>
        </nav>
    </section>

    <div class="bpjs-admin-content-body">
        <x-bpjs.alert type="info" title="Integrasi Laravel Blade AdminLTE BPJS" class="mb-4">
            Dashboard ini mengadopsi struktur AdminLTE ColorlibHQ dan 100% menggunakan komponen resmi <code>bpjs.css</code> tanpa dependensi Bootstrap maupun FontAwesome eksternal.
        </x-bpjs.alert>

        <!-- 4 METRIC INFO BOXES -->
        <section class="bpjs-info-box-grid" aria-label="Metrik Faskes">
            <div class="bpjs-info-box bpjs-info-box--green">
                <div class="bpjs-info-box__icon">👥</div>
                <div class="bpjs-info-box__content">
                    <div class="bpjs-info-box__label">Pasien Hari Ini</div>
                    <div class="bpjs-info-box__number">1.284</div>
                    <div class="bpjs-info-box__meta" style="color:#009b4d;">
                        <span>↑ +14.2%</span>
                        <x-bpjs.badge variant="success">Terlayani</x-bpjs.badge>
                    </div>
                </div>
            </div>

            <div class="bpjs-info-box bpjs-info-box--amber">
                <div class="bpjs-info-box__icon">💳</div>
                <div class="bpjs-info-box__content">
                    <div class="bpjs-info-box__label">Klaim SEP Berjalan</div>
                    <div class="bpjs-info-box__number">342</div>
                    <div class="bpjs-info-box__meta" style="color:#d97706;">
                        <span>⏳ Prioritas</span>
                        <x-bpjs.badge variant="warning">Verifikasi</x-bpjs.badge>
                    </div>
                </div>
            </div>

            <div class="bpjs-info-box bpjs-info-box--blue">
                <div class="bpjs-info-box__icon">⏱️</div>
                <div class="bpjs-info-box__content">
                    <div class="bpjs-info-box__label">Kepatuhan SLA Faskes</div>
                    <div class="bpjs-info-box__number">99.8%</div>
                    <div class="bpjs-info-box__meta" style="color:#003366;">
                        <span>🎯 Target &gt;98%</span>
                        <x-bpjs.badge variant="success">Sesuai BRD</x-bpjs.badge>
                    </div>
                </div>
            </div>

            <div class="bpjs-info-box bpjs-info-box--teal">
                <div class="bpjs-info-box__icon">🏥</div>
                <div class="bpjs-info-box__content">
                    <div class="bpjs-info-box__label">Sisa Kuota Kamar Bed</div>
                    <div class="bpjs-info-box__number">48</div>
                    <div class="bpjs-info-box__meta" style="color:#0078c8;">
                        <span>● Rawat Inap</span>
                        <x-bpjs.badge variant="success">Tersedia</x-bpjs.badge>
                    </div>
                </div>
            </div>
        </section>

        <!-- DASHBOARD ROW: TABLE (COL-8) & QUICK ACTION (COL-4) -->
        <div class="bpjs-dashboard-row">
            <section id="tabel-antrean" class="bpjs-card">
                <div class="bpjs-card-header-tools">
                    <div>
                        <h2 class="bpjs-heading-2" style="font-size:1.15rem;margin:0;">Antrean Pasien & Verifikasi SEP</h2>
                        <p class="bpjs-text-body" style="font-size:0.75rem;color:#64748b;margin:0.25rem 0 0;">
                            Daftar antrean pasien faskes JKN di Laravel Blade.
                        </p>
                    </div>
                </div>

                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">
                    <div style="width:280px;">
                        <input type="search" class="bpjs-input" placeholder="Cari nama atau NIK..." />
                    </div>
                    <x-bpjs.button onclick="document.getElementById('modal-tambah-pasien').classList.add('bpjs-modal--open')">
                        + Registrasi Pasien Baru
                    </x-bpjs.button>
                </div>

                <div style="overflow-x:auto;">
                    <table class="bpjs-table">
                        <thead>
                            <tr>
                                <th>No. Antrean</th>
                                <th>No. Kartu JKN</th>
                                <th>Nama Lengkap</th>
                                <th>NIK</th>
                                <th>Poliklinik</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style="font-weight:700;color:#009b4d;">A-012</td>
                                <td style="font-family:monospace;font-weight:600;">0001234567890</td>
                                <td style="font-weight:600;">Ahmad Dahlan</td>
                                <td style="font-family:monospace;color:#64748b;">317101******0001</td>
                                <td>Poli Penyakit Dalam</td>
                                <td><x-bpjs.badge variant="success">Terverifikasi (SEP Terbit)</x-bpjs.badge></td>
                                <td><x-bpjs.button variant="outline" size="sm">Detail</x-bpjs.button></td>
                            </tr>
                            <tr>
                                <td style="font-weight:700;color:#009b4d;">A-013</td>
                                <td style="font-family:monospace;font-weight:600;">0001987654321</td>
                                <td style="font-weight:600;">Siti Nurhaliza</td>
                                <td style="font-family:monospace;color:#64748b;">320114******0008</td>
                                <td>Poli Gigi & Mulut</td>
                                <td><x-bpjs.badge variant="success">Terverifikasi (SEP Terbit)</x-bpjs.badge></td>
                                <td><x-bpjs.button variant="outline" size="sm">Detail</x-bpjs.button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <div class="space-y-4" style="display:flex;flex-direction:column;gap:1.25rem;">
                <x-bpjs.card title="🔍 Verifikasi NIK Kilat" subtitle="Pengecekan hak eligibilitas faskes">
                    <form method="POST" action="#">
                        @csrf
                        <div style="margin-bottom:0.75rem;">
                            <x-bpjs.input label="NIK (16 Digit)" name="nik" placeholder="317101******0001" maxlength="16" required />
                        </div>
                        <x-bpjs.button type="submit" style="width:100%;">Verifikasi Data</x-bpjs.button>
                    </form>
                </x-bpjs.card>
            </div>
        </div>
    </div>

    <!-- Modal Registrasi Pasien -->
    <x-bpjs.modal id="modal-tambah-pasien" title="Registrasi Pasien Faskes JKN">
        <form action="#" method="POST" id="form-pasien" style="display: flex; flex-direction: column; gap: 1rem;">
            @csrf
            <x-bpjs.input label="NIK (16 Digit) *" name="nik" placeholder="3171012304900001" maxlength="16" required helper-text="Sesuai KTP resmi" />
            <x-bpjs.input label="Nama Lengkap Pasien *" name="nama" placeholder="Nama Pasien" required />
        </form>

        <x-slot:footer>
            <div style="display: flex; justify-content: flex-end; gap: 0.5rem;">
                <x-bpjs.button variant="secondary" onclick="document.getElementById('modal-tambah-pasien').classList.remove('bpjs-modal--open')">
                    Batal
                </x-bpjs.button>
                <x-bpjs.button type="submit" form="form-pasien">
                    Simpan & Terbitkan Antrean
                </x-bpjs.button>
            </div>
        </x-slot:footer>
    </x-bpjs.modal>
</x-bpjs.app-layout>
