<template>
  <Header title="Добавить книгу" />
  <main class="content">
    <div class="container add-book">
      <div class="form">
        <Logo
          mod="small"
          color="green"
          title="Добавить новую книгу"
          text="Пополните свою библиотеку"
        />
        <form @submit.prevent="addNewBook">
          <div class="form__wrap">
            <CustomInput
              v-model="title"
              type="text"
              label="Название книги"
              required
              placeholder="Введите название книги"
            />
            <CustomInput
              v-model="author"
              type="text"
              label="Автор"
              required
              placeholder="Введите имя автора"
            />
            <div class="custom-select">
              <label class="custom-select__label">Жанр</label>
              <VSelect
                class="custom-select__vue"
                v-model="genreId"
                :options="genreStore.genres"
                label="name"
                :track-by="'id'"
                placeholder="Выберите жанр"
                :clearable="true"
                :searchable="true"
              />
            </div>
            <CustomInput
              v-model="imageUrl"
              label="Обложка книги"
              placeholder="Вставьте ссылку на изображение"
            />

            <label
              class="upload"
              @dragover.prevent
              @drop.prevent="onDrop"
            >
                <div v-if="imageUrl" class="preview">
                    <img :src="imageUrl" alt="Превью обложки" />
                </div>
                <div v-else class="upload__icon">
                    <inline-svg   :src="uploadIcon" />
                </div>
              <span class="upload__title">Загрузить обложку книги</span>
              <input
                id="input_file"
                type="file"
                accept="image/*"
                @change="onFileChange"
                class="visually-hidden"
              />
              <div class="upload__text">Перетащите файл или нажмите для выбора • Макс. 5МБ</div>
            </label>


            <p class="form__text">Загрузите файл изображения или вставьте ссылку</p>

            <Button text="Добавить книгу" :icon="saveIcon" :loading="loading" :disabled="loading" type="submit" />
          </div>
        </form>
      </div>

      <div class="divider"></div>

      <div class="goal-block" id="goal">
        <Logo
          mod="small"
          color="violet"
          title="Цель чтения"
          text="Установите годовую цель по количеству книг"
          :icon="targetIcon"
        />
        <form class="goal-block__set" @submit.prevent="setGoal">
          <CustomInput
            v-model.number="booksGoal"
            type="number"
            :placeholder="goalPlaceholder"
            :label="`Книг к прочтению в ${year} году`"
          />
          <button type="submit" class="goal-block__btn">Обновить</button>
        </form>

        <div class="goal-block__progress">
          <p class="goal-block__progress-nums">{{ goalsStore.progressText }}</p>
          <div class="goal-block__progress-title">Книг прочитано за год</div>
          <div class="goal-block__progress-bar">
            <span :style="`width:${goalsStore.progressPercentage}%;`"></span>
          </div>
          <p class="goal-block__progress-text">Осталось прочитать {{ goalsStore.remainingBooks }} {{ pluralize(goalsStore.remainingBooks, ['книгу', 'книги', 'книг']) }}!</p>
        </div>
      </div>
    </div>
  </main>
  <Sidebar />
</template>

<script setup>
import Header from '@/components/Header.vue'
import Sidebar from '@/components/Sidebar.vue'
import CustomInput from '@/components/CustomInput.vue'
import Button from '@/components/Button.vue'
import Logo from '@/components/Logo.vue'
import VSelect from 'vue3-select'
import 'vue3-select/dist/vue3-select.css'
import { ref, onMounted, computed } from 'vue'
import { useGoalsStore } from '@/stores/goalStore'
import { useBooksStore } from '@/stores/bookStore'
import { useGenreStore } from '@/stores/genreStore'
import { useRouter } from 'vue-router'
import { toast } from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'

const targetIcon = new URL('@/assets/svg/target.svg', import.meta.url).href
const uploadIcon = new URL('@/assets/svg/upload.svg', import.meta.url).href
const saveIcon = new URL('@/assets/svg/save.svg', import.meta.url).href

const title = ref('')
const author = ref('')
const genreId = ref(null)
const imageUrl = ref('')
const loading = ref(false)
const goalLoading = ref(false)
const router = useRouter()

const genreStore = useGenreStore()
const goalsStore = useGoalsStore()
const booksStore = useBooksStore()

const year = new Date().getFullYear()
const booksGoal = ref(0)

const goalPlaceholder = computed(() => {
  return goalsStore.goal ? goalsStore.goal.books_goal.toString() : 'Введите количество книг'
})

const pluralize = (count, forms) => {
  const num = Number(count);
  const mod10 = num % 10
  const mod100 = num % 100

  if (mod10 === 1 && mod100 !== 11) return forms[0]
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return forms[1]
  return forms[2]
}

const onFileChange = async (event) => {
  const file = event.target.files[0]
  if (!file) return

  if (file.size > 5 * 1024 * 1024) {
    toast.error('Файл слишком большой (максимум 5 МБ)')
    return
  }

  loading.value = true

  const url = await booksStore.uploadBookCover(file)
  if (url) {
    imageUrl.value = url
    toast.success('Обложка успешно загружена!')
  } else {
    toast.error('Ошибка при загрузке обложки')
  }
  
  loading.value = false
}

const onDrop = (event) => {
  const file = event.dataTransfer.files[0]
  if (!file) return

  const uploadEvent = { target: { files: [file] } }
  onFileChange(uploadEvent)
}

async function addNewBook() {
  if (!title.value.trim() || !author.value.trim()) {
    toast.warning('Введите название и автора книги')
    return
  }

  loading.value = true
  try {
    const newBook = await booksStore.addBook({
      title: title.value,
      author: author.value,
      genre_id: genreId.value?.id || null,
      image_url: imageUrl.value || null,
    })
    toast.success('Книга успешно добавлена!')
    title.value = ''
    author.value = ''
    genreId.value = null
    imageUrl.value = ''

    if (newBook?.id) {
      router.push(`/book/${newBook.id}`)
    }

  } catch (err) {
    toast.error('Ошибка при добавлении книги')
    console.error(err)
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await booksStore.fetchBooks()
  await goalsStore.fetchGoal(year)
  await genreStore.fetchGenres()
  booksGoal.value = goalsStore.goal?.books_goal ?? 0
})

async function setGoal() {
  if (booksGoal.value <= 0) {
    toast.warning('Введите корректное количество книг (больше 0)')
    return
  }

  goalLoading.value = true
  try {
    await goalsStore.setGoal(booksGoal.value, year)
    toast.success('Цель успешно обновлена!')
  } catch (err) {
    toast.error('Ошибка при обновлении цели')
  } finally {
    goalLoading.value = false
  }
}
</script>

<style scoped>
.add-book {
  max-width: 672px;
  margin: 0 auto;
}
.form {
  padding: 32px;
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(4px);
  border-radius: 14px;
}
.form__wrap {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 16px;
}
.form__text {
  font-size: 12px;
  line-height: 16px;
  color: #62748e;
  margin: 0 0 8px;
}
.custom-select__label {
  display: block;
  font-weight: 500;
  font-size: 14px;
  line-height: 14px;
  color: #0a0a0a;
  margin-bottom: 8px;
}
.custom-select__vue {
  --vs-min-height: 36px;
  --vs-padding: 5px 17px;
  --vs-border: none;
  --vs-border-radius: 8px;
  --vs-font-size: 14px;
  --vs-font-weight: 400;
  --vs-font-family: inherit;
  --vs-text-color: #0a0a0a;
  --vs-line-height: 17px;
  --vs-search-input-color: #717182;
  --vs-background-color: #fff;
  --vs-border-color: transparent;
  --vs-outline-width: 1px;
  --vs-outline-color: transparent;
  --vs-menu-background: #cbfbf1;
  --vs-dropdown-option--active-bg: var(--color-green);
  --vs-dropdown-option--selected-bg: var(--color-green);
  --vs-open-indicator-color: #717182;
}
@media(max-width:767px) {
  .custom-select__vue {
    --vs-font-size: 16px;
  }
}
.upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 26px;
  background: #ffffff;
  border: 2px dashed #cad5e2;
  border-radius: 10px;
  cursor: pointer;
}
.upload__icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  background: #cbfbf1;
  border-radius: 50%;
  margin-bottom: 8px;
}
.upload__title {
  display: block;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  color: #314158;
  text-align: center;
}
.upload__text {
  font-size: 12px;
  line-height: 16px;
  color: #62748e;
  text-align: center;
}
.preview {
  margin-top: 12px;
  text-align: center;
}
.preview img {
  max-width: 150px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}
.divider {
  width: 100%;
  height: 1px;
  background-color: #000;
  opacity: 0.1;
  margin: 32px 0;
}
.goal-block {
  padding: 24px 32px 32px;
  background: linear-gradient(90deg, #f8fafc 0%, #eff6ff 100%);
  box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1);
  border-radius: 14px;
}
.goal-block__set {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: end;
  gap: 16px;
  margin: 16px 0;
}
.goal-block__btn {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 36px;
  padding: 5px 17px;
  background: #ffffff;
  color: var(--color-dark);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  transition: opacity 0.3s ease;
  cursor: pointer;
}
.goal-block__btn:hover {
  opacity: 0.5;
}
.goal-block__progress {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 10px;
  padding: 16px;
}
.goal-block__progress-nums {
  font-weight: 600;
  font-size: 23px;
  line-height: 32px;
  color: #9810fa;
  margin: 0;
}
.goal-block__progress-title {
  font-size: 13px;
  line-height: 20px;
  color: #45556c;
}
.goal-block__progress-bar {
  position: relative;
  width: 100%;
  height: 8px;
  background: var(--color-light);
  border-radius: 4px;
}
.goal-block__progress-bar span {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: 4px;
  background: linear-gradient(90deg, #ad46ff 0%, #f6339a 100%);
}
.goal-block__progress-text {
  font-size: 12px;
  line-height: 16px;
  color: #62748e;
  margin: 0;
}
@media(max-width:559px) {
  .goal-block__set {
    grid-template-columns: 1fr;
  }
}
</style>
