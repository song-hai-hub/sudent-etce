import http from './http';
import type { Product } from './types';

/**
 * Product API — typed, thin, and reusable.
 * Endpoints mirror the FakeStore API.
 */
export const productApi = {
    /** GET /products — all products, optionally limited. */
    async getAll(limit?: number): Promise<Product[]> {
        const { data } = await http.get<Product[]>('/products', {
            params: limit ? { limit } : {},
        });
        return data;
    },

    /** GET /products/:id — single product. */
    async getById(id: number | string): Promise<Product> {
        const { data } = await http.get<Product>(`/products/${id}`);
        return data;
    },

    /** GET /products/categories — list of category names. */
    async getCategories(): Promise<string[]> {
        const { data } = await http.get<string[]>('/products/categories');
        return data;
    },

    /** GET /products/category/:category — products in one category. */
    async getByCategory(category: string): Promise<Product[]> {
        const { data } = await http.get<Product[]>(`/products/category/${category}`);
        return data;
    },
};