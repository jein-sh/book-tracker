import { defineStore } from 'pinia'
import { supabase } from '@/supabase'
import { useAuthStore } from './authStore'
import { useBooksStore } from './bookStore'

export const useGoalsStore = defineStore('goals', {
    state: () => ({
        goal: null,
        loading: false,
        error: null,
    }),

    actions: {
        async fetchGoal(year = new Date().getFullYear()) {
            const auth = useAuthStore()
            if (!auth.user) return

            this.loading = true
            const { data, error } = await supabase
                .from('goals')
                .select('*')
                .eq('user_id', auth.user.id)
                .eq('year', year)
                .maybeSingle()

            this.loading = false
            if (error) this.error = error.message
            else this.goal = data
        },

        async setGoal(books_goal = 0, year = new Date().getFullYear()) {
            const auth = useAuthStore()
            if (!auth.user) return

            const goalValue = Number(books_goal) || 0

            const { data, error } = await supabase
                .from('goals')
                .upsert(
                    {
                        user_id: auth.user.id,
                        year,
                        books_goal: goalValue,
                    },
                    { onConflict: ['user_id', 'year'] }
                )
                .select()

            if (error) {
                this.error = error.message
                console.error('Ошибка при установке цели:', error.message)
            } else if (data?.length) {
                this.goal = data[0]
            }
        }
    },
    getters: {
        readBooks() {
            const booksStore = useBooksStore()
            if (!booksStore.books) return 0
            return booksStore.books.filter(b => b.progress === 100).length
        },

        progressText() {
            const total = this.goal?.books_goal || 0
            const read = this.readBooks
            return `${read} / ${total}`
        },

        progressPercentage() {
            const total = this.goal?.books_goal || 0
            if (total === 0) return 0
            return Math.min(100, Math.round((this.readBooks / total) * 100))
        },
        remainingBooks() {
            const total = this.goal?.books_goal || 0
            const read = this.readBooks
            return Math.max(0, total - read)
        },
    },
})