@props([
    'variant' => 'primary',
    'size' => 'md',
    'type' => 'button',
])

@php
    $variantClass = $variant !== 'primary' ? 'bpjs-button--' . $variant : '';
    $sizeClass = $size !== 'md' ? 'bpjs-button--' . $size : '';
    $classes = trim("bpjs-button {$variantClass} {$sizeClass} " . ($attributes->get('class') ?? ''));
@endphp

<button type="{{ $type }}" {{ $attributes->merge(['class' => $classes]) }}>
    {{ $slot }}
</button>
