@props([
    'title' => null,
    'subtitle' => null,
])

<div {{ $attributes->merge(['class' => 'bpjs-card']) }}>
    @if ($title || $subtitle)
        <div style="margin-bottom: 1rem;">
            @if ($title)
                <h3 class="bpjs-heading-3" style="margin: 0 0 0.25rem 0;">{{ $title }}</h3>
            @endif
            @if ($subtitle)
                <p class="bpjs-text-body" style="color: #64748b; margin: 0;">{{ $subtitle }}</p>
            @endif
        </div>
    @endif
    {{ $slot }}
</div>
