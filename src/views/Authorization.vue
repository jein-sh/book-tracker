<template>
  <main>
    <div class="entry">
      <div class="entry__content">
        <div class="entry__logo">
          <Logo title="Book Tracker" text="Ваш персональный трекер чтения" color="green" mod="big"/>
        </div>
        <div class="entry__block">
          <div class="entry__title">Отслеживайте свои книги</div>
          <div class="entry__subtitle">
            Организуйте свою библиотеку, ставьте цели чтения и следите за прогрессом. Создайте идеальную систему для управления вашими книгами.
          </div>
          <div class="entry__img">
            <img src="/img/lib.jpg" alt="Библиотека">
          </div>
        </div>
      </div>

      <div class="entry__form form">
        <h1 class="form__title">Добро пожаловать!</h1>
        <div class="form__subtitle">Войдите в свой аккаунт, чтобы продолжить чтение</div>

        <form @submit.prevent="loginUser">
          <CustomInput
            v-model="email"
            type="email"
            label="Электронная почта"
            placeholder="example@email.com"
            :error="emailError"
          />

          <CustomInput
            v-model="password"
            type="password"
            label="Пароль"
            placeholder="Введите пароль"
            :error="passwordError"
          />

          <Button text="Войти" :icon="enterIcon" :loading="loading" type="submit"/>
        </form>

          <div class="entry__divider">или</div>

          <div class="entry__divider-text">Нет аккаунта?</div>

          <RouterLink to="/singup" class="entry__btn">
            Создать аккаунт
            <inline-svg :src="arrowIcon" class="arrow-left"/>
          </RouterLink>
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
import { toast } from "vue3-toastify"

const enterIcon = new URL('@/assets/svg/enter.svg', import.meta.url).href
const arrowIcon = new URL('@/assets/svg/arrow.svg', import.meta.url).href

const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const emailError = ref(false)
const passwordError = ref(false)

async function loginUser() {
  emailError.value = false
  passwordError.value = false

  if (!email.value || email.value.length < 3) {
    emailError.value = true
    toast("Введите корректный email", { type: "error", autoClose: 2000 })
    return
  }
  if (!password.value || password.value.length < 6) {
    passwordError.value = true
    toast("Пароль должен быть минимум 6 символов", { type: "error", autoClose: 2000 })
    return
  }

  loading.value = true
  const { data, error: signInError } = await supabase.auth.signInWithPassword({
    email: email.value,
    password: password.value,
  })
  loading.value = false

  if (signInError) {
    toast(signInError.message, { type: "error", autoClose: 2000 })
  } else if (data?.user) {
    toast("Вы успешно вошли!", { type: "success", autoClose: 1500 })
    router.push('/')
  }
}
</script>

<style scoped>
  .entry__img::after {
    background: linear-gradient(0deg, rgba(11, 79, 74, 0.2) 0%, rgba(11, 79, 74, 0) 100%);
  }
  .entry__btn:hover,
  .entry__btn:focus {
      border-color: var(--color-green);
  }
</style>
