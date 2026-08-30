<template>
    <main class="min-h-[calc(100vh-70px)] bg-slate-50 px-4 py-8 pb-20 sm:px-6">
        <div v-if="product" class="mx-auto max-w-6xl">
            <!-- Breadcrumb -->
            <nav class="mb-7 flex flex-wrap items-center gap-2.5 text-sm font-semibold">
                <router-link to="/" class="text-gray-500 transition-colors hover:text-indigo-500">Home</router-link>
                <span class="text-gray-300">/</span>
                <router-link to="/products" class="text-gray-500 transition-colors hover:text-indigo-500">Products</router-link>
                <span class="text-gray-300">/</span>
                <span class="truncate max-w-[240px] text-gray-900">{{ product.name }}</span>
            </nav>

            <section class="grid grid-cols-1 items-start gap-8 lg:grid-cols-[auto_1fr_400px]">
                <!-- Gallery -->
                <div class="flex w-full min-w-0 flex-col gap-4 lg:w-auto">
                    <div
                        class="relative h-[280px] cursor-zoom-in overflow-hidden rounded-3xl border border-gray-200 bg-white sm:h-[380px] lg:h-[440px] lg:w-[480px]"
                        @mousemove="onZoomMove"
                        @mouseleave="zooming = false"
                    >
                        <span v-if="discount > 0" class="absolute top-4 left-4 z-10 rounded-full bg-red-500 px-3.5 py-1.5 text-xs font-extrabold text-white">-{{ discount }}%</span>

                        <button
                            class="absolute top-1/2 left-3 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white/90 text-sm font-bold text-gray-600 shadow-sm backdrop-blur transition-all hover:bg-white hover:text-indigo-500"
                            aria-label="Previous image"
                            @click="prevImage"
                        >‹</button>
                        <button
                            class="absolute top-1/2 right-3 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white/90 text-sm font-bold text-gray-600 shadow-sm backdrop-blur transition-all hover:bg-white hover:text-indigo-500"
                            aria-label="Next image"
                            @click="nextImage"
                        >›</button>

                        <img
                            :src="selectedImage"
                            :alt="product.name"
                            class="h-full w-full object-cover transition-transform duration-200 ease-out"
                            :style="zooming ? zoomStyle : {}"
                            @mousemove="onZoomMove"
                        />

                        <!-- Mobile dots -->
                        <div class="absolute bottom-3.5 left-1/2 flex -translate-x-1/2 gap-2">
                            <button
                                v-for="(_, i) in images"
                                :key="i"
                                class="h-2.5 rounded-full transition-all duration-200"
                                :class="i === selectedImageIndex ? 'w-6 bg-white' : 'w-2.5 bg-white/60'"
                                @click="selectedImageIndex = i"
                            ></button>
                        </div>
                    </div>

                    <!-- Thumbnails -->
                    <div class="grid grid-cols-5 gap-3 lg:w-[480px]">
                        <button
                            v-for="(img, i) in images"
                            :key="i"
                            class="h-16 overflow-hidden rounded-xl border-2 bg-white transition-all duration-200 hover:-translate-y-0.5 sm:h-[74px]"
                            :class="i === selectedImageIndex ? 'border-indigo-500 shadow-md shadow-indigo-500/25' : 'border-transparent ring-1 ring-gray-200 hover:border-indigo-200'"
                            @click="selectedImageIndex = i"
                        >
                            <img :src="img" :alt="`${product.name} view ${i + 1}`" loading="lazy" class="h-full w-full object-cover" />
                        </button>
                    </div>
                </div>

                <!-- Info -->
                <div class="flex min-w-0 flex-col gap-3.5">
                    <div class="flex flex-wrap items-center gap-2.5">
                        <p class="rounded-full px-3.5 py-1.5 text-xs font-bold" :class="lowStock ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'">
                            {{ lowStock ? `⚠ Low Stock · ${product.qty} units` : `✔ In Stock · ${product.qty} units` }}
                        </p>
                        <p class="rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-bold text-indigo-500">{{ brand }}</p>
                    </div>

                    <h1 class="m-0 text-2xl leading-tight font-extrabold text-gray-900 sm:text-3xl lg:text-4xl">{{ product.name }}</h1>

                    <!-- Rating -->
                    <div class="flex flex-wrap items-center gap-2.5 text-sm font-semibold text-gray-400">
                        <div class="relative inline-block text-base leading-none tracking-widest text-gray-300">
                            ★★★★★
                            <div class="absolute inset-0 overflow-hidden whitespace-nowrap text-amber-500" :style="{ width: `${(rating / 5) * 100}%` }">★★★★★</div>
                        </div>
                        <span class="text-gray-900">{{ rating.toFixed(1) }}</span>
                        <span>({{ reviewCount }} reviews)</span>
                    </div>

                    <p class="m-0 text-base leading-relaxed text-gray-500">{{ product.description }}</p>

                    <!-- Stock bar -->
                    <div class="flex flex-col gap-1.5 pt-1">
                        <div class="h-2 w-full max-w-xs overflow-hidden rounded-full bg-gray-200">
                            <div
                                class="h-full rounded-full transition-all duration-500"
                                :class="lowStock ? 'bg-gradient-to-r from-amber-400 to-orange-500' : 'bg-gradient-to-r from-emerald-400 to-green-500'"
                                :style="{ width: stockPercent + '%' }"
                            ></div>
                        </div>
                        <p class="m-0 text-xs font-medium text-gray-400">{{ product.qty }} units available · sold {{ soldCount }}+</p>
                    </div>

                    <!-- Spec chips -->
                    <div class="flex flex-wrap gap-2.5 pt-1">
                        <span class="rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700">🚚 Free Delivery</span>
                        <span class="rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700">🛡 2-Year Warranty</span>
                        <span class="rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700">↩ 30-Day Returns</span>
                    </div>

                    <!-- Share / wishlist row -->
                    <div class="mt-1 flex items-center gap-3">
                        <button
                            class="inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition-all duration-200"
                            :class="wishlisted ? 'border-rose-200 bg-rose-50 text-rose-500' : 'border-gray-200 bg-white text-gray-600 hover:border-rose-200 hover:text-rose-500'"
                            @click="wishlisted = !wishlisted"
                        >
                            {{ wishlisted ? '♥ Wishlisted' : '♡ Add to Wishlist' }}
                        </button>
                        <button class="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-600 transition-all duration-200 hover:border-indigo-200 hover:text-indigo-500">
                            ↗ Share
                        </button>
                    </div>
                </div>

                <!-- Buy box -->
                <aside class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:sticky lg:top-[86px]">
                    <div class="flex items-baseline gap-3">
                        <span class="text-2xl font-extrabold text-indigo-500 sm:text-3xl">${{ finalPrice }}</span>
                        <span class="text-base text-gray-400 line-through sm:text-lg">${{ product.price }}</span>
                        <span class="ml-auto rounded-lg bg-red-50 px-2.5 py-1 text-xs font-extrabold text-red-500">Save ${{ savings }}</span>
                    </div>
                    <p class="mt-1.5 mb-0 text-xs font-medium text-gray-400">Price includes all taxes · Free shipping</p>

                    <hr class="my-4 border-gray-100" />

                    <div class="flex flex-wrap items-center gap-3.5">
                        <label class="text-sm font-bold text-gray-700">Qty</label>
                        <div class="inline-flex items-center overflow-hidden rounded-lg border border-gray-200">
                            <button
                                class="h-9 w-9 cursor-pointer border-none bg-gray-50 text-lg font-bold text-gray-600 transition-colors hover:bg-indigo-50 hover:text-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
                                :disabled="qty <= 1"
                                @click="decrement"
                            >−</button>
                            <span class="w-11 text-center font-bold text-gray-900">{{ qty }}</span>
                            <button
                                class="h-9 w-9 cursor-pointer border-none bg-gray-50 text-lg font-bold text-gray-600 transition-colors hover:bg-indigo-50 hover:text-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
                                :disabled="qty >= product.qty"
                                @click="increment"
                            >+</button>
                        </div>
                        <span class="font-bold text-gray-900 max-sm:w-full">Total: ${{ total }}</span>
                    </div>

                    <div class="mt-4 grid grid-cols-2 gap-3">
                        <button
                            class="cursor-pointer rounded-xl border-none px-4 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                            :class="added ? 'bg-emerald-500 hover:bg-emerald-500' : 'bg-indigo-500 hover:bg-indigo-600'"
                            @click="addToCart"
                        >
                            {{ added ? '✓ Added!' : '🛒 Add to Cart' }}
                        </button>
                        <button class="cursor-pointer rounded-xl border-none bg-gray-900 px-4 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-gray-700">
                            Buy Now
                        </button>
                    </div>

                    <ul class="mt-4 mb-0 flex list-none flex-col gap-2 p-0 text-xs font-medium text-gray-500">
                        <li>🚚 Free express delivery in 2–4 days</li>
                        <li>🔒 Secure payment & buyer protection</li>
                        <li>↩ Free returns within 30 days</li>
                    </ul>
                </aside>
            </section>

            <!-- Tabs -->
            <section class="mt-12 overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div class="flex overflow-x-auto border-b border-gray-100 bg-gray-50/60">
                    <button
                        v-for="tab in tabs"
                        :key="tab.id"
                        class="-mb-px cursor-pointer border-b-2 px-6 py-4 text-sm font-bold whitespace-nowrap transition-colors"
                        :class="activeTab === tab.id ? 'border-indigo-500 text-indigo-500' : 'border-transparent text-gray-500 hover:text-gray-800'"
                        @click="activeTab = tab.id"
                    >
                        {{ tab.label }}
                    </button>
                </div>

                <div class="p-6 sm:p-8">
                    <!-- Description -->
                    <div v-if="activeTab === 'description'" class="flex flex-col gap-4">
                        <p class="m-0 text-[15px] leading-relaxed text-gray-600">{{ product.description }}</p>
                        <p class="m-0 text-[15px] leading-relaxed text-gray-600">
                            The {{ product.name }} combines everyday reliability with a polished design. Its comfortable keyboard,
                            responsive trackpad, and long battery life make it a great companion for work, study, and entertainment.
                        </p>
                        <ul class="mb-0 mt-1 grid list-none grid-cols-1 gap-2.5 p-0 text-sm text-gray-600 sm:grid-cols-2">
                            <li class="flex items-center gap-2.5"><span class="text-indigo-500">✔</span> Fast SSD storage for quick boot times</li>
                            <li class="flex items-center gap-2.5"><span class="text-indigo-500">✔</span> Slim bezel display with anti-glare coating</li>
                            <li class="flex items-center gap-2.5"><span class="text-indigo-500">✔</span> Backlit keyboard for low-light use</li>
                            <li class="flex items-center gap-2.5"><span class="text-indigo-500">✔</span> All-day battery with fast charging</li>
                        </ul>
                    </div>

                    <!-- Specifications -->
                    <table v-else-if="activeTab === 'specs'" class="w-full border-collapse text-sm">
                        <tbody>
                            <tr v-for="(spec, i) in specs" :key="spec.label" :class="i % 2 === 0 ? 'bg-gray-50/70' : ''">
                                <td class="w-44 px-4 py-3 font-bold text-gray-700">{{ spec.label }}</td>
                                <td class="px-4 py-3 text-gray-600">{{ spec.value }}</td>
                            </tr>
                        </tbody>
                    </table>

                    <!-- Reviews -->
                    <div v-else class="flex flex-col gap-5">
                        <div class="flex flex-wrap items-center gap-6 rounded-2xl bg-gray-50 p-6">
                            <div class="text-center">
                                <p class="m-0 text-4xl font-extrabold text-gray-900">{{ rating.toFixed(1) }}</p>
                                <div class="relative mt-1 inline-block text-sm leading-none tracking-widest text-gray-300">
                                    ★★★★★
                                    <div class="absolute inset-0 overflow-hidden whitespace-nowrap text-amber-500" :style="{ width: `${(rating / 5) * 100}%` }">★★★★★</div>
                                </div>
                                <p class="mt-1 mb-0 text-xs font-semibold text-gray-400">{{ reviewCount }} reviews</p>
                            </div>
                            <div class="flex min-w-[220px] flex-1 flex-col gap-1.5">
                                <div v-for="n in 5" :key="n" class="flex items-center gap-2.5 text-xs font-semibold text-gray-500">
                                    <span class="w-8">{{ n }}★</span>
                                    <div class="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                                        <div class="h-full rounded-full bg-amber-400" :style="{ width: barWidth(n) + '%' }"></div>
                                    </div>
                                    <span class="w-9 text-right">{{ barWidth(n) }}%</span>
                                </div>
                            </div>
                        </div>

                        <article v-for="review in reviews" :key="review.author" class="border-b border-gray-100 pb-5 last:border-none last:pb-0">
                            <div class="flex items-center gap-3">
                                <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-extrabold text-indigo-500">
                                    {{ review.initials }}
                                </div>
                                <div>
                                    <p class="m-0 text-sm font-bold text-gray-900">{{ review.author }}</p>
                                    <p class="m-0 text-xs font-semibold text-amber-500">{{ '★'.repeat(review.stars) }}<span class="text-gray-300">{{ '★'.repeat(5 - review.stars) }}</span></p>
                                </div>
                                <span class="ml-auto text-xs font-medium text-gray-400">{{ review.date }}</span>
                            </div>
                            <p class="mt-3 mb-0 text-sm leading-relaxed text-gray-600">{{ review.text }}</p>
                        </article>
                    </div>
                </div>
            </section>

            <!-- Related products -->
            <section class="mt-12">
                <div class="mb-6 flex items-end justify-between">
                    <h2 class="m-0 text-xl font-extrabold text-gray-900 sm:text-2xl">You may also like</h2>
                    <router-link to="/products" class="text-sm font-bold text-indigo-500 no-underline transition-colors hover:text-indigo-600">View all →</router-link>
                </div>

                <div class="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
                    <router-link
                        v-for="rel in related"
                        :key="rel.id"
                        :to="`/products/${rel.id}`"
                        class="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white no-underline transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/15"
                    >
                        <div class="relative h-36 overflow-hidden bg-gray-100 sm:h-44">
                            <img :src="rel.gallery.img1" :alt="rel.name" loading="lazy" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <span class="absolute top-3 left-3 rounded-full bg-red-500 px-2.5 py-1 text-[11px] font-extrabold text-white">-{{ discountFor(rel.id) }}%</span>
                        </div>
                        <div class="flex flex-1 flex-col gap-1.5 p-4">
                            <h3 class="m-0 truncate text-sm font-bold text-gray-900">{{ rel.name }}</h3>
                            <div class="mt-auto flex items-baseline gap-2">
                                <span class="text-lg font-extrabold text-indigo-500">${{ priceAfterDiscount(rel.id) }}</span>
                                <span class="text-xs font-semibold text-gray-400 line-through">${{ rel.price }}</span>
                            </div>
                        </div>
                    </router-link>
                </div>
            </section>
        </div>

        <!-- Not found -->
        <div v-else class="mx-auto mt-20 max-w-md rounded-2xl border border-gray-200 bg-white px-10 py-12 text-center">
            <h1 class="m-0 text-5xl font-extrabold text-indigo-500">404</h1>
            <p class="my-3 mb-6 text-[15px] text-gray-500">Sorry, we couldn't find that product.</p>
            <router-link to="/products" class="font-bold text-indigo-500 no-underline hover:underline">Browse all products →</router-link>
        </div>
    </main>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { products } from '../data/Product';

const route = useRoute();

const product = computed(() =>
    products.find((pro) => pro.id === parseInt(route.params.id as string))
);

const images = computed(() => {
    if (!product.value) return [];
    const g = product.value.gallery;
    return [g.img1, g.img2, g.img3, g.img4, g.img5];
});

const selectedImageIndex = ref(0);
const selectedImage = computed(() => images.value[selectedImageIndex.value] ?? '');
const qty = ref(1);
const wishlisted = ref(false);
const added = ref(false);

const activeTab = ref<'description' | 'specs' | 'reviews'>('description');
const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'specs', label: 'Specifications' },
    { id: 'reviews', label: 'Reviews' },
] as const;

watch(
    () => route.params.id,
    () => {
        selectedImageIndex.value = 0;
        qty.value = 1;
        wishlisted.value = false;
        activeTab.value = 'description';
    }
);

const prevImage = () => {
    selectedImageIndex.value = (selectedImageIndex.value - 1 + images.value.length) % images.value.length;
};
const nextImage = () => {
    selectedImageIndex.value = (selectedImageIndex.value + 1) % images.value.length;
};

const zooming = ref(false);
const zoomStyle = ref<{ transformOrigin: string; transform: string }>({ transformOrigin: '50% 50%', transform: 'scale(1)' });
const onZoomMove = (e: MouseEvent) => {
    zooming.value = true;
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    zoomStyle.value = { transformOrigin: `${x}% ${y}%`, transform: 'scale(1.7)' };
};

const discountFor = (id: number) => 5 + (id % 4) * 5;
const priceAfterDiscount = (id: number) => {
    const pro = products.find((p) => p.id === id)!;
    return Math.round(pro.price * (1 - discountFor(id) / 100));
};

const discount = computed(() => (product.value ? discountFor(product.value.id) : 0));
const finalPrice = computed(() => (product.value ? priceAfterDiscount(product.value.id) : 0));
const savings = computed(() => (product.value ? product.value.price - finalPrice.value : 0));
const total = computed(() => finalPrice.value * qty.value);

const rating = computed(() => (product.value ? 4 + (product.value.id % 10) / 10 : 0));
const reviewCount = computed(() => (product.value ? product.value.id * 7 + 12 : 0));
const soldCount = computed(() => (product.value ? product.value.qty * 3 + 40 : 0));
const lowStock = computed(() => !!product.value && product.value.qty < 25);
const stockPercent = computed(() => Math.min(100, Math.max(8, (product.value?.qty ?? 0))));

const brand = computed(() => (product.value ? product.value.name.split(' ')[0] : ''));

const related = computed(() => {
    if (!product.value) return [];
    const others = products.filter((p) => p.id !== product.value!.id);
    const start = product.value.id % others.length;
    return [...others.slice(start), ...others.slice(0, start)].slice(0, 4);
});

const specs = computed(() => {
    if (!product.value) return [];
    const id = product.value.id;
    const cpus = ['Intel Core i5-1235U', 'Intel Core i7-1360P', 'AMD Ryzen 5 7530U', 'Intel Core Ultra 7', 'Apple M2'];
    const screens = [
        '15.6" FHD IPS, 60Hz',
        '14" WUXGA, 400 nits',
        '15.6" FHD, 120Hz',
        '13.4" QHD+ touch',
        '14.2" Liquid Retina',
    ];
    return [
        { label: 'Brand', value: brand.value },
        { label: 'Model', value: product.value.name },
        { label: 'Processor', value: cpus[id % cpus.length] },
        { label: 'RAM', value: [8, 16, 16, 32][id % 4] + ' GB DDR4' },
        { label: 'Storage', value: [256, 512, 512, 1024][id % 4] + ' GB SSD' },
        { label: 'Display', value: screens[id % screens.length] },
        { label: 'Graphics', value: id % 2 === 0 ? 'Integrated' : 'Dedicated GPU' },
        { label: 'Battery', value: [42, 50, 56, 60][id % 4] + ' Wh · up to ' + [6, 8, 10, 12][id % 4] + ' hrs' },
        { label: 'Weight', value: (1.2 + (id % 8) * 0.1).toFixed(1) + ' kg' },
        { label: 'OS', value: brand.value === 'Apple' ? 'macOS' : 'Windows 11 Home' },
        { label: 'Warranty', value: '2 years international' },
    ];
});

const barWidth = (stars: number) => {
    const base = [72, 18, 6, 3, 1];
    return base[5 - stars] ?? 0;
};

const reviews = computed(() => {
    if (!product.value) return [];
    const id = product.value.id;
    const authors = ['Sok Dara', 'Chan Vira', 'Lim Sreymom', 'Ngy Rathana', 'Pen Chanda'];
    const texts = [
        'Great value for the price. Delivery was fast and the laptop feels solid and well built.',
        'Battery life easily lasts my whole workday. The keyboard is very comfortable to type on.',
        'Screen quality is impressive and performance handles multitasking without any lag.',
        'Lightweight and stylish. Perfect for students who carry their laptop every day.',
        'Setup was quick and everything runs smoothly. Would definitely recommend it.',
    ];
    const dates = ['2 weeks ago', '1 month ago', '2 months ago'];
    return [0, 1, 2].map((offset) => {
        const idx = (id + offset * 2) % authors.length;
        const author = authors[idx];
        return {
            author,
            initials: author.split(' ').map((w) => w[0]).join(''),
            stars: offset === 0 ? 5 : 4,
            date: dates[offset],
            text: texts[idx],
        };
    });
});

const increment = () => {
    if (product.value && qty.value < product.value.qty) qty.value++;
};
const decrement = () => {
    if (qty.value > 1) qty.value--;
};

const addToCart = () => {
    added.value = true;
    window.setTimeout(() => (added.value = false), 1800);
};
</script>
