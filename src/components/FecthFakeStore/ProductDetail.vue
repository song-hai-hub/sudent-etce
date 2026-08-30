<template>
    <main class="min-h-[calc(100vh-70px)] bg-slate-50 pb-20">
        <!-- Loading -->
        <div v-if="store.loading" class="mx-auto grid max-w-6xl gap-8 px-6 pt-10 sm:grid-cols-2">
            <div class="h-[420px] animate-pulse rounded-2xl bg-gray-200"></div>
            <div class="flex flex-col gap-4">
                <div class="h-6 w-24 animate-pulse rounded-lg bg-gray-200"></div>
                <div class="h-10 w-full animate-pulse rounded-xl bg-gray-200"></div>
                <div class="h-5 w-1/2 animate-pulse rounded-lg bg-gray-200"></div>
                <div class="h-24 w-full animate-pulse rounded-xl bg-gray-100"></div>
                <div class="h-14 w-full animate-pulse rounded-xl bg-gray-100"></div>
            </div>
        </div>

        <!-- Error -->
        <div v-else-if="store.hasError" class="mx-auto max-w-xl px-6 pt-20 text-center">
            <p class="m-0 mb-2 text-4xl">😵</p>
            <h3 class="m-0 text-lg font-bold text-red-600">Couldn't load this product</h3>
            <p class="mt-1 mb-6 text-sm text-red-400">{{ store.error }}</p>
            <button
                @click="load"
                class="cursor-pointer rounded-xl bg-red-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-red-600"
            >
                ↻ Try again
            </button>
        </div>

        <!-- Detail -->
        <template v-else-if="product">
            <div class="mx-auto max-w-6xl px-6 pt-8">
                <button
                    @click="router.back()"
                    class="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-600 shadow-sm transition hover:border-indigo-300 hover:text-indigo-500"
                >
                    ← Back
                </button>

                <div class="grid gap-8 rounded-3xl border border-gray-100 bg-white p-6 shadow-lg shadow-indigo-500/5 sm:p-10 lg:grid-cols-2">
                    <!-- Image -->
                    <div class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-indigo-50 p-8">
                        <span class="absolute top-4 left-4 rounded-full bg-indigo-500 px-3.5 py-1.5 text-[11px] font-extrabold tracking-wide text-white uppercase">
                            {{ product.category }}
                        </span>
                        <img
                            :src="product.image"
                            :alt="product.title"
                            class="mx-auto h-[320px] w-full object-contain transition-transform duration-500 hover:scale-105 sm:h-[400px]"
                        />
                    </div>

                    <!-- Info -->
                    <div class="flex flex-col gap-5">
                        <div>
                            <h1 class="m-0 text-2xl font-extrabold text-gray-900 sm:text-3xl">{{ product.title }}</h1>
                        </div>

                        <div class="flex flex-wrap items-center gap-3 text-sm">
                            <span class="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1.5 font-bold text-amber-600">
                                ★ {{ product.rating.rate.toFixed(1) }}
                            </span>
                            <span class="text-gray-400">·</span>
                            <span class="font-semibold text-gray-500">{{ product.rating.count }} reviews</span>
                        </div>

                        <div class="flex items-end gap-3">
                            <span class="text-3xl font-extrabold text-indigo-500 sm:text-4xl">${{ product.price.toFixed(2) }}</span>
                            <span class="mb-1 text-sm text-gray-400 line-through">${{ (product.price * 1.3).toFixed(2) }}</span>
                        </div>

                        <p class="m-0 text-[15px] leading-relaxed text-gray-600">{{ product.description }}</p>

                        <div class="mt-1 flex flex-col gap-3">
                            <div class="flex items-center gap-3">
                                <div class="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-1">
                                    <button @click="quantity = Math.max(1, quantity - 1)" class="cursor-pointer px-4 py-3 text-lg font-bold text-gray-600 hover:text-indigo-500">−</button>
                                    <span class="w-10 text-center text-lg font-bold text-gray-900">{{ quantity }}</span>
                                    <button @click="quantity++" class="cursor-pointer px-4 py-3 text-lg font-bold text-gray-600 hover:text-indigo-500">+</button>
                                </div>
                                <button
                                    class="flex-1 cursor-pointer rounded-xl border-none bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-indigo-500/30 transition hover:opacity-90 active:scale-95"
                                >
                                    🛒 Add to Cart · ${{ (product.price * quantity).toFixed(2) }}
                                </button>
                            </div>
                            <button class="cursor-pointer rounded-xl border-2 border-indigo-200 bg-indigo-50 px-6 py-3 text-sm font-bold text-indigo-500 transition hover:bg-indigo-100">
                                ♥ Add to Wishlist
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </template>
    </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useProductStore } from '../../store/product';
import type { Product } from '../../api/types';

const store = useProductStore();
const route = useRoute();
const router = useRouter();

const quantity = ref(1);

const product = computed<Product | null>(() => store.products.find((p) => p.id === Number(route.params.id)) ?? null);

const load = () => {
    store.fetchProduct(route.params.id as string);
};

watch(
    () => route.params.id,
    () => {
        quantity.value = 1;
        load();
    }
);

onMounted(load);
</script>
