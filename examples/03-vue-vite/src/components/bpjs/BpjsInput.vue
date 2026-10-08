<script setup lang="ts">
import { computed } from "vue";

interface Props {
  modelValue?: string | number;
  label?: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  helperText?: string;
  errorMessage?: string;
  id?: string;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: "",
  type: "text",
  required: false,
});

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
}>();

const inputId = computed(() => props.id || `bpjs-input-${Math.random().toString(36).substring(2, 9)}`);
const hasError = computed(() => Boolean(props.errorMessage));

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit("update:modelValue", target.value);
};
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 0.375rem;">
    <label v-if="label" :for="inputId" class="bpjs-label">
      {{ label }} <span v-if="required" style="color: #e53e3e;">*</span>
    </label>
    <input
      :id="inputId"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      :class="['bpjs-input', hasError && 'bpjs-input--error']"
      :aria-invalid="hasError"
      @input="onInput"
    />
    <span v-if="helperText && !hasError" class="bpjs-text-caption" style="color: #64748b;">
      {{ helperText }}
    </span>
    <span v-if="hasError" class="bpjs-text-caption" style="color: #e53e3e; font-weight: 600;">
      {{ errorMessage }}
    </span>
  </div>
</template>
