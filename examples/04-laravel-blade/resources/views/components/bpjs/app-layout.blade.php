<!DOCTYPE html>
<html lang="id" data-theme="light" data-density="comfortable">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title ?? 'Portal BPJS Kesehatan' }}</title>
    <!-- Stylesheet BPJS Kesehatan Standar BEM -->
    <link rel="stylesheet" href="{{ asset('css/bpjs.css') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
</head>
<body class="bpjs-body">
    <!-- Header App Bar BPJS -->
    <header class="bpjs-app-bar">
        <div style="display: flex; align-items: center; gap: 0.75rem;">
            <span class="bpjs-app-bar__brand" style="font-weight: 800;">
                BPJS <span style="color:#4ade80;">Kesehatan</span> — Laravel / Blade
            </span>
        </div>
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span class="bpjs-badge bpjs-badge--success">Stack 4: Laravel 10/11</span>
        </div>
    </header>

    <main class="bpjs-container" style="padding-top: 2rem; padding-bottom: 3rem;">
        {{ $slot }}
    </main>
</body>
</html>
