<template>
    <div :class="['status', mod ? `status--${mod}` : '']">
        <inline-svg :src="icon" />
        <span>{{ text }}</span>
    </div>
</template>

<script setup>
    const props = defineProps({
        status: {
            type: String,
            required: true,
            validator: (value) => ['done', 'wait', 'progress'].includes(value),
        },
    })

    const statusMap = {
        done: {
            text: 'Прочитано',
            icon: new URL('@/assets/svg/check.svg', import.meta.url).href,
            mod: 'done',
        },
        wait: {
            text: 'Запланировано',
            icon: new URL('@/assets/svg/clock.svg', import.meta.url).href,
            mod: 'wait',
        },
        progress: {
            text: 'Читаю',
            icon: new URL('@/assets/svg/book.svg', import.meta.url).href,
            mod: 'progress',
        },
    }

    const { text, icon, mod } = statusMap[props.status] || {}
</script>

<style scoped>
    .status {
        display: flex;
        gap: 8px;
        align-items: center;
    }
    .status svg {
        width: 16px;
        height: 16px;
    }
    .status span {
        padding: 3px 9px;
        border-radius: 8px;
        font-weight: 500;
        font-size: 12px;
        line-height: 16px;
    }
    .status--done span {
        background: #DBEAFE;
        color: #008236;
    }
    .status--done svg {
        color: #00C950;
    }
    .status--wait span {
        background: #FEF3C6;
        color: #BB4D00;
    }
    .status--wait svg {
        color: #FFBA00;
    }
    .status--progress span {
        background: #DBEAFE;
        color: #1447E6;
    }
    .status--progress svg {
        color: #1447E6;
    }
</style>