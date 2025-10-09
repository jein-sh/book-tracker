<template>
  <button v-if="!isSidebarOpen" class="burger" @click="toggleSidebar" aria-label="Открыть меню">
  <inline-svg :src="burgerIcon" />
  </button>
  <div v-if="isSidebarOpen" class="overlay" @click="toggleSidebar"></div>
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
      <div class="user" v-if="user">
        <div class="user__img">
          <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.8333 17.5V15.8333C15.8333 14.9493 15.4821 14.1014 14.857 13.4763C14.2319 12.8512 13.3841 12.5 12.5 12.5H7.5C6.61595 12.5 5.7681 12.8512 5.14298 13.4763C4.51786 14.1014 4.16667 14.9493 4.16667 15.8333V17.5" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M10 9.16667C11.841 9.16667 13.3333 7.67428 13.3333 5.83333C13.3333 3.99238 11.841 2.5 10 2.5C8.15905 2.5 6.66667 3.99238 6.66667 5.83333C6.66667 7.67428 8.15905 9.16667 10 9.16667Z" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="user__text">
          <span>{{ user.user_metadata?.full_name || 'Без имени' }}</span>
          {{ user.email }}
        </div>
        <div class="user__icon" @click="logout">
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18.6667 19.3333L22 16L18.6667 12.6666" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M22 16H14" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M14 22H11.3333C10.9797 22 10.6406 21.8595 10.3905 21.6095C10.1405 21.3594 10 21.0203 10 20.6667V11.3333C10 10.9797 10.1405 10.6406 10.3905 10.3905C10.6406 10.1405 10.9797 10 11.3333 10H14" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
    <div class="sidebar__item">
      <div class="menu">
        <RouterLink to="/" class="menu__link">
          <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.5 17.5V10.8333C12.5 10.6123 12.4122 10.4004 12.2559 10.2441C12.0996 10.0878 11.8877 10 11.6667 10H8.33333C8.11232 10 7.90036 10.0878 7.74408 10.2441C7.5878 10.4004 7.5 10.6123 7.5 10.8333V17.5" stroke="#009689" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M2.5 8.33333C2.49994 8.09088 2.55278 7.85135 2.65482 7.63142C2.75687 7.4115 2.90566 7.21649 3.09083 7.05999L8.92417 2.05999C9.22499 1.80575 9.60613 1.66626 10 1.66626C10.3939 1.66626 10.775 1.80575 11.0758 2.05999L16.9092 7.05999C17.0943 7.21649 17.2431 7.4115 17.3452 7.63142C17.4472 7.85135 17.5001 8.09088 17.5 8.33333V15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V8.33333Z" stroke="#009689" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="menu__link-text">Главная</span>
        </RouterLink>
        <RouterLink to="/library" class="menu__link">
          <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13.3333 5L16.6667 16.6667" stroke="currentColor" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M10 5V16.6667" stroke="currentColor" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M6.66667 6.66663V16.6666" stroke="currentColor" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M3.33333 3.33337V16.6667" stroke="currentColor" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="menu__link-text">Моя библиотека</span>
          <span class="menu__link-total">{{ totalBooks }}</span>
        </RouterLink>
        <RouterLink to="/add" class="menu__link">
          <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.16667 10H15.8333" stroke="currentColor" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M10 4.16663V15.8333" stroke="currentColor" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="menu__link-text">Добавить книгу</span>
        </RouterLink>
      </div>
    </div>
    <div class="sidebar__item">
      <div class="goal">
        <div class="goal__title">
          <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.6667 4.66663H14.6667V8.66663" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M14.6667 4.66663L9 10.3333L5.66667 6.99996L1.33333 11.3333" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Цель 2024</span>
        </div>
        <div class="goal__progress-text">
          <span class="color-dark">Прогресс</span>
          <span>2/20</span>
        </div>
        <div class="goal__progress">
          <span style="width: 20%"></span>
        </div>
        <div class="goal__percent">10% выполнено</div>
      </div>
    </div>
    <div class="sidebar__item reading" v-if="inProgressBooks.length">
      <h2 class="reading__title">Сейчас читаю</h2>
      <div class="reading__list">
        <div 
          class="reading__card" 
          v-for="book in inProgressBooks" 
          :key="book.id"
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

  import { ref, onMounted, computed } from 'vue'
  import { supabase } from '@/supabase'
  import { RouterLink, useRouter } from 'vue-router'
  import { useBooksStore } from '@/stores/bookStore'

  const burgerIcon = new URL('@/assets/svg/burger.svg', import.meta.url).href
const closeIcon = new URL('@/assets/svg/close.svg', import.meta.url).href

  const booksStore = useBooksStore()

  onMounted(() => {
    booksStore.fetchBooks()
  })

  const user = ref({})
  const router = useRouter()

  onMounted(async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession()
    user.value = session?.user || null

    supabase.auth.onAuthStateChange((event, session) => {
      user.value = session?.user || null
    })
  })

  async function logout() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const inProgressBooks = computed(() => {
    return booksStore.books.filter(b => b.progress > 0 && b.progress < 100)
  })

  const totalBooks = computed(() => booksStore.books.length);

const isSidebarOpen = ref(false)

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}
</script>

<style scoped>
.burger {
  position: fixed;
  top: 10px;
  left: 16px;
  background: white;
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
  background: white;
  border: 1px solid var(--color-light);
  border-radius: 8px;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}



.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(2px);
  z-index: 99;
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
    background: #FFFFFF;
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
  .user__icon {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-gray);
  }
  .user__icon svg {
    width: 100%;
    height: 100%;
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
  .menu__link.active {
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