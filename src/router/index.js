import { createRouter, createWebHistory } from 'vue-router'
import { supabase } from '@/supabase'
import Authorization from '@/views/Authorization.vue'
import Main from '@/views/Main.vue'
import Registration from '@/views/Registration.vue'
import Library from '@/views/Library.vue'
import AddBook from '@/views/AddBook.vue'
import Book from '@/views/Book.vue'

const routes = [
    {
        path: '/login',
        name: 'login',
        component: Authorization,
    },
    {
        path: '/singup',
        name: 'singup',
        component: Registration,
    },
    {
        path: '/:pathMatch(.*)*',
        redirect: '/login',
    },
    {
        path: '/',
        name: 'main',
        component: Main,
        meta: { requiresAuth: true },
    },
    {
        path: '/library',
        name: 'library',
        component: Library,
        meta: { requiresAuth: true },
    },
    {
        path: '/add',
        name: 'add',
        component: AddBook,
        meta: { requiresAuth: true },
    },
    {
        path: '/book/:id',
        name: 'book',
        component: Book,
        props: true,
        meta: { requiresAuth: true },
    },
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    linkActiveClass: 'active',
    routes,
    scrollBehavior(to) {
        if (to.hash) {
            return {
                el: to.hash,
                behavior: 'smooth',
            }
        }
        return { top: 0 }
    },
})

router.beforeEach(async (to) => {
    const {
        data: { session },
    } = await supabase.auth.getSession()

    if (to.meta.requiresAuth && !session) {
        return { path: '/login' }
    }

    if (to.path === '/login' && session) {
        return { path: '/' }
    }

    return true
})

export default router