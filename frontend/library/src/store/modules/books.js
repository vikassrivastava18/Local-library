import axios from "axios";
import { backendUrl } from '@/config';
import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useBooksStore = defineStore("books", () => {
    const booksByGenre = ref({});
    const activeGenre = ref(null);
    const loading = ref(false);
    const error = ref(null);

    const books = computed(() => booksByGenre.value[activeGenre.value] || []);
    const isLoading = computed(() => loading.value);

    async function fetchBooksByGenre(genre) {
        if (activeGenre.value === genre && booksByGenre.value[genre]) {
            return;
        }
        loading.value = true;
        activeGenre.value = genre;

        try {
            const token = localStorage.getItem('auth_token');
            const headers = token ? { Authorization: `token ${token}` } : {};
            const response = await axios.get(`${backendUrl}catalog/books-list/${genre}/`, { headers });
            booksByGenre.value[genre] = response.data;
        } catch (fetchError) {
            error.value = fetchError;
        } finally {
            loading.value = false;
        }
    }

    return {
        booksByGenre,
        activeGenre,
        loading,
        error,
        books,
        isLoading,
        fetchBooksByGenre,
    };
});
