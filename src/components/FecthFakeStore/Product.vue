<template>
    <main class="min-h-[calc(100vh-70px)] bg-slate-50 pb-20">
        <!-- Hero -->
        <section class="relative overflow-hidden bg-gradient-to-br from-sky-600 via-indigo-600 to-violet-700 px-6 py-14 text-center">
            <div class="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-2xl"></div>
            <div class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-2xl"></div>

            <p class="mb-3 text-xs font-extrabold tracking-[0.25em] text-sky-200 uppercase">Live from FakeStore API</p>
            <h1 class="m-0 text-3xl font-extrabold text-white sm:text-4xl">
                <span class="text-amber-300">✨</span> Products &nbsp;·&nbsp; <span class="text-amber-300">API</span>
            </h1>
            <p class="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-indigo-100 sm:text-base">
                {{ apiStatus }} — fetched with Axios, filtered by category, sorted & searched live.
            </p>

            <div v-if="!store.loading && !store.hasError" class="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-bold text-white backdrop-blur">
                <span class="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                {{ productCountText }}
            </div>
        </section>

        <!-- Toolbar -->
        <section class="mx-auto max-w-7xl px-6 pt-8 max-sm:px-5">
            <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div class="relative flex-1">
                    <span class="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400">🔍</span>
                    <input
                        v-model="search"
                        type="text"
                        placeholder="Search products..."
                        class="w-full rounded-xl border border-gray-200 bg-white py-3.5 pr-4 pl-11 text-sm font-medium text-gray-800 placeholder-gray-400 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20"
                    />
                </div>
                <select
                    v-model="sortBy"
                    class="cursor-pointer rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm font-semibold text-gray-800 shadow-sm outline-none focus:border-indigo-400"
                >
                    <option value="default">Sort: Featured</option>
                    <option value="price-asc">Price: Low → High</option>
                    <option value="price-desc">Price: High → Low</option>
                    <option value="name">Name: A → Z</option>
                    <option value="rating">Top Rated</option>
                </select>
            </div>

            <!-- Category chips -->
            <div class="mt-5 flex flex-wrap gap-2.5">
                <button
                    @click="store.selectCategory('all')"
                    class="cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all duration-200"
                    :class="store.selectedCategory === 'all' ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/30' : 'bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-indigo-50 hover:text-indigo-500'"
                >
                    All
                </button>
                <button
                    v-for="cat in store.categories"
                    :key="cat"
                    @click="store.selectCategory(cat)"
                    class="cursor-pointer rounded-full px-4 py-2 text-xs font-bold capitalize transition-all duration-200"
                    :class="store.selectedCategory === cat ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/30' : 'bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-indigo-50 hover:text-indigo-500'"
                >
                    {{ cat }}
                </button>
            </div>
        </section>

        <!-- Body -->
        <section class="mx-auto max-w-7xl px-6 pt-10 max-sm:px-5">
            <!-- Loading skeletons -->
            <div v-if="store.loading" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <div v-for="n in 8" :key="n" class="overflow-hidden rounded-2xl border border-gray-100 bg-white">
                    <div class="h-52 animate-pulse bg-gray-200"></div>
                    <div class="flex flex-col gap-3 p-5">
                        <div class="h-4 w-3/4 animate-pulse rounded-lg bg-gray-200"></div>
                        <div class="h-3 w-full animate-pulse rounded-lg bg-gray-100"></div>
                        <div class="h-3 w-1/2 animate-pulse rounded-lg bg-gray-100"></div>
                        <div class="h-10 w-full animate-pulse rounded-xl bg-gray-100"></div>
                    </div>
                </div>
            </div>

            <!-- Error state -->
            <div v-else-if="store.hasError" class="rounded-2xl border border-dashed border-red-200 bg-red-50 px-8 py-16 text-center">
                <p class="m-0 mb-2 text-4xl">😵</p>
                <h3 class="m-0 text-lg font-bold text-red-600">Something went wrong</h3>
                <p class="mx-auto mt-1 mb-6 max-w-md text-sm text-red-400">{{ store.error }}</p>
                <button
                    @click="retry"
                    class="cursor-pointer rounded-xl bg-red-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-red-600"
                >
                    ↻ Try again
                </button>
            </div>

            <!-- Products grid -->
            <template v-else>
                <p v-if="filtered.length" class="mb-6 text-sm font-semibold text-gray-500">
                    Showing <span class="text-indigo-500">{{ filtered.length }}</span> of {{ store.products.length }} products
                </p>

                <div v-if="filtered.length" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    <RouterLink
                        v-for="pro in filtered"
                        :key="pro.id"
                        :to="`/product-api/${pro.id}`"
                        class="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/15"
                    >
                        <div class="relative h-52 overflow-hidden bg-gray-100">
                            <img
                                :src="pro.image"
                                :alt="pro.title"
                                loading="lazy"
                                class="h-full w-full object-cover p-6 transition-transform duration-500 group-hover:scale-110"
                            />
                            <span class="absolute top-3.5 right-3.5 rounded-full bg-sky-500/90 px-3 py-1.5 text-[11px] font-extrabold text-white backdrop-blur">
                                {{ pro.category }}
                            </span>
                        </div>

                        <div class="flex flex-1 flex-col gap-2 p-5">
                            <h3 class="m-0 line-clamp-1 text-base font-bold text-gray-900">{{ pro.title }}</h3>

                            <div class="flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                                <span class="text-amber-500">★ {{ pro.rating.rate.toFixed(1) }}</span>
                                <span class="text-gray-300">·</span>
                                <span>{{ pro.rating.count }} reviews</span>
                            </div>

                            <p class="m-0 line-clamp-2 flex-1 text-sm leading-relaxed text-gray-500">{{ pro.description }}</p>

                            <div class="mt-2 flex items-center justify-between">
                                <span class="text-xl font-extrabold text-indigo-500">${{ pro.price.toFixed(2) }}</span>
                                <span class="cursor-pointer rounded-xl border-none bg-indigo-500 px-4 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:bg-indigo-600 active:scale-95">
                                    🛒 View
                                </span>
                            </div>
                        </div>
                    </RouterLink>
                </div>

                <!-- Empty state -->
                <div v-else class="rounded-2xl border border-dashed border-gray-300 bg-white py-20 text-center">
                    <p class="m-0 mb-1 text-4xl">🔎</p>
                    <h3 class="m-0 text-lg font-bold text-gray-800">No products found</h3>
                    <p class="mt-1 mb-6 text-sm text-gray-500">Try a different keyword or reset the filters.</p>
                    <button
                        @click="resetFilters"
                        class="cursor-pointer rounded-xl bg-indigo-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-600"
                    >
                        Reset filters
                    </button>
                </div>
            </template>
        </section>
    </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useProductStore } from '../../store/product';

const store = useProductStore();

const search = ref('');
const sortBy = ref('default');

const apiStatus = computed(() =>
    store.loading ? 'Loading products…' : store.hasError ? 'Oops — request failed' : 'Fetched live from fakestoreapi.com'
);

const productCountText = computed(() => {
    const total = store.products.length;
    return `${total} product${total === 1 ? '' : 's'} online`;
});

const filtered = computed(() => {
    const keyword = search.value.trim().toLowerCase();

    let list = store.filteredProducts.filter(
        (pro) =>
            pro.title.toLowerCase().includes(keyword) ||
            pro.category.toLowerCase().includes(keyword) ||
            pro.description.toLowerCase().includes(keyword)
    );

    switch (sortBy.value) {
        case 'price-asc':
            list = [...list].sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            list = [...list].sort((a, b) => b.price - a.price);
            break;
        case 'name':
            list = [...list].sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'rating':
            list = [...list].sort((a, b) => b.rating.rate - a.rating.rate);
            break;
    }
    return list;
});

const retry = () => {
    store.clearError();
    store.fetchProducts();
};

const resetFilters = () => {
    search.value = '';
    sortBy.value = 'default';
    store.selectCategory('all');
};

onMounted(() => {
    store.init();
});
</script>