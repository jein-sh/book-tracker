<template>
  <button v-if="!isSidebarOpen" class="burger" @click="toggleSidebar" aria-label="Открыть меню">
  <inline-svg :src="burgerIcon" />
  </button>
  <aside  :class="['sidebar', { 'sidebar--open': isSidebarOpen }]">
    <button class="close-btn" @click="toggleSidebar" aria-label="Закрыть меню">
       <inline-svg :src="closeIcon" />
    </button>
    <div class="sidebar__item">
      <RouterLink to="/" class="sidebar__logo">
        <Logo title="Book Tracker" text="Ваш читательский журнал"/>
      </RouterLink>
    </div>
    <div class="sidebar__item sidebar__item--border">
      <div class="user">
        <div class="user__img">
          <inline-svg :src="userIcon" />
        </div>
        <div class="user__text">
          <span>{{ user.user_metadata?.full_name || 'Без имени' }}</span>
          {{ user.email }}
        </div>
        <button type="button" class="user__btn" @click="logout" arria-label="Выйти из аккаунта">
          <inline-svg :src="enterIcon" />
        </button>
      </div>
    </div>
    <div class="sidebar__item">
      <div class="menu">
        <RouterLink to="/" class="menu__link">
          <inline-svg :src="homeIcon" />
          <span class="menu__link-text">Главная</span>
        </RouterLink>
        <RouterLink to="/library" class="menu__link">
          <inline-svg :src="booksIcon" />
          <span class="menu__link-text">Моя библиотека</span>
          <span class="menu__link-total">{{ totalBooks }}</span>
        </RouterLink>
        <RouterLink to="/add" class="menu__link">
          <inline-svg :src="plusIcon" />
          <span class="menu__link-text">Добавить книгу</span>
        </RouterLink>
      </div>
    </div>
    <div class="sidebar__item">
      <RouterLink to="/add#goal" class="goal">
        <div class="goal__title">
          <inline-svg :src="goalIcon"/>
          <span>Цель {{ year }}</span>
        </div>
        <div class="goal__progress-text">
          <span class="color-dark">Прогресс</span>
          <span>{{ goalsStore.progressText }}</span>
        </div>
        <div class="goal__progress">
          <span :style="`width:${goalsStore.progressPercentage}%;`"></span>
        </div>
        <div class="goal__percent">{{goalsStore.progressPercentage}}% выполнено</div>
      </RouterLink>
    </div>
    <div class="sidebar__item reading" v-if="inProgressBooks?.length">
      <h2 class="reading__title">Сейчас читаю</h2>
      <div class="reading__list">
        <div 
          class="reading__card" 
          v-for="book in inProgressBooks" 
          :key="book.id"
          @click="goToDetail(book.id)"
        >
          <div class="reading__card-info">
            <div class="reading__card-title">{{ book.title }}</div>
            <div class="reading__card-author">{{ book.author }}</div>
            <Progress isSmall :percent="book.progress" />
          </div>
        </div>
      </div>
    </div>
    <div class="sidebar__item">
      <Total />
    </div>
  </aside>
</template>

<script setup>
import Progress from '@/components/Progress.vue';
import Logo from '@/components/Logo.vue';
import Total from '@/components/Total.vue';

import { ref, computed, onMounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useBooksStore } from '@/stores/bookStore'
import { useAuthStore } from '@/stores/authStore'
import { useGoalsStore } from '@/stores/goalStore'

const burgerIcon = new URL('@/assets/svg/burger.svg', import.meta.url).href
const closeIcon = new URL('@/assets/svg/close.svg', import.meta.url).href
const userIcon = new URL('@/assets/svg/user.svg', import.meta.url).href
const enterIcon = new URL('@/assets/svg/enter.svg', import.meta.url).href
const homeIcon = new URL('@/assets/svg/home.svg', import.meta.url).href
const booksIcon = new URL('@/assets/svg/books.svg', import.meta.url).href
const plusIcon = new URL('@/assets/svg/plus.svg', import.meta.url).href
const goalIcon = new URL('@/assets/svg/goal.svg', import.meta.url).href

const year = new Date().getFullYear()

const goalsStore = useGoalsStore()
const booksStore = useBooksStore()
const authStore = useAuthStore()
const user = computed(() => authStore.user) 

const isSidebarOpen = ref(false)

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}

const router = useRouter()

async function logout() {
  try {
    await authStore.signOut()
    toast.success('Вы вышли из аккаунта', { autoClose: 2000 })
    router.push('/login')
  } catch (error) {
    toast.error('Ошибка при выходе', { autoClose: 2000 })
  }
}

  onMounted(async () => {
      await booksStore.fetchBooks()
      await goalsStore.fetchGoal(year)
  })

const inProgressBooks = computed(() =>
  booksStore.books.filter(b => b.progress > 0 && b.progress < 100)
)

const totalBooks = computed(() => booksStore.books.length)

  const goToDetail = (id) => {
    router.push({ name: 'book', params: { id } })
  }
</script>

<style scoped>
.burger {
  position: fixed;
  top: 10px;
  left: 16px;
  color: var(--color-dark);
  background: var(--color-white);
  border: 1px solid var(--color-light);
  border-radius: 8px;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
.close-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  color: var(--color-dark);
  background: var(--color-white);
  border: 1px solid var(--color-light);
  border-radius: 8px;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 320px;
  height: 100vh;
  overflow: auto;
  display: flex;
  flex-direction: column;
  background: var(--color-white);
  border-right: 1px solid var(--color-light);
  z-index: 100;
  transform: translateX(-100%);
  transition: transform 0.3s ease;
}
.sidebar--open {
  transform: translateX(0);
}
@media (min-width: 1200px) {
  .burger,
  .close-btn,
  .overlay {
    display: none;
  }
  .sidebar {
    transform: translateX(0);
  }
}
.sidebar__item {
  padding: 16px;
}
.sidebar__item--border {
  border: 1px solid var(--color-light);
  border-width: 1px 0;
}
.sidebar__item:has(.total) {
  border-top: 1px solid var(--color-light);
  padding: 0;
  margin-top: auto;
}
.sidebar__logo {
  display: block;
  padding: 8px;
}
.user {
  display: flex;
  align-items: center;
  padding: 12px;
  gap: 12px;
  background: var(--color-light-gray);
  border-radius: 14px;
}
.user__img {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: var(--color-white);
  background: var(--gradient-pink);
}
.user__img svg {
  width: 50%;
  height: 50%;
}
.user__text {
  flex: 1;
  font-size: 12px;
  line-height: 16px;
  color: var(--color-dark);
}
.user__text span {
  display: block;
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
  color: var(--color-black);
}
.user__btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-gray);
  background-color: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: background-color 0.3s ease, box-shadow 0.3s ease, color 0.3s ease;
}
.user__btn:hover,
.user__btn:focus {
  box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.4), 0px 1px 2px -1px rgba(0, 0, 0, 0.4);
  background-color: var(--color-white);
  color: var(--color-violet)
}
.user__icon svg {
  width: 16px;
  height: 16px;
}
.menu {
  display: grid;
  gap: 8px;
}
.menu__link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 14px;
  color: var(--color-dark);
  font-weight: 500;
  font-size: 15px;
  line-height: 24px;
  transition: background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
}
.menu__link.active,
.menu__link:hover {
  color: var(--color-green);
  background: var(--color-light-blue);
  box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.1), 0px 1px 2px -1px rgba(0, 0, 0, 0.1);
}
.menu__link svg {
  width: 20px;
  height: 20px;
}
.menu__link-text {
  flex: 1;
}
.menu__link-total {
  padding: 3px 9px;
  background: #F1F5F9;
  border-radius: 8px;
  font-weight: 500;
  font-size: 12px;
  line-height: 16px;
  color: #030213;
}
.goal {
  display: block;
  padding: 16px;
  background: var(--gradient-light);
  border-radius: 14px;
}
.goal__title {
  display: flex;
  gap: 8px;
  align-items: center;
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
  margin-bottom: 16px;
}
.goal__title svg {
  width: 16px;
  height: 16px;
  color: var(--color-green);
}
.goal__progress-text {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  font-size: 14px;
  line-height: 20px;
  margin-bottom: 8px;
}
.goal__progress {
  position: relative;
  width: 100%;
  height: 8px;
  background: var(--color-light-green);
  border-radius: 4px;
  margin-bottom: 8px;
}
.goal__progress span {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: var(--gradient-green);
  border-radius: 4px;
}
.goal__percent {
  font-size: 12px;
  line-height: 16px;
  color: var(--color-dark);
}
.reading {
  flex: 1;
}
.reading__title {
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
  margin: 0 0 12px;
}
.reading__list {
  display: grid;
  gap: 8px;
}
.reading__card {
  padding: 12px;
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.1), 0px 1px 2px -1px rgba(0, 0, 0, 0.1);
  border-radius: 14px;
  cursor: pointer;
}
.reading__card-title {
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
}
.reading__card-author {
  font-size: 12px;
  line-height: 16px;
  color: var(--color-dark);
  margin-bottom: 8px;
}
</style>