<script setup lang="ts">
interface Props {
  type?: "info" | "success" | "warning" | "danger";
  title?: string;
  dismissible?: boolean;
}

withDefaults(defineProps<Props>(), {
  type: "info",
  dismissible: false,
});

defineEmits<{
  (e: "close"): void;
}>();
</script>

<template>
  <div :class="['bpjs-alert', `bpjs-alert--${type}`]" role="alert">
    <div style="flex: 1;">
      <strong v-if="title" style="display: block; margin-bottom: 0.25rem;">{{ title }}</strong>
      <div><slot /></div>
    </div>
    <button
      v-if="dismissible"
      type="button"
      aria-label="Tutup notifikasi"
      style="background: transparent; border: none; cursor: pointer; font-weight: bold; font-size: 1rem; padding: 0 0.5rem;"
      @click="$emit('close')"
    >
      ✕
    </button>
  </div>
</template>
