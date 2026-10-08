<script setup lang="ts">
interface Props {
  title?: string;
  subtitle?: string;
}

defineProps<Props>();
</script>

<template>
  <div class="bpjs-card">
    <div v-if="title || subtitle" style="margin-bottom: 1rem;">
      <h3 v-if="title" class="bpjs-heading-3" style="margin: 0 0 0.25rem 0;">{{ title }}</h3>
      <p v-if="subtitle" class="bpjs-text-body" style="color: #64748b; margin: 0;">{{ subtitle }}</p>
    </div>
    <slot />
  </div>
</template>
