<template>
  <div class="card" :id="id" @click="goToDetail">
    <div class="card__img">
      <img
        :src="book.image_url || coverPlaceholder"
        :alt="book.title || 'Без названия'"
      />
    </div>
    <div class="card__info">
      <div class="card__title">{{ book.title || 'Без названия' }}</div>
      <div class="card__author">{{ book.author || 'Неизвестен' }}</div>
      <div class="card__genre">{{ book.genre?.name || 'Без жанра' }}</div>

      <Status  v-if="status" :status="status" />

      <div class="card__rate" v-if="book.rating">
        <inline-svg :src="starIcon" />
        <span>{{ book.rating }}</span>
      </div>

      <Progress v-if="book.progress > 0 && book.progress < 100 " :percent="book.progress || 0" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Status from '@/components/Status.vue'
import Progress from '@/components/Progress.vue'
import { useRouter } from 'vue-router'

const starIcon = new URL('@/assets/svg/star.svg', import.meta.url).href
const coverPlaceholder = `${import.meta.env.BASE_URL}img/cover1.png`

const router = useRouter()

const goToDetail = () => {
  router.push({ name: 'book', params: { id: props.book.id } })
}

const props = defineProps({
    id: {
    type: String,
    required: true
  },
  book: {
    type: Object,
    required: true,
  },
})

const status = computed(() => {
  const progress = props.book.progress

  if (progress === 100) return 'done' 
  if (progress === 0) return 'wait'
  return 'progress' 
})
</script>


<style scoped>
    .card {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 24px;
        background: rgba(255, 255, 255, 0.8);
        box-shadow: 0px 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -2px rgba(0, 0, 0, 0.1);
        backdrop-filter: blur(4px);
        border-radius: 14px;
        cursor:pointer;
    }
    .card__img {
        width: 100%;
        aspect-ratio: 238 / 224;
        overflow: hidden;

        background: url(.jpg);
        box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.1), 0px 1px 2px -1px rgba(0, 0, 0, 0.1);
        border-radius: 10px;
    }
    .card__img img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    .card__title {
        font-weight: 500;
        font-size: 17px;
        line-height: 28px;
    }
    .card__author {
        font-size: 15px;
        line-height: 24px;
        color: var(--color-dark);
    }
    .card__genre {
        font-size: 14px;
        line-height: 20px;
        color: #62748E;
        margin-bottom: 12px;
    }
    .status {
        margin-bottom: 8px;
    }
    .card__rate {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 14px;
        line-height: 20px;
        color: var(--color-dark);
    }
    .card__rate svg {
        width: 16px;
        height: 16px;
        color: var(--color-yellow);
    }
    .progress {
        margin-top: 12px;
    }
</style>