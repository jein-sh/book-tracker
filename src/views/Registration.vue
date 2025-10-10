<template>
  <main>
    <div class="entry">
      <div class="entry__content">
        <div class="entry__logo">
          <Logo title="Book Tracker" text="Начните свой читательский путь" color="violet" mod="big"/>
        </div>
        <div class="entry__block">
          <div class="entry__title">Присоединяйтесь к сообществу читателей</div>
          <div class="entry__text">
            Создайте свой персональный трекер книг и начните организовывать свою библиотеку уже сегодня. Ставьте цели и достигайте их!
          </div>
          <ul class="entry__list">
            <li class="entry__item">Отслеживание прогресса чтения</li>
            <li class="entry__item">Организация личной библиотеки</li>
            <li class="entry__item">Постановка и достижение целей</li>
          </ul>
          <div class="entry__img">
            <img src="/img/lib.jpg" alt="Библиотека">
          </div>
        </div>
      </div>
      <div class="entry__form form">
        <h1 class="form__title">Создать аккаунт</h1>
        <div class="form__subtitle">Заполните данные для создания вашего аккаунта</div>

        <form @submit.prevent="registerUser">
          <CustomInput
            v-model="name"
            type="text"
            name="name"
            label="Имя"
            placeholder="Ваше имя"
            :error="errorInput.name"
          />

          <CustomInput
            v-model="email"
            type="email"
            name="email"
            label="Электронная почта"
            placeholder="example@email.com"
            :error="errorInput.email"
          />

          <CustomInput
            v-model="password"
            type="password"
            name="password"
            label="Пароль"
            placeholder="Минимум 6 символов"
            :error="errorInput.password"
          />

          <CustomInput
            v-model="confirmPassword"
            type="password"
            name="confirm_password"
            label="Подтвердите пароль"
            placeholder="Повторите пароль"
            :error="errorInput.confirmPassword"
          />

          <Button 
            text="Создать аккаунт" 
            :icon="accountIcon" 
            type="submit" 
            mod="violet"
            :loading="loading"
            :disabled="loading"
          />
        </form>
        <div class="entry__divider">или</div>

        <div class="entry__divider-text">Уже есть аккаунт?</div>

        <RouterLink to="/login" class="entry__btn">
          <inline-svg :src="arrowIcon"/>
          Войти в аккаунт
        </RouterLink>

        <div class="entry__note">
          Создавая аккаунт, вы соглашаетесь с нашими <a href="#">Условиями использования</a> и <a href="#">Политикой конфиденциальности</a>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import Logo from '@/components/Logo.vue'
import CustomInput from '@/components/CustomInput.vue'
import Button from '@/components/Button.vue'

import { ref, reactive} from 'vue'
import { supabase } from '@/supabase'
import { useRouter } from 'vue-router'
import { toast } from "vue3-toastify"

const accountIcon = new URL('@/assets/svg/account.svg', import.meta.url).href
const arrowIcon = new URL('@/assets/svg/arrow.svg', import.meta.url).href

const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)

const errorInput = reactive({
  name: false,
  email: false,
  password: false,
  confirmPassword: false
})

const validateForm = () => {
  let isValid = true
  errorInput.name = name.value.trim().length < 3
  if (errorInput.name) {
    toast("Имя должно содержать минимум 3 символа", { type: "error", autoClose: 2000 })
    isValid = false
  }

  errorInput.email = !email.value.includes('@')
  if (errorInput.email) {
    toast("Введите корректный email", { type: "error", autoClose: 2000 })
    isValid = false
  }

  errorInput.password = password.value.length < 6
  if (errorInput.password) {
    toast("Пароль должен быть минимум 6 символов", { type: "error", autoClose: 2000 })
    isValid = false
  }

  errorInput.confirmPassword = confirmPassword.value !== password.value
  if (errorInput.confirmPassword) {
    toast("Пароли не совпадают", { type: "error", autoClose: 2000 })
    isValid = false
  }

  return isValid
}

async function registerUser() {
  if (!validateForm()) return

  loading.value = true

  const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
    email: email.value,
    password: password.value,
    options: {
      data: { full_name: name.value },
    },
  })

  if (signUpError) {
    toast("Ошибка регистрации: " + signUpError.message, { type: "error", autoClose: 2500 })
    loading.value = false
    return
  }

  const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
    email: email.value,
    password: password.value,
  })

  loading.value = false
  if (signInError) {
    toast("Не удалось войти: " + signInError.message, { type: "error", autoClose: 2500 })
    return
  }
  toast("Регистрация и вход успешны!", { type: "success", autoClose: 2000 })
  name.value = email.value = password.value = confirmPassword.value = ''
  router.push('/') 
}
</script>

<style scoped>
  .entry__img::after {
    background: linear-gradient(0deg, rgba(89, 22, 139, 0.2) 0%, rgba(89, 22, 139, 0) 100%);
  }
  .entry__btn:hover,
  .entry__btn:focus {
      border-color: var(--color-violet);
  }
</style>
