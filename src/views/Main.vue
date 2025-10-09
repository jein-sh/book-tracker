<template>
 <Header title="Главная" />
  <main class="content">
    <div class="container hero">
      <h2 class="hero__title">Привет! 📚</h2>
      <p class="hero__text">Сохрани свои любимые книги</p>
      <div class="hero__wrap">
        <div class="hero__left">
          <div class="goal">
            <div class="goal__title">Цель на {{year}} год</div>
            <div class="goal__progress-star">
              <svg viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.46338 1.52997C8.4926 1.47094 8.53773 1.42126 8.59368 1.38652C8.64964 1.35178 8.71419 1.33337 8.78005 1.33337C8.84591 1.33337 8.91046 1.35178 8.96641 1.38652C9.02237 1.42126 9.0675 1.47094 9.09672 1.52997L10.6367 4.6493C10.7382 4.85461 10.8879 5.03224 11.0731 5.16694C11.2583 5.30164 11.4735 5.38938 11.7 5.42264L15.144 5.92664C15.2093 5.93609 15.2706 5.96362 15.321 6.0061C15.3715 6.04859 15.409 6.10434 15.4294 6.16704C15.4498 6.22975 15.4522 6.29691 15.4364 6.36093C15.4207 6.42495 15.3873 6.48327 15.34 6.5293L12.8494 8.95464C12.6851 9.1147 12.5622 9.31229 12.4913 9.53039C12.4203 9.74849 12.4034 9.98056 12.442 10.2066L13.0301 13.6333C13.0416 13.6985 13.0345 13.7657 13.0097 13.8271C12.9849 13.8885 12.9433 13.9417 12.8897 13.9806C12.8362 14.0196 12.7727 14.0426 12.7066 14.0472C12.6406 14.0518 12.5745 14.0378 12.516 14.0066L9.43738 12.388C9.23453 12.2815 9.00884 12.2258 8.77972 12.2258C8.5506 12.2258 8.3249 12.2815 8.12205 12.388L5.04405 14.0066C4.9856 14.0376 4.91965 14.0515 4.85368 14.0468C4.78772 14.0421 4.72439 14.019 4.67091 13.9801C4.61743 13.9412 4.57594 13.8881 4.55115 13.8268C4.52637 13.7655 4.51929 13.6984 4.53072 13.6333L5.11805 10.2073C5.15685 9.98112 5.14004 9.7489 5.06907 9.53067C4.99811 9.31243 4.87512 9.11474 4.71072 8.95464L2.22005 6.52997C2.17244 6.48399 2.13871 6.42557 2.12269 6.36135C2.10667 6.29714 2.10901 6.22971 2.12943 6.16676C2.14986 6.10381 2.18756 6.04786 2.23823 6.00529C2.28891 5.96272 2.35052 5.93524 2.41605 5.92597L5.85938 5.42264C6.08622 5.38964 6.30164 5.30201 6.48711 5.16729C6.67257 5.03258 6.82252 4.85482 6.92405 4.6493L8.46338 1.52997Z" fill="currentColor" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>{{ goalsStore.progressText }}</span>
            </div>
            <div class="goal__progress-bar">
              <span :style="`width:${goalsStore.progressPercentage}%;`"></span>
            </div>
            <div class="goal__done">{{goalsStore.readBooks}} книги прочитаны</div>
            <div class="goal__percent">{{goalsStore.progressPercentage}}% от цели</div>
            <div class="goal__text">Для достижения цели еще {{ goalsStore.remainingBooks }} книг!</div>
          </div>
          <div class="reading" v-if="inProgressBooks.length">
            <h2 class="title">Текущие книги</h2>
            <div class="reading__list">
              <div 
                class="reading__card" 
                v-for="book in inProgressBooks" 
                :key="book.id"
              >
                <div class="reading__card-img">
                  <img :src="book.image_url" :alt="book.title">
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
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.33337 8H12.6667" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M8 3.33337V12.6667" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>Добавить книгу</span>
            </RouterLink>
            <RouterLink to="library" class="hero__link">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.6666 4L13.3333 13.3333" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M8 4V13.3333" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M5.33337 5.33337V13.3334" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M2.66663 2.66663V13.3333" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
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

      const year = new Date().getFullYear()

  const booksStore = useBooksStore()
   const goalsStore = useGoalsStore()

  onMounted(async () => {
      await booksStore.fetchBooks()
      await goalsStore.fetchGoal(year)
  })

  const inProgressBooks = computed(() => {
    return booksStore.books.filter(b => b.progress > 0 && b.progress < 100)
  })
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
  }
  .hero__link--accent {
    background: rgba(255, 255, 255, 0.8);
    border: none;
    color: var(--color-white);
    background: linear-gradient(90deg, #00BBA7 0%, #009689 100%);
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
    background-color: #00C950;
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