<template>
  <div class="custom-textarea">
    <span class="custom-textarea__label">
      {{ label }}<span v-if="required"> *</span>
    </span>
    <label>
      <textarea
        :placeholder="placeholder"
        :value="modelValue"
        :required="required"
        @input="$emit('update:modelValue', $event.target.value)"
        rows="4"
      ></textarea>
    </label>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  required: { type: Boolean, default: false },
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
.custom-textarea__label {
  display: block;
  font-weight: 500;
  font-size: 14px;
  line-height: 14px;
  color: #0A0A0A;
  margin-bottom: 8px;
}

.custom-textarea label {
  position: relative;
  background: #fff;
  border-radius: 8px;
  display: flex;
  padding: 8px 13px;
  border: 1px solid transparent;
  transition: border-color 0.3s ease;
}

.custom-textarea textarea {
  border: none;
  background: transparent;
  outline: none;
  width: 100%;
  resize: vertical;
  font-family: 'Inter', sans-serif;
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 17px;
  color: #0A0A0A;
  min-height: 80px;
}

.custom-textarea textarea::placeholder {
  color: #717182;
}

.custom-textarea label:hover,
.custom-textarea label:has(textarea:focus) {
  border-color: var(--color-gray);
}
</style>
