<template>
    <main class="min-h-[calc(100vh-70px)] bg-slate-50 pb-20">
        <!-- Hero -->
        <section class="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-600 px-6 py-16 text-center sm:py-20">
            <div class="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-2xl"></div>
            <div class="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-2xl"></div>

            <p class="mb-3 text-xs font-extrabold tracking-[0.25em] text-indigo-200 uppercase">Our Collection</p>
            <h1 class="m-0 text-4xl font-extrabold text-white sm:text-5xl">Find Your Perfect <span class="text-amber-300">Laptop</span></h1>
            <p class="mx-auto mt-4 max-w-xl text-base leading-relaxed text-indigo-100">
                Browse {{ products.length }} premium laptops with free delivery, warranty, and easy returns.
            </p>

            <!-- Search + Sort -->
            <div class="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
                <div class="relative flex-1">
                    <span class="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400">🔍</span>
                    <input
                        v-model="search"
                        type="text"
                        placeholder="Search laptops..."
                        class="w-full rounded-xl border border-white/30 bg-white/95 py-3.5 pr-4 pl-11 text-sm font-medium text-gray-800 placeholder-gray-400 shadow-lg outline-none transition focus:border-white focus:ring-2 focus:ring-white/50"
                    />
                </div>
                <select
                    v-model="sortBy"
                    class="cursor-pointer rounded-xl border border-white/30 bg-white/95 px-4 py-3.5 text-sm font-semibold text-gray-800 shadow-lg outline-none"
                >
                    <option value="default">Sort: Featured</option>
                    <option value="price-asc">Price: Low → High</option>
                    <option value="price-desc">Price: High → Low</option>
                    <option value="name">Name: A → Z</option>
                </select>
            </div>
        </section>

        <!-- Grid -->
        <section class="mx-auto max-w-7xl px-6 pt-12 max-sm:px-5">
            <!-- Result count -->
            <p class="mb-6 text-sm font-semibold text-gray-500" v-if="filtered.length">
                Showing <span class="text-indigo-500">{{ filtered.length }}</span> of {{ products.length }} products
            </p>

            <div v-if="filtered.length" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <article
                    v-for="pro in filtered"
                    :key="pro.id"
                    class="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/15"
                >
                    <!-- Image -->
                    <router-link :to="`/products/${pro.id}`" class="relative block h-52 overflow-hidden bg-gray-100">
                        <img
                            :src="pro.gallery.img1"
                            :alt="pro.name"
                            loading="lazy"
                            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <span class="absolute top-3.5 left-3.5 rounded-full px-3 py-1.5 text-[11px] font-bold text-white" :class="pro.qty < 25 ? 'bg-amber-500' : 'bg-emerald-500'">
                            {{ pro.qty < 25 ? `Only ${pro.qty} left` : 'In Stock' }}
                        </span>
                        <span class="absolute top-3.5 right-3.5 rounded-full bg-red-500 px-3 py-1.5 text-[11px] font-extrabold text-white">
                            -{{ 5 + (pro.id % 4) * 5 }}%
                        </span>
                        <span class="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-indigo-600/90 to-transparent py-3 text-center text-sm font-bold text-white transition-transform duration-300 group-hover:translate-y-0">
                            View Details →
                        </span>
                    </router-link>

                    <!-- Body -->
                    <div class="flex flex-1 flex-col gap-2 p-5">
                        <div class="flex items-center justify-between">
                            <h3 class="m-0 truncate text-base font-bold text-gray-900">{{ pro.name }}</h3>
                            <span class="shrink-0 text-xs tracking-wider text-amber-500">★ {{ (4 + (pro.id % 10) / 10).toFixed(1) }}</span>
                        </div>

                        <p class="m-0 line-clamp-2 flex-1 text-sm leading-relaxed text-gray-500">{{ pro.description }}</p>

                        <div class="mt-2 flex items-end justify-between">
                            <div>
                                <span class="text-xl font-extrabold text-indigo-500">${{ finalPrice(pro.id) }}</span>
                                <span class="ml-2 text-xs font-semibold text-gray-400 line-through">${{ pro.price }}</span>
                            </div>
                        </div>

                        <button @click="counter.increase" class="mt-2 w-full cursor-pointer rounded-xl border-none bg-indigo-500 py-3 text-sm font-bold text-white transition-all duration-200 hover:bg-indigo-600 active:scale-95">
                            🛒 Add to Cart
                        </button>
                    </div>
                </article>
            </div>

            <!-- Empty state -->
            <div v-else class="rounded-2xl border border-dashed border-gray-300 bg-white py-20 text-center">
                <p class="m-0 mb-1 text-4xl">🔎</p>
                <h3 class="m-0 text-lg font-bold text-gray-800">No products found</h3>
                <p class="mt-1 mb-6 text-sm text-gray-500">Try a different keyword or reset the filters.</p>
                <button @click="search = ''; sortBy = 'default'" class="cursor-pointer rounded-xl bg-indigo-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-600">
                    Reset filters
                </button>
            </div>
        </section>
    </main>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { products } from '../data/Product';
import { useCouter } from '../store/count';
const counter = useCouter()
const search = ref('');
const sortBy = ref('default');

const filtered = computed(() => {
    let list = products.filter((pro) =>
        pro.name.toLowerCase().includes(search.value.trim().toLowerCase())
    );

    switch (sortBy.value) {
        case 'price-asc':
            list = [...list].sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            list = [...list].sort((a, b) => b.price - a.price);
            break;
        case 'name':
            list = [...list].sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    return list;
});

const finalPrice = (id: number) => {
    const pro = products.find((p) => p.id === id)!;
    return Math.round(pro.price * (1 - (5 + (id % 4) * 5) / 100));
};
</script>
