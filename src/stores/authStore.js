import { defineStore } from 'pinia'
import { supabase } from '@/supabase'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        loading: false,
    }),

    actions: {
        async fetchUser() {
            const { data } = await supabase.auth.getSession()
            this.user = data.session?.user ?? null
        },

        async signOut() {
            await supabase.auth.signOut()
            this.user = null
        },

        listenAuthChanges() {
            supabase.auth.onAuthStateChange((_, session) => {
                this.user = session?.user ?? null
            })
        },
    },
})
