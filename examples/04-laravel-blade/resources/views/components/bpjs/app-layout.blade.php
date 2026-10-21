<!DOCTYPE html>
<html lang="id" data-theme="light" data-density="comfortable">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title ?? 'Portal Faskes AdminLTE — BPJS Kesehatan' }}</title>
    <!-- Stylesheet BPJS Kesehatan & Layout AdminLTE BPJS Edition -->
    <link rel="stylesheet" href="{{ asset('css/bpjs.css') }}">
    <link rel="stylesheet" href="{{ asset('css/bpjs-adminlte.css') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
</head>
<body class="bpjs-body">
    <div class="bpjs-admin-layout" id="adminlte-layout">
        <div class="bpjs-sidebar-backdrop" onclick="document.getElementById('adminlte-layout').classList.remove('mobile-sidebar-open')"></div>

        <!-- 1. TOP NAVBAR ADMINLTE -->
        <header class="bpjs-admin-navbar" role="banner">
            <div class="bpjs-navbar-left">
                <button type="button" class="bpjs-nav-toggle-btn" onclick="document.getElementById('adminlte-layout').classList.toggle('sidebar-collapsed')" aria-label="Toggle Sidebar Menu">
                    ☰
                </button>
                <ul class="bpjs-navbar-links">
                    <li><a href="#" style="color:#009b4d;font-weight:700;">Beranda</a></li>
                    <li><a href="#tabel-antrean">Pelayanan Pasien</a></li>
                    <li><a href="#verifikasi-kilat">Verifikasi SEP</a></li>
                </ul>
            </div>

            <div class="bpjs-navbar-right">
                <button type="button" class="bpjs-button bpjs-button--outline" style="padding:0.3rem 0.65rem;font-size:0.75rem;" onclick="toggleTheme()">
                    🌙 Gelap
                </button>
                <button type="button" class="bpjs-button bpjs-button--outline" style="padding:0.3rem 0.65rem;font-size:0.75rem;" onclick="toggleDensity()">
                    ⚡ Ringkas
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
                    BPJS <span>Kesehatan</span> — Laravel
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
                        <li><a href="#" onclick="document.getElementById('modal-tambah-pasien').classList.add('bpjs-modal--open')" class="bpjs-treeview-link">● Registrasi Pasien Baru</a></li>
                    </ul>
                </div>
            </nav>
        </aside>

        <!-- 3. CONTENT WRAPPER ADMINLTE -->
        <main class="bpjs-admin-content-wrapper" role="main">
            {{ $slot }}

            <!-- 4. FOOTER ADMINLTE -->
            <footer class="bpjs-admin-footer">
                <div>Hak Cipta © 2026 <strong>BPJS Kesehatan</strong>. Seluruh hak cipta dilindungi.</div>
                <div><strong>AdminLTE BPJS Edition</strong> • Laravel 10/11 & Blade Components</div>
            </footer>
        </main>
    </div>

    <script>
        function toggleTheme() {
            const html = document.documentElement;
            const current = html.getAttribute('data-theme') || 'light';
            html.setAttribute('data-theme', current === 'light' ? 'dark' : 'light');
        }
        function toggleDensity() {
            const html = document.documentElement;
            const current = html.getAttribute('data-density') || 'comfortable';
            html.setAttribute('data-density', current === 'comfortable' ? 'compact' : 'comfortable');
        }
    </script>
</body>
</html>
