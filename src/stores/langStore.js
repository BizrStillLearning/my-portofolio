import { defineStore } from 'pinia';
import { messages, applyDirection } from '../il8n.js';

export const useLangStore = defineStore('language', {
    state: () => ({
        currentLang: (localStorage.getItem('user_lang') || 'en').toLowerCase(),
        messages
    }),
    getters: {
        t: (state) => state.messages[state.currentLang] || state.messages.en
    },
    actions: {
        setLanguage(lang) {
            const normalized = (lang || 'en').toLowerCase();
            this.currentLang = normalized;
            localStorage.setItem('user_lang', normalized);
            applyDirection(normalized);
        }
    }
});
