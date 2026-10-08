@props([
    'id',
    'title',
    'maxWidth' => '540px',
])

<div id="{{ $id }}" class="bpjs-modal" role="dialog" aria-modal="true" aria-labelledby="{{ $id }}-title" aria-hidden="true">
    <div class="bpjs-modal__overlay" onclick="document.getElementById('{{ $id }}').classList.remove('bpjs-modal--open')"></div>
    <div class="bpjs-modal__dialog" style="max-width: {{ $maxWidth }}; width: 100%; z-index: 1001;">
        <div class="bpjs-modal__header">
            <h2 id="{{ $id }}-title" class="bpjs-heading-2" style="margin: 0;">{{ $title }}</h2>
            <button
                type="button"
                class="bpjs-button bpjs-button--outline"
                style="padding: 0.25rem 0.5rem;"
                onclick="document.getElementById('{{ $id }}').classList.remove('bpjs-modal--open')"
                aria-label="Tutup Dialog"
            >
                ✕
            </button>
        </div>
        <div class="bpjs-modal__body" style="padding: 1.25rem 0;">
            {{ $slot }}
        </div>
        @isset($footer)
            <div class="bpjs-modal__footer">
                {{ $footer }}
            </div>
        @endisset
    </div>
</div>
