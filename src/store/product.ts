import { defineStore } from 'pinia';
import { productApi } from '../api/productApi';
import type { Product } from '../api/types';

interface ProductState {
    products: Product[];
    categories: string[];
    selectedCategory: string;
    loading: boolean;
    error: string | null;
}

export const useProductStore = defineStore('product', {
    state: (): ProductState => ({
        products: [],
        categories: [],
        selectedCategory: 'all',
        loading: false,
        error: null,
    }),

    getters: {
        filteredProducts(state): Product[] {
            if (state.selectedCategory === 'all') return state.products;
            return state.products.filter((p) => p.category === state.selectedCategory);
        },
        hasError: (state) => !!state.error,
    },

    actions: {
        async fetchProducts(): Promise<void> {
            this.loading = true;
            this.error = null;
            try {
                this.products = await productApi.getAll();
            } catch (err) {
                this.error = err instanceof Error ? err.message : 'Failed to load products.';
                this.products = [];
            } finally {
                this.loading = false;
            }
        },

        async fetchCategories(): Promise<void> {
            try {
                this.categories = await productApi.getCategories();
            } catch {
                this.categories = [];
            }
        },

        async fetchProduct(id: number | string): Promise<Product | null> {
            this.loading = true;
            this.error = null;
            try {
                const product = await productApi.getById(id);
                this.products = [product];
                this.selectedCategory = 'all';
                return product;
            } catch (err) {
                this.error = err instanceof Error ? err.message : 'Failed to load product.';
                this.products = [];
                return null;
            } finally {
                this.loading = false;
            }
        },

        async init(): Promise<void> {
            if (this.products.length) return;
            await Promise.all([this.fetchProducts(), this.fetchCategories()]);
        },

        selectCategory(category: string): void {
            this.selectedCategory = category;
        },

        clearError(): void {
            this.error = null;
        },
    },
});