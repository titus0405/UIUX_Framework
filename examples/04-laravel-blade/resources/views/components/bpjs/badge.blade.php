@props([
    'variant' => 'success',
])

<span {{ $attributes->merge(['class' => "bpjs-badge bpjs-badge--{$variant}"]) }}>
    {{ $slot }}
</span>
