@props([
    'type' => 'info',
    'title' => null,
])

<div {{ $attributes->merge(['class' => "bpjs-alert bpjs-alert--{$type}"]) }} role="alert">
    <div>
        @if ($title)
            <strong style="display: block; margin-bottom: 0.25rem;">{{ $title }}</strong>
        @endif
        <div>{{ $slot }}</div>
    </div>
</div>
