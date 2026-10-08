<x-bpjs.app-layout title="Data Peserta JKN — BPJS Kesehatan (Laravel)">
    <x-bpjs.alert type="info" title="Integrasi Laravel Blade Components" class="mb-4">
        Contoh view ini menggunakan komponen bawaan Blade <code>&lt;x-bpjs.*&gt;</code> yang langsung terintegrasi dengan validasi session Laravel <code>old()</code> dan <code>@error</code>.
    </x-bpjs.alert>

    <x-bpjs.card title="Daftar Pelayanan Pasien Faskes (Laravel 10/11)" subtitle="Tampilan data peserta JKN dengan Blade template engine.">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
            <div style="width: 280px;">
                <input type="search" class="bpjs-input" placeholder="Cari nama atau NIK..." />
            </div>
            <x-bpjs.button onclick="document.getElementById('modal-tambah-pasien').classList.add('bpjs-modal--open')">
                + Tambah Pasien Baru
            </x-bpjs.button>
        </div>

        <div style="overflow-x: auto; width: 100%;">
            <table class="bpjs-table">
                <thead>
                    <tr>
                        <th>No. Kartu JKN</th>
                        <th>Nama Peserta</th>
                        <th>NIK (Disensor)</th>
                        <th>Kelas Rawat</th>
                        <th>Status</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="font-weight: 600;">0001234567890</td>
                        <td>Ahmad Dahlan</td>
                        <td style="font-family: monospace;">317101******0001</td>
                        <td>Kelas 1</td>
                        <td><x-bpjs.badge variant="success">Aktif</x-bpjs.badge></td>
                        <td>
                            <x-bpjs.button variant="outline" size="sm">Detail</x-bpjs.button>
                        </td>
                    </tr>
                    <tr>
                        <td style="font-weight: 600;">0001987654321</td>
                        <td>Dewi Sartika</td>
                        <td style="font-family: monospace;">320114******0008</td>
                        <td>Kelas 2</td>
                        <td><x-bpjs.badge variant="success">Aktif</x-bpjs.badge></td>
                        <td>
                            <x-bpjs.button variant="outline" size="sm">Detail</x-bpjs.button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </x-bpjs.card>

    <!-- Modal Registrasi Pasien -->
    <x-bpjs.modal id="modal-tambah-pasien" title="Registrasi Pasien Baru">
        <form action="#" method="POST" id="form-pasien" style="display: flex; flex-direction: column; gap: 1rem;">
            @csrf
            <x-bpjs.input label="NIK (16 Digit)" name="nik" placeholder="3171012304900001" required helper-text="Sesuai KTP resmi" />
            <x-bpjs.input label="Nama Lengkap" name="nama" placeholder="Nama Pasien" required />
            <x-bpjs.input label="Nomor HP / WhatsApp" name="telepon" placeholder="08123456789" />
        </form>

        <x-slot:footer>
            <div style="display: flex; justify-content: flex-end; gap: 0.5rem;">
                <x-bpjs.button variant="secondary" onclick="document.getElementById('modal-tambah-pasien').classList.remove('bpjs-modal--open')">
                    Batal
                </x-bpjs.button>
                <x-bpjs.button type="submit" form="form-pasien">
                    Simpan Pasien
                </x-bpjs.button>
            </div>
        </x-slot:footer>
    </x-bpjs.modal>
</x-bpjs.app-layout>
