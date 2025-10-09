import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import InlineSvg from 'vue-inline-svg'
import './style.css'
import { useAuthStore } from '@/stores/authStore'

async function initApp() {
    const app = createApp(App)
    app.component('inline-svg', InlineSvg)

    const pinia = createPinia()
    app.use(pinia)
    app.use(router)

    const authStore = useAuthStore(pinia)
    await authStore.fetchUser()

    app.mount('#app')
}

initApp()