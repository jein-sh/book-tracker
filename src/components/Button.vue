<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="['btn', { 'btn--disabled': disabled || loading },  mod ? `btn--${mod}` : '']"
  >
    <span v-if="loading" class="loader"></span>
    <template v-else>
        <span v-if="icon" class="btn__icon">
            <inline-svg :src="icon" />
        </span>
        <span class="btn__text">{{ props.text }}</span>
    </template>
  </button>
</template>

<script setup>
    const props = defineProps({
        type: {
            type: String,
            default: 'button',
        },
        disabled: {
            type: Boolean,
            default: false,
        },
        text: {
            type: String,
            required: true,
        },
        icon: {
            type: String,
            default: null
        },
        mod: {
            type: String,
            default: '',
        },
        loading: {
          type: Boolean,
          default: false,
        },
    })
</script>



<style scoped >
    .btn {
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;
        padding: 7px 12px;
        gap: 8px;
        background: var(--gradient-marine);
        box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1);
        border-radius: 8px;
        width: 100%;
        min-height: 36px;
        font-family: 'Inter', 'Arial', sans-serif;
        font-weight: 500;
        font-size: 14px;
        line-height: 20px;
        text-align: center;
        color: var(--color-white);
        cursor: pointer;
        transition: color 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease, opacity 0.3s ease, border-color 0.3s ease;
    }

    .btn__icon svg{
        width: 16px;
        height: 16px;
    }

    .btn:hover {
        opacity: 0.7;
    }

    .btn:focus {
        outline: none;
        opacity: 0.8
    }

    .btn:disabled {
        opacity: 0.5;
        pointer-events: none;
    }

    .btn--green {
        background: var(--gradient-green);
    }

    .btn--violet {
        background: var(--gradient-pink);
    }

    .btn--red {
        background: var(--color-red);
    }

    .btn--black {
        background: #030213;
        color: #fff;
    }

    .btn--white {
        color: #030213;
        background: #fff;
    }

    .loader {
        display: inline-block;
        border: 2px solid currentColor;
        border-top: 2px solid transparent;
        border-radius: 50%;
        width: 20px;
        height: 20px;
        animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
        to { transform: rotate(360deg); }
    }
</style>
