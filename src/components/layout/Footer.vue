<template>
    <footer class="footer">
        <div class="footer-container">

            <!-- Brand -->
            <div class="footer-brand">
                <router-link to="/" class="footer-logo">
                    Shop<span>Hub</span>
                </router-link>
                <p class="footer-about">
                    Your one-stop online store for quality products at great prices.
                    Shop smarter, live better with ShopHub.
                </p>
                <div class="footer-socials">
                    <a href="#" class="footer-social">f</a>
                    <a href="#" class="footer-social">X</a>
                    <a href="#" class="footer-social">in</a>
                    <a href="#" class="footer-social">ig</a>
                </div>
            </div>

            <!-- Shop -->
            <div class="footer-col">
                <h4 class="footer-title">Shop</h4>
                <ul class="footer-list">
                    <li><router-link to="/products">All Products</router-link></li>
                    <li><router-link to="/product-api">API Products</router-link></li>
                    <li><a href="#">New Arrivals</a></li>
                    <li><a href="#">Best Sellers</a></li>
                    <li><a href="#">Deals & Offers</a></li>
                </ul>
            </div>

            <!-- Company -->
            <div class="footer-col">
                <h4 class="footer-title">Company</h4>
                <ul class="footer-list">
                    <li><router-link to="/about">About Us</router-link></li>
                    <li><router-link to="/contact">Contact</router-link></li>
                    <li><a href="#">Careers</a></li>
                    <li><a href="#">Blog</a></li>
                    <li><a href="#">Press</a></li>
                </ul>
            </div>

            <!-- Newsletter -->
            <div class="footer-newsletter">
                <h4 class="footer-title">Stay Updated</h4>
                <p class="footer-newsletter-text">
                    Subscribe for exclusive deals and new arrivals.
                </p>
                <form class="newsletter-form" @submit.prevent="subscribe">
                    <input v-model="email" type="email" placeholder="Your email" />
                    <button type="submit">→</button>
                </form>
                <p v-if="subscribed" class="newsletter-success">✓ You're subscribed!</p>
            </div>

        </div>

        <div class="footer-bottom">
            <p>© {{ year }} ShopHub. All rights reserved.</p>
            <div class="footer-legal">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Cookies</a>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
import { ref } from "vue";

const email = ref("");
const subscribed = ref(false);

const year = new Date().getFullYear();

function subscribe() {
    if (email.value) {
        subscribed.value = true;
        email.value = "";
        setTimeout(() => (subscribed.value = false), 4000);
    }
}
</script>

<style scoped>
.footer {
    background: #0f172a;
    color: #cbd5e1;
    margin-top: auto;
}

.footer-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 64px 24px 40px;
    display: grid;
    grid-template-columns: 1.4fr 0.8fr 0.8fr 1.2fr;
    gap: 40px;
}

/* Brand */
.footer-logo {
    font-size: 26px;
    font-weight: 800;
    color: #ffffff;
    text-decoration: none;
}

.footer-logo span {
    color: #6366f1;
}

.footer-about {
    margin: 16px 0 24px;
    font-size: 15px;
    line-height: 1.7;
    color: #94a3b8;
    max-width: 300px;
}

.footer-socials {
    display: flex;
    gap: 10px;
}

.footer-social {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    background: #1e293b;
    color: #cbd5e1;
    font-weight: 700;
    text-decoration: none;
    transition: all 0.2s ease;
}

.footer-social:hover {
    background: #6366f1;
    color: #ffffff;
    transform: translateY(-3px);
}

/* Columns */
.footer-title {
    margin: 0 0 20px;
    font-size: 15px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: #ffffff;
}

.footer-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.footer-list a {
    color: #94a3b8;
    font-size: 15px;
    text-decoration: none;
    transition: color 0.2s ease;
}

.footer-list a:hover {
    color: #6366f1;
}

/* Newsletter */
.footer-newsletter-text {
    margin: 0 0 16px;
    font-size: 14px;
    line-height: 1.6;
    color: #94a3b8;
}

.newsletter-form {
    display: flex;
    gap: 8px;
}

.newsletter-form input {
    flex: 1;
    padding: 13px 16px;
    border: 1px solid #334155;
    border-radius: 10px;
    background: #1e293b;
    color: #ffffff;
    font-size: 14px;
    font-family: inherit;
    outline: none;
    transition: border-color 0.2s ease;
}

.newsletter-form input::placeholder {
    color: #64748b;
}

.newsletter-form input:focus {
    border-color: #6366f1;
}

.newsletter-form button {
    width: 48px;
    border: none;
    border-radius: 10px;
    background: #6366f1;
    color: #ffffff;
    font-size: 18px;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.2s ease;
}

.newsletter-form button:hover {
    background: #4f46e5;
    transform: translateX(2px);
}

.newsletter-success {
    margin: 10px 0 0;
    font-size: 13px;
    font-weight: 700;
    color: #34d399;
}

/* Bottom */
.footer-bottom {
    border-top: 1px solid #1e293b;
    padding: 22px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
    max-width: 1200px;
    margin: 0 auto;
}

.footer-bottom p {
    margin: 0;
    font-size: 14px;
    color: #64748b;
}

.footer-legal {
    display: flex;
    gap: 24px;
}

.footer-legal a {
    color: #64748b;
    font-size: 14px;
    text-decoration: none;
    transition: color 0.2s ease;
}

.footer-legal a:hover {
    color: #6366f1;
}

/* Responsive */
@media (max-width: 900px) {
    .footer-container {
        grid-template-columns: 1fr 1fr;
    }
}

@media (max-width: 560px) {
    .footer-container {
        grid-template-columns: 1fr;
        gap: 32px;
    }
    .footer-bottom {
        flex-direction: column;
        text-align: center;
    }
}
</style>
