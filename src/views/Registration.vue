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
            label="Имя"
            placeholder="Ваше имя"
          />

          <CustomInput
            v-model="email"
            type="email"
            label="Электронная почта"
            placeholder="example@email.com"
          />

          <CustomInput
            v-model="password"
            type="password"
            label="Пароль"
            placeholder="Минимум 6 символов"
          />

          <CustomInput
            v-model="confirmPassword"
            type="password"
            label="Подтвердите пароль"
            placeholder="Повторите пароль"
          />

          <Button text="Создать аккаунт" :icon="accountIcon" type="submit" mod="violet"/>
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
import { ref } from 'vue'
import Logo from '@/components/Logo.vue'
import CustomInput from '@/components/CustomInput.vue'
import Button from '@/components/Button.vue'
import { supabase } from '@/supabase'

import { useRouter } from 'vue-router'

const accountIcon = new URL('@/assets/svg/account.svg', import.meta.url).href
const arrowIcon = new URL('@/assets/svg/arrow.svg', import.meta.url).href

const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const success = ref(false)
const loading = ref(false)

async function registerUser() {
  error.value = ''
  success.value = false

  if (password.value !== confirmPassword.value) {
    error.value = 'Пароли не совпадают'
    return
  }

  loading.value = true

  const { data, error: supaError } = await supabase.auth.signUp({
    email: email.value,
    password: password.value,
    options: {
      data: { full_name: name.value },
    },
  })

  loading.value = false

  if (supaError) {
    error.value = supaError.message
  } else {
    success.value = true
    name.value = email.value = password.value = confirmPassword.value = ''
    router.push('/login')
  }
}
</script>

<style scoped>
  .entry__img::after {
    background: linear-gradient(0deg, rgba(89, 22, 139, 0.2) 0%, rgba(89, 22, 139, 0) 100%);
  }
</style>
