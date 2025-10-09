<template>
    <div :class="['total', isBig ? 'total--big' : '']">
      <div class="total__item">
        <span class="total__num">{{ booksStore.readBooks }}</span>
        <span class="total__text">Прочитано</span>
      </div>
      <div class="total__item">
        <span class="total__num">{{ booksStore.inProgressBooks }}</span>
        <span class="total__text">Читаю</span>
      </div>
      <div class="total__item">
        <span class="total__num">{{ booksStore.plannedBooks }}</span>
        <span class="total__text">{{ plannedBooksText }}</span>
      </div>
    </div>
</template>

<script setup>
    import { useBooksStore } from '@/stores/bookStore'
    const booksStore = useBooksStore()

    const props = defineProps({
        isBig: {
            type: Boolean,
            default: false,
        },
    })

    const plannedBooksText = props.isBig ? 'Запланировано' : 'К чтению'
</script>

<style scoped>
    .total {
        display: flex;
        gap: 12px;
        padding: 16px;
    }

    .total__item {
        flex: 1;
        text-align: center;
    }

    .total__num {
        display: block;
        font-weight: 600;
        font-size: 18px;
        line-height: 28px;
    }

    .total__item:nth-child(1) .total__num {
        color: #00A63E;
    }

    .total__item:nth-child(2) .total__num {
        color: #155DFC;
    }

    .total__item:nth-child(3) .total__num {
        color: #E17100;
    }

    .total__text {
        font-size: 12px;
        line-height: 16px;
        color: var(--color-dark);
    }
    .total--big  .total__num{
        font-size: 24px;
        line-height: 32px;
    }
</style>

