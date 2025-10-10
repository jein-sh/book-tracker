<template>
  <div :class="['custom-input', { 'custom-input--error': error }]">
    <span class="custom-input__label">{{ label }}<span v-if="required"> *</span></span>
    <label>
      <input
        :type="isPassword ? currentType : type"
        :name="name"
        :placeholder="placeholder"
        :value="modelValue"
        :required="required"
        v-bind="$attrs"
        @input="$emit('update:modelValue', $event.target.value)"
      />
      <button v-if="isPassword" class="custom-input__btn" type="button" @click="toggleType">
        <inline-svg v-if="currentType === 'password'" :src="eyeCloseIcon" />
        <inline-svg v-else :src="eyeOpenIcon" />
      </button>
    </label>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
  const eyeCloseIcon = new URL('@/assets/svg/eye-close.svg', import.meta.url).href
  const eyeOpenIcon = new URL('@/assets/svg/eye-open.svg', import.meta.url).href

  const props = defineProps({
    modelValue: { type: [String, Number], default: '' },
    label: { type: String, default: '' },
    placeholder: { type: String, default: '' },
    type: { type: String, default: 'text' },
    name: {type:String, default: ''},
    required: {type:Boolean, default: false },
    error: { type: Boolean, default: false } 
  })

  defineEmits(['update:modelValue'])

  const isPassword = computed(() => props.type === 'password')

  const currentType = ref(props.type)

  const toggleType = () => {
    if (isPassword.value) {
      currentType.value = currentType.value === 'password' ? 'text' : 'password'
    }
  }
</script>

<style scoped>
.custom-input__label {
  display: block;
  font-weight: 500;
  font-size: 14px;
  line-height: 14px;
  color: #0A0A0A;
  margin-bottom: 8px;
}
.custom-input label {
  position: relative;
  background: #fff;
  border-radius: 8px;
  display: flex;
  align-items: center;
  padding: 5px 13px;
  min-height: 36px;
  border: 1px solid transparent;
  transition: border-color 0.3s ease;
}
.custom-input--error label{
  border-color: var(--color-red);
}
.custom-input input {
  border: none;
  background: transparent;
  outline: none;
  width: 100%;
  font-family: 'Inter', 'Arial', sans-serif;
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 17px;
  color: #0A0A0A;
}
.custom-input input::placeholder {
  color: #717182;
}
.custom-input label:hover,
.custom-input label:has(input:focus) {
  border-color: var(--color-gray);
}
.custom-input__btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  right: 13px;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  background-color: transparent;
  color: var(--color-gray);
  transition: color 0.3s ease, visibility 0.3s ease;
  cursor: pointer;
  z-index: 5;
}
.custom-input__btn:hover {
  color: var(--color-dark);
}
.custom-input__btn svg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transition: opacity 0.3s ease;
}
@media(max-width:767px) {
  .custom-input input {
    font-size: 16px;
  }
}
</style>