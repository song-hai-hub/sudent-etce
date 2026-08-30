import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import About from "../views/About.vue";
import Contact from "../views/Contact.vue";
import ProductList from "../Product/ProductList.vue";
import ProductsDetail from "../Product/ProductsDetail.vue";
import Product from "../FecthFakeStore/Product.vue";
import ProductDetail from "../FecthFakeStore/ProductDetail.vue";
import Count from "../Product/Count.vue";

const routes = [
    {
        path:'/',
        component: Home
    },
    {
        path:'/about',
        component:About,
    },
    {
        path:'/contact',
        component:Contact,
    },

    // product router
    {
        
        path:'/products',
        component:ProductList
    },
    // product detail
    {
        path: '/products/:id',
        component:ProductsDetail
    },
    {
        path: '/product-api',
        component: Product
    },
    {
        path: '/product-api/:id',
        component: ProductDetail
    },
        {
        path: '/count',
        component: Count
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
