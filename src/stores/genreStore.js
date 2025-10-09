import { defineStore } from 'pinia'
import { supabase } from '@/supabase'

export const useGenreStore = defineStore('genres', {
    state: () => ({
        genres: [],
        loading: false,
        error: null,
    }),

    actions: {
        async fetchGenres() {
            this.loading = true
            const { data, error } = await supabase.from('genres').select('*').order('name')
            this.loading = false

            if (error) {
                this.error = error.message
            } else {
                this.genres = data
            }
        },
    },
})
