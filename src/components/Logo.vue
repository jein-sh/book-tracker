<template>
    <div  :class="['logo', color ? `logo--${color}` : '',  mod ? `logo--${mod}` : '']">
        <div class="logo__icon">
            <inline-svg :src="icon" />
        </div>
        <div class="logo__text">
            <span>{{ title}}</span>
            {{text}}
        </div>
    </div>
</template>

<script setup>
    const props = defineProps({
        title: {
            type: String,
            default: 'button',
        },
        text: {
            type: String,
            required: true,
        },
        icon: {
            type: String,
            default: new URL('@/assets/svg/book.svg', import.meta.url).href
        },
        mod: {
            type: String,
            default: '',
        },
        color: {
            type: String,
            default: '',
        }
    })
</script>

<style>
    .logo {
        display: flex;
        gap: 12px;
        align-items: center;
    }
    .logo__icon {
        width: 40px;
        height: 40px;
        flex-shrink: 0;
        border-radius: 14px;
        background: var(--gradient-blue-green);
        color: var(--color-white);
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .logo__icon svg {
        width: 60%;
        height: 60%;
    }
    .logo__text {
        font-size: 14px;
        line-height: 20px;
        color: var(--color-dark);
    }
    .logo__text span {
        display: block;
        font-weight: 600;
        font-size: 19px;
        line-height: 28px;
        color: var(--color-black);
    }
    .logo--green .logo__icon {
        background: #CBFBF1;
        color: #009689;
    }
    .logo--violet .logo__icon {
        background: #F3E8FF;
        color: #9810FA;
    }
    .logo--big .logo__icon {
        width: 56px;
        height: 56px;
        border-radius: 16px;
    }
    .logo--big .logo__text {
        font-size: 17px;
        line-height: 28px;
    }
    .logo--big .logo__text span {
        font-size: 28px;
        line-height: 36px;
    }
    .logo--small .logo__icon {
        width: 36px;
        height: 36px;
        border-radius: 10px;
    }
    .logo--small .logo__text {
        font-size: 16px;
        line-height: 24px;
    }
</style>