<template>
 <Header title="Главная" />
  <main class="content">
    <div class="container hero">
      <h2 class="hero__title">Привет! 📚</h2>
      <p class="hero__text">Сохрани свои любимые книги</p>
      <div class="hero__wrap">
        <div class="hero__left">
          <RouterLink to="/add#goal" class="goal">
            <div class="goal__title">Цель на {{year}} год</div>
            <div class="goal__progress-star">
              <inline-svg :src="starIcon" />
              <span>{{ goalsStore.progressText }}</span>
            </div>
            <div class="goal__progress-bar">
              <span :style="`width:${goalsStore.progressPercentage}%;`"></span>
            </div>
            <div class="goal__done">{{ goalsStore.readBooks }} {{ pluralize(goalsStore.readBooks, ['книга', 'книги', 'книг']) }} {{ pluralize(goalsStore.readBooks, ['прочитана', 'прочитаны', 'прочитаны']) }}</div>
            <div class="goal__percent">{{goalsStore.progressPercentage}}% от цели</div>
            <div class="goal__text">Для достижения цели еще {{ goalsStore.remainingBooks }} {{ pluralize(goalsStore.remainingBooks, ['книга', 'книги', 'книг']) }}!</div>
          </RouterLink>
          <div class="reading" v-if="inProgressBooks.length">
            <h2 class="title">Текущие книги</h2>
            <div class="reading__list">
              <div 
                class="reading__card" 
                v-for="book in inProgressBooks" 
                :key="book.id"
                 @click="goToDetail(book.id)"
              >
                <div class="reading__card-img">
                  <img :src="book.image_url || coverPlaceholder" :alt="book.title">
                </div>
                <div class="reading__card-info">
                  <div class="reading__card-title">{{ book.title }}</div>
                  <div class="reading__card-author">{{ book.author }}</div>
                  <Progress :percent="book.progress" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="hero__right">
          <div class="hero__links">
            <RouterLink to="add" class="hero__link hero__link--accent">
              <inline-svg :src="plusIcon" />
              <span>Добавить книгу</span>
            </RouterLink>
            <RouterLink to="library" class="hero__link">
              <inline-svg :src="booksIcon" />
              <span>Библиотека</span>
            </RouterLink>
          </div>
          <div class="events" v-if="booksStore.lastReadBooks.length">
            <h2 class="title">Последние активности</h2>
             <div class="events__list">
              <div 
                class="events__item" 
                v-for="book in booksStore.lastReadBooks" 
                :key="book.id"
              >
                <div class="events__book">
                  <div class="events__title">Закончена "{{ book.title }}"</div>
                  <div class="events__author">{{ book.author }}</div>
                </div>
                <div class="events__rate">
                  <inline-svg :src="starIcon" />
                  <span>{{ book.rating }}</span>
                </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
  <Sidebar />
</template>

<script setup>
import { computed, onMounted } from 'vue';
import Header from '@/components/Header.vue';
import Sidebar from '@/components/Sidebar.vue';
import Progress from '@/components/Progress.vue';

import { useBooksStore } from '@/stores/bookStore'
import { useGoalsStore } from '@/stores/goalStore'
const starIcon = new URL('@/assets/svg/star.svg', import.meta.url).href
const booksIcon = new URL('@/assets/svg/books.svg', import.meta.url).href
const plusIcon = new URL('@/assets/svg/plus.svg', import.meta.url).href
const coverPlaceholder = `${import.meta.env.BASE_URL}img/cover1.png`

const year = new Date().getFullYear()

const booksStore = useBooksStore()
const goalsStore = useGoalsStore()

onMounted(async () => {
  await booksStore.fetchBooks()
  await goalsStore.fetchGoal(year)
})

const pluralize = (count, forms) => {
  const num = Number(count);
  const mod10 = num % 10
  const mod100 = num % 100

  if (mod10 === 1 && mod100 !== 11) return forms[0]
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return forms[1]
  return forms[2]
}

const inProgressBooks = computed(() => {
  return booksStore.books.filter(b => b.progress > 0 && b.progress < 100)
})

const goToDetail = (id) => {
  router.push({ name: 'book', params: { id } })
}
</script>

<style scoped>
.hero__title {
  font-weight: 600;
  font-size: 34px;
  line-height: 40px;
  margin: 0 0 8px;
  text-align: center;
}
.hero__text {
  text-align: center;
  font-size: 17px;
  line-height: 28px;
  color: var(--color-dark);
  margin: 0 0 64px;
}
.hero__wrap {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 32px;
}  
.goal {
  display: grid;
  grid-template-columns: 1fr max-content;
  background: var(--gradient-light);
  padding: 32px;
  box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1);
  border-radius: 14px;
  font-size: 14px;
  line-height: 20px;
  color: var(--color-dark);
  margin-bottom: 32px;
}
.goal__title {
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  color: var(--color-black);
}
.goal__progress-star {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--color-yellow);
  font-weight: 500;
  font-size: 13px;
  line-height: 20px;
  justify-self: end;
}
.goal__progress-star svg {
  width: 17px;
  height: 16px;
}
.goal__progress-bar {
  grid-column: 1 / -1;
  position: relative;
  width: 100%;
  height: 12px;
  background: var(--color-light-green);
  border-radius: 6px;
  margin: 16px 0 8px;
}
.goal__progress-bar span {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: var(--gradient-green);
  border-radius: 6px;
}
.goal__percent {
  justify-self: end;
}
.goal__text {
  grid-column: 1 / -1;
  margin-top: 16px;
}
.title {
  margin: 0 0 16px;
}
.reading__list {
  display: grid;
  gap: 12px;
}
.reading__card {
  display: flex;
  gap: 24px;
  padding: 24px;
  box-shadow: 0px 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -2px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(4px);
  border-radius: 14px;
}
.reading__card-img {
  width: 96px;
  height: 144px;
  border-radius: 10px;
  overflow: hidden;
}
.reading__card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.reading__card-info {
  flex: 1;
}
.reading__card-title {
  font-weight: 500;
  font-size: 17px;
  line-height: 28px;
}
.reading__card-author {
  color: var(--color-dark);
  margin-bottom: 12px;
  font-size: 15px;
  line-height: 24px;
}
.reading__card-text {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  line-height: 16px;
  color: var(--color-dark);
  margin-bottom: 4px;
}
.reading__card-progress {
  position: relative;
  width: 100%;
  height: 8px;
  background: var(--color-light);
  border-radius: 4px;
}
.reading__card-progress span {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: 4px;
  background: var(--gradient-blue);
}
.hero__links {
  display: grid;
  gap: 16px;
  margin-bottom: 32px;
}
.hero__link {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 10px;
  width: 100%;
  height: 96px;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid #E2E8F0;
  box-shadow: 0px 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -2px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(4px);
  border-radius: 8px;
  color: var(--color-dark);
  font-weight: 500;
  font-size: 17px;
  line-height: 28px;
  transition: color 0.3s ease, box-shadow 0.3s ease;
}
.hero__link:hover {
  box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.3), 0px 4px 6px -4px rgba(0, 0, 0, 0.3);
}
.hero__link--accent {
  background: rgba(255, 255, 255, 0.8);
  border: none;
  color: var(--color-white);
  background: var(--gradient-marine);
  box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1);
}
.hero__link svg {
  width: 16px;
  height: 16px;
}
.events__list {
  display: grid;
  gap: 12px;
}
.events__item {
  display: flex;
  gap: 12px;
  align-items: center;
  background: rgba(255, 255, 255, 0.6);
  box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.1), 0px 1px 2px -1px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(4px);
  border-radius: 14px;
  padding: 16px;
}
.events__item::before {
  content: "";
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--color-green3);
}
.events__book {
  flex: 1;
}
.events__title {
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
}
.events_author {
  font-size: 14px;
  line-height: 20px;
  color: var(--color-dark);
}
.events__rate {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  line-height: 20px;
  color: var(--color-dark);
}
.events__rate svg {
  width: 12px;
  height: 12px;
  color: var(--color-yellow);
}
@media(max-width: 1024px) {
  .hero__wrap {
    grid-template-columns: 1fr 1fr;
  }  
}
@media(max-width: 767px) {
  .hero__wrap {
    grid-template-columns: 1fr;
  }  
}
</style>