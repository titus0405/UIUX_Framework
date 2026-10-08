@props([
    'label' => null,
    'name',
    'id' => null,
    'type' => 'text',
    'placeholder' => '',
    'required' => false,
    'helperText' => null,
    'value' => null,
])

@php
    $inputId = $id ?? $name;
    $hasError = $errors->has($name) ?? false;
    $classes = trim("bpjs-input " . ($hasError ? 'bpjs-input--error ' : '') . ($attributes->get('class') ?? ''));
@endphp

<div style="display: flex; flex-direction: column; gap: 0.375rem;">
    @if ($label)
        <label for="{{ $inputId }}" class="bpjs-label">
            {{ $label }}
            @if ($required)
                <span style="color: #e53e3e;">*</span>
            @endif
        </label>
    @endif

    <input
        type="{{ $type }}"
        name="{{ $name }}"
        id="{{ $inputId }}"
        value="{{ old($name, $value) }}"
        placeholder="{{ $placeholder }}"
        {{ $required ? 'required' : '' }}
        {{ $attributes->merge(['class' => $classes]) }}
    />

    @if ($helperText && !$hasError)
        <span class="bpjs-text-caption" style="color: #64748b;">{{ $helperText }}</span>
    @endif

    @error($name)
        <span class="bpjs-text-caption" style="color: #e53e3e; font-weight: 600;">{{ $message }}</span>
    @enderror
</div>
