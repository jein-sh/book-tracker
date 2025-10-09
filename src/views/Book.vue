<template>
 <Header title="Детали книги" isInner />
  <main class="content">
      <div v-if="book" class="container book" :id="id">
        <div class="book__head">
            <div class="book__img">
                <img :src="book.image_url" :alt="book.title">
            </div>
            <div class="book__info">
                <div class="book__title">{{ book.title }}</div>
                <div class="book__author">{{ book.author }}</div>
                <div v-if="book.genre" class="book__genre"> {{ book.genre.name }}</div>
                <Status  :status="status" />
            </div>
        </div>
        <div class="book__details">
            <div class="book__detail">Рейтинг</div>
            <form @change="saveRating" class="rating">
                <input name="rate" value="0" type="radio" disabled checked class="visually-hidden"/>
                <label v-for="n in 5" :key="n" class="rating__star" :aria-label="`рейтинг ${n}`">
                    <input
                        type="radio"
                        name="rate"
                        :value="`${5 - n + 1}`"
                        v-model.number="editableBook.rating"
                        class="visually-hidden"
                    />
                    <inline-svg :src="ratingIcon" />
                </label>
            </form>
            <div class="book__text" v-if="editableBook.rating">Вы оценили книгу на {{ editableBook.rating }} из 5</div>
        </div>
        <div class="book__note" >
            <div class="book__details">
                <div class="book__detail">Заметки</div>
                <button type="button" class="book__edit" aria-label="Редактировать заметку" @click="toggleEdit('note')">
                    <inline-svg :src="editIcon" />
                </button>
                <form v-if="isEditingNote" @submit.prevent="saveNote">
                    <CustomTextarea v-model="editableBook.note"/>
                    <div class="book__btns">
                        <Button text="Сохранить" mod="black" type="submit"/>
                        <Button text="Отмена" mod="white" @click="cancelEdit('note')"/>
                    </div>
                </form>
                <div v-else class="book__text">{{ book.note || 'Пока нет заметок' }}</div>
            </div>
        </div>
        <div class="book__details" v-if="book.progress < 100 ">
            <div class="book__detail">Прогресс по чтению</div>
            <button type="button" class="book__edit" aria-label="Редактировать прогресс чтения"  @click="toggleEdit('progress')">
                <inline-svg :src="editIcon" />
            </button>
            <form v-if="isEditingProgress" @submit.prevent="saveProgress">
                <CustomInput             
                    type="number"
                    v-model.number="editableBook.progress"  
                />
                <div class="book__btns">
                    <Button text="Сохранить" mod="black" type="submit"/>
                    <Button text="Отмена" mod="white" @click="cancelEdit('progress')"/>
                </div>
            </form>
            <Progress v-else :percent="book.progress"/>
        </div>

        <Button text="Прочитано" mod="green"  :icon="checkIcon" @click="checkDone" />

        <Button text="Удалить" mod="red" @click="confirmDelete" />
      </div>
  </main>
  <Sidebar />
</template>

<script setup>
    import { onMounted, ref, computed}  from 'vue';
  import Button from '@/components/Button.vue';
  import Status from '@/components/Status.vue';
  import Progress from '@/components/Progress.vue';
  import Header from '@/components/Header.vue';
  import Sidebar from '@/components/Sidebar.vue';


import { useRoute, useRouter } from 'vue-router'
import { useBooksStore } from '@/stores/bookStore'
import CustomInput from '@/components/CustomInput.vue';
import CustomTextarea from '@/components/CustomTextarea.vue';

const checkIcon = new URL('@/assets/svg/check.svg', import.meta.url).href
const editIcon = new URL('@/assets/svg/edit.svg', import.meta.url).href
const ratingIcon = new URL('@/assets/svg/rating-star.svg', import.meta.url).href

const route = useRoute()
const router = useRouter()
const booksStore = useBooksStore()
const book = ref(null)
const editableBook = ref({})
const isEditingNote = ref(false)
const isEditingProgress = ref(false)

const props = defineProps({
  id: { type: String, required: true } 
})

onMounted(async () => {
  const id = route.params.id
    if (!booksStore.books.length) {
    await booksStore.fetchBooks()
  }
  book.value = booksStore.books.find(b => b.id === id)
  editableBook.value = { ...book.value }
})

const status = computed(() => {
  const progress = book.progress

  if (progress === 100) return 'done' 
  if (progress === 0) return 'wait'
  return 'progress' 
})

const toggleEdit = (field) => {
  if (field === 'note') isEditingNote.value = true
  if (field === 'progress') isEditingProgress.value = true
}

const cancelEdit = (field) => {
  editableBook.value = { ...book.value }
  if (field === 'note') isEditingNote.value = false
  if (field === 'progress') isEditingProgress.value = false
}

async function saveNote() {
  await booksStore.updateBook(book.value.id, { note: editableBook.value.note })
  book.value.note = editableBook.value.note
  isEditingNote.value = false
}

async function saveRating() {
  await booksStore.updateBook(book.value.id, { rating: editableBook.value.rating })
  book.value.rating = editableBook.value.rating
}

async function saveProgress() {
  if (editableBook.value.progress < 0 || editableBook.value.progress > 100) return
  await booksStore.updateBook(book.value.id, { progress: editableBook.value.progress })
  book.value.progress = editableBook.value.progress
  isEditingProgress.value = false
}

async function checkDone() {
  editableBook.value.progress = 100
  await booksStore.updateBook(book.value.id, { progress: 100 })
  book.value.progress = 100
}

async function confirmDelete() {
  const confirmed = confirm(`Вы действительно хотите удалить "${book.value.title}"?`)
  if (!confirmed) return

  await booksStore.deleteBook(book.value.id)
  router.push('/library')
}
</script>

<style scoped>
.book {
    max-width: 896px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
}
.book__head {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 32px;
    padding: 32px;
    background: linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%);
    box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1);
    border-radius: 14px;
    margin-bottom: 32px;
}
.book__img {
    width: 100%;
    aspect-ratio: 224 / 320;
    box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1);
    border-radius: 14px;
    overflow: hidden;
}
.book__img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.book__title {
    margin: 0 0 12px;
    font-weight: 600;
    font-size: 34px;
    line-height: 40px;
}
.book__author {
    font-size: 19px;
    line-height: 28px;
    color: #45556C;
    margin-bottom: 12px;
}
.book__genre {
    width: fit-content;
    padding: 3px 9px;
    background: #ECEEF2;
    border-radius: 8px;
    font-weight: 500;
    font-size: 14px;
    line-height: 20px;
    margin-bottom: 24px;
}
.book__btns {
    display: flex;
    gap: 8px;
    margin-top: 12px;
}
.book__btns .btn {
    width: fit-content;
    box-shadow: none;
}
.book__note {
    grid-column: 2 / 3;
    grid-row: 2 / 5;
}
.book__details {
    padding: 24px;
    background: rgba(255, 255, 255, 0.8);
    box-shadow: 0px 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -2px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(4px);
    border-radius: 14px;
}
.book__detail {
    font-weight: 500;
    font-size: 19px;
    line-height: 28px;
    margin-bottom: 12px;
}
.book__text {
    font-size: 14px;
    line-height: 20px;
    color: #45556C;
    margin-top: 12px;
}
.book__edit {
    position: absolute;
    right: 24px;
    top: 24px;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: transparent;
    border: none;
    padding: 0;
    cursor: pointer;
    transition: opacity 0.3s ease;
}
.book__edit:hover {
    opacity: 0.7;
}
.book__edit svg {
    width: 100%;
    height: 100%;
}
.rating {
    display: flex;
    flex-direction: row-reverse;
    gap: 4px;
    width: fit-content;
}
.rating__star {
    cursor: pointer;
}
.rating__star svg{
    width: 24px;
    height: 24px;
    --star-fill: #fff;
    --star-stroke: #CAD5E2;
}
.rating__star:hover svg,
.rating__star:hover ~ .rating__star svg {
    --star-fill: #ffb400;
    --star-stroke: #ffb400;
}
.rating__star:has(input:checked) svg,
.rating__star:has(input:checked) ~ .rating__star svg  {
    --star-fill: #ffb400;
    --star-stroke: #ffb400;
}

        @media(max-width: 639px) {
.book {
    grid-template-columns: 1fr;
}
.book__note {
    grid-column: auto;
    grid-row: auto;
}
  }

</style>