import { defineStore } from 'pinia'
import { supabase } from '@/supabase'
import { useAuthStore } from './authStore'

const cyrillicToLatinMap = {
    А: "A", а: "a", Б: "B", б: "b", В: "V", в: "v", Г: "G", г: "g",
    Д: "D", д: "d", Е: "E", е: "e", Ё: "Yo", ё: "yo", Ж: "Zh", ж: "zh",
    З: "Z", з: "z", И: "I", и: "i", Й: "Y", й: "y", К: "K", к: "k",
    Л: "L", л: "l", М: "M", м: "m", Н: "N", н: "n", О: "O", о: "o",
    П: "P", п: "p", Р: "R", р: "r", С: "S", с: "s", Т: "T", т: "t",
    У: "U", у: "u", Ф: "F", ф: "f", Х: "Kh", х: "kh", Ц: "Ts", ц: "ts",
    Ч: "Ch", ч: "ch", Ш: "Sh", ш: "sh", Щ: "Sch", щ: "sch", Ъ: "", ъ: "",
    Ы: "Y", ы: "y", Ь: "", ь: "", Э: "E", э: "e", Ю: "Yu", ю: "yu",
    Я: "Ya", я: "ya"
}

const translit = (text) => {
    return text.split('').map(char => cyrillicToLatinMap[char] || char).join('')
}

const sanitizeFileName = (name) => {
    return translit(name)
        .replace(/[^a-zA-Z0-9._-]/g, '_')
}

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
                return data[0]
            }
        },

        async updateBook(id, updates) {
            const { data, error } = await supabase
                .from('books')
                .update(updates)
                .eq('id', id)
                .select()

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

        async uploadBookCover(file) {
            if (!file) return null;

            const auth = useAuthStore();
            if (!auth.user) {
                await auth.fetchUser();
            }
            if (!auth.user) {
                console.error('Ошибка при загрузке обложки: пользователь не авторизован');
                return null;
            }

            const safeName = sanitizeFileName(file.name)
            const fileName = `${auth.user.id}-${Date.now()}-${safeName}`;

            const { data, error } = await supabase.storage
                .from('covers')
                .upload(fileName, file, {
                    cacheControl: '3600',
                    upsert: false,
                    contentType: file.type || 'image/jpeg',
                });

            if (error) {
                console.error('Ошибка при загрузке обложки:', error);
                return null;
            }

            const { data: publicUrl } = supabase.storage
                .from('covers')
                .getPublicUrl(data.path);

            return publicUrl.publicUrl;
        }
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
