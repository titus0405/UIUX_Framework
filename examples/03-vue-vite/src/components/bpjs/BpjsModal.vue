<script setup lang="ts">
import { watch } from "vue";

interface Props {
  modelValue: boolean;
  title: string;
  maxWidth?: string;
}

const props = withDefaults(defineProps<Props>(), {
  maxWidth: "540px",
});

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void;
}>();

const close = () => {
  emit("update:modelValue", false);
};

// Handle Escape key
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === "Escape" && props.modelValue) {
    close();
  }
};

watch(() => props.modelValue, (isOpen) => {
  if (isOpen) {
    window.addEventListener("keydown", onKeydown);
  } else {
    window.removeEventListener("keydown", onKeydown);
  }
});
</script>

<template>
  <div
    v-if="modelValue"
    class="bpjs-modal bpjs-modal--open"
    role="dialog"
    aria-modal="true"
  >
    <div class="bpjs-modal__overlay" @click="close" />
    <div class="bpjs-modal__dialog" :style="{ maxWidth, width: '100%', zIndex: 1001 }">
      <div class="bpjs-modal__header">
        <h2 class="bpjs-heading-2" style="margin: 0;">{{ title }}</h2>
        <button
          type="button"
          class="bpjs-button bpjs-button--outline"
          style="padding: 0.25rem 0.5rem;"
          aria-label="Tutup Dialog"
          @click="close"
        >
          ✕
        </button>
      </div>
      <div class="bpjs-modal__body" style="padding: 1.25rem 0;">
        <slot />
      </div>
      <div v-if="$slots.footer" class="bpjs-modal__footer">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>
