<template>
  <Header title="Моя библиотека" />

  <main class="content">
    <div class="container library">
      
      <div class="search">
        <form @submit.prevent>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.5 17.5L13.8833 13.8833" stroke="#90A1B9" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M9.16667 15.8333C12.8486 15.8333 15.8333 12.8486 15.8333 9.16667C15.8333 5.48477 12.8486 2.5 9.16667 2.5C5.48477 2.5 2.5 5.48477 2.5 9.16667C2.5 12.8486 5.48477 15.8333 9.16667 15.8333Z" stroke="#90A1B9" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Поиск книги или автора"
          />
        </form>
      </div>

      <div class="filter">
        <button
          v-for="filter in filters"
          :key="filter.value"
          :class="['filter__btn', { active: currentFilter === filter.value }]"
          @click="currentFilter = filter.value"
        >
          <span>{{ filter.label }}</span>
          <span class="filter__btn-total">{{ getCount(filter.value) }}</span>
        </button>
      </div>

      <div v-if="loading">Загрузка книг...</div>
      <div v-else>
        <div class="books" v-if="displayedBooks.length">
          <Card v-for="book in displayedBooks" :key="book.id" :book="book" :id="book.id"/>
        </div>
        <p v-else>Книг нет</p>
      </div>

      <Total isBig />

    </div>
  </main>

  <Sidebar />
</template>

<script setup>
import Header from '@/components/Header.vue'
import Sidebar from '@/components/Sidebar.vue'
import Card from '@/components/Card.vue'
import Total from '@/components/Total.vue'
import { ref, computed, onMounted } from 'vue'
import { useBooksStore } from '@/stores/bookStore'
import { toast } from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'

const booksStore = useBooksStore()

const currentFilter = ref('all')
const searchQuery = ref('')
const loading = ref(true)

const filters = [
  { label: 'Все', value: 'all' },
  { label: 'Читаю', value: 'inProgress' },
  { label: 'Прочитано', value: 'read' },
  { label: 'Запланировано', value: 'planned' },
]

onMounted(async () => {
  try {
    await booksStore.fetchBooks()
  } catch (error) {
    toast.error('Ошибка при загрузке книг')
  } finally {
    loading.value = false
  }
})

const displayedBooks = computed(() => {
  const query = searchQuery.value.toLowerCase().trim()

  return booksStore.books.filter(book => {

    if (currentFilter.value === 'read' && book.progress !== 100) return false
    if (currentFilter.value === 'inProgress' && (book.progress <= 0 || book.progress >= 100)) return false
    if (currentFilter.value === 'planned' && book.progress !== 0) return false

    if (query) {
      const title = book.title ? book.title.toLowerCase() : ''
      const author = book.author ? book.author.toLowerCase() : ''
      if (!title.includes(query) && !author.includes(query)) return false
    }

    return true
  })
})

function getCount(filter) {
  switch (filter) {
    case 'read':
      return booksStore.readBooks
    case 'inProgress':
      return booksStore.inProgressBooks
    case 'planned':
      return booksStore.plannedBooks
    default:
      return booksStore.books.length
  }
}
</script>

<style scoped>
.filter {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 40px;
  flex-shrink: 0;
}
.filter__btn {
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 5px 13px;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid var(--color-light);
  backdrop-filter: blur(4px);
  border-radius: 8px;
  font-family: 'Inter', 'Arial', sans-serif;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  color: var(--color-dark2);
  cursor: pointer;
  transition: color 0.3s ease, background 0.3s ease, border-color 0.3s ease;
}
.filter__btn.active,
.filter__btn:hover {
  background: var(--color-green);
  color: var(--color-white);
  border-color: var(--color-green);
}
.filter__btn-total {
  padding: 3px 9px;
  background: #F1F5F9;
  border-radius: 8px;
  font-size: 12px;
  line-height: 16px;
  color: #0A0A0A;
}
.search {
  margin-bottom: 32px;
}
.search form {
  display: flex;
  gap: 8px;
  align-items: center;
  height: 48px;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid var(--color-light);
  backdrop-filter: blur(4px);
  border-radius: 8px;
  padding: 14px 12px;
}
.search input {
  background-color: transparent;
  border: none;
  font-family: 'Inter';
  font-size: 14px;
  line-height: 17px;
  color: #717182;
  width: 100%;
}
.search input:focus {
  outline: none;
}
input[type="search"] {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  border-radius: 0;
  outline: none;
}
input[type="search"]::-webkit-search-decoration,
input[type="search"]::-webkit-search-results-button,
input[type="search"]::-webkit-search-results-decoration {
  display: none;
}
input[type="search"]::-moz-search-results-decoration {
  display: none;
}
.books {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 32px;
}
@media(max-width: 1239px) {
  .books { grid-template-columns: repeat(3, 1fr); }
}
@media(max-width: 767px) {
  .books { grid-template-columns: repeat(2, 1fr); }
}
@media(max-width: 539px) {
  .books { grid-template-columns: 1fr; }
}
</style>
