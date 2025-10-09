import { defineStore } from 'pinia'
import { supabase } from '@/supabase'
import { useAuthStore } from './authStore'

export const useBooksStore = defineStore('books', {
    state: () => ({
        books: [],
        filteredBooks: [],
        loading: false,
        error: null,
    }),

    actions: {
        async fetchBooks() {
            const auth = useAuthStore()
            if (!auth.user) return

            this.loading = true
            this.error = null

            const { data, error } = await supabase
                .from('books')
                .select(`*, genre:genres(name)`)
                .eq('user_id', auth.user.id)
                .order('created_at', { ascending: false })

            this.loading = false

            if (error) this.error = error.message
            else {
                this.books = data || []
                this.filteredBooks = data || []
            }
        },

        async addBook(book) {
            const auth = useAuthStore()
            if (!auth.user) {
                console.error('❌ Пользователь не найден, книга не добавлена')
                return
            }

            const { data, error } = await supabase
                .from('books')
                .insert([{ ...book, user_id: auth.user.id }])
                .select()

            if (error) console.error('Ошибка при добавлении книги:', error)
            else if (data && data.length) {
                this.books.unshift(data[0])
                this.filteredBooks.unshift(data[0])
                console.log('✅ Книга добавлена:', data[0])
            }
        },

        async updateBook(id, updates) {
            const { data, error } = await supabase
                .from('books')
                .update(updates)
                .eq('id', id)
                .select()

            if (error) {
                console.error('Ошибка при обновлении книги:', error)
                return
            }

            if (data && data.length) {
                const index = this.books.findIndex(b => b.id === id)
                if (index !== -1) {
                    this.books[index] = { ...this.books[index], ...data[0] }
                }

                const filteredIndex = this.filteredBooks.findIndex(b => b.id === id)
                if (filteredIndex !== -1) {
                    this.filteredBooks[filteredIndex] = { ...this.filteredBooks[filteredIndex], ...data[0] }
                }
            }
        },

        async deleteBook(id) {
            const { error } = await supabase.from('books').delete().eq('id', id)
            if (error) console.error('Ошибка при удалении книги:', error)
            else {
                this.books = this.books.filter(b => b.id !== id)
                this.filteredBooks = this.filteredBooks.filter(b => b.id !== id)
            }
        },

        applyFilter(filter) {
            if (filter === 'all') this.filteredBooks = this.books
            else if (filter === 'read') this.filteredBooks = this.books.filter(b => b.progress === 100)
            else if (filter === 'inProgress') this.filteredBooks = this.books.filter(b => b.progress > 0 && b.progress < 100)
            else if (filter === 'planned') this.filteredBooks = this.books.filter(b => b.progress === 0)
        },

        applySearch(query) {
            const q = query.toLowerCase()
            this.filteredBooks = this.books.filter(b =>
                b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
            )
        },
    },

    getters: {
        readBooks(state) {
            return state.books.filter(b => b.progress === 100).length
        },
        inProgressBooks(state) {
            return state.books.filter(b => b.progress > 0 && b.progress < 100).length
        },
        plannedBooks(state) {
            return state.books.filter(b => b.progress === 0).length
        },
        lastReadBooks(state) {
            return state.books
                .filter(b => b.progress === 100 && b.rating)
                .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
                .slice(0, 2)
        },
    },
})
