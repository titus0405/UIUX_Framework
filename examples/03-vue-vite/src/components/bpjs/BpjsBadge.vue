<script setup lang="ts">
interface Props {
  variant?: "success" | "warning" | "danger" | "outline";
}

withDefaults(defineProps<Props>(), {
  variant: "success",
});
</script>

<template>
  <span :class="['bpjs-badge', `bpjs-badge--${variant}`]">
    <slot />
  </span>
</template>
