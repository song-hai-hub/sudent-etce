<template>
    <main class="about-page">
        <!-- Hero -->
        <section class="about-hero">
            <p class="about-eyebrow">OUR STORY</p>
            <h1 class="about-title">Shopping, <span>Reimagined</span></h1>
            <p class="about-subtitle">
                At ShopHub, we believe great products and honest prices should be available to everyone.
                Since day one, we've made online shopping simple, fast, and delightful.
            </p>
        </section>

        <!-- Stats -->
        <section class="stats">
            <div class="stat" v-for="stat in stats" :key="stat.value">
                <h3 class="stat-value">{{ stat.value }}</h3>
                <p class="stat-label">{{ stat.label }}</p>
            </div>
        </section>

        <!-- Mission -->
        <section class="mission">
            <div class="mission-content">
                <p class="mission-eyebrow">WHY SHOPHUB</p>
                <h2 class="mission-title">Our Promise to You</h2>
                <p class="mission-text">
                    We curate every product with care, partnering with trusted brands and independent
                    makers to bring you the very best. From lightning-fast checkout to easy returns,
                    every detail is designed around you.
                </p>
                <router-link to="/products" class="mission-button">Start Shopping →</router-link>
            </div>
            <div class="mission-visual">🛍️</div>
        </section>

        <!-- Values -->
        <section class="values">
            <div class="value-card" v-for="value in values" :key="value.title">
                <div class="value-icon">{{ value.icon }}</div>
                <h3 class="value-title">{{ value.title }}</h3>
                <p class="value-text">{{ value.text }}</p>
            </div>
        </section>

        <!-- CTA -->
        <section class="cta">
            <h2 class="cta-title">Have questions?</h2>
            <p class="cta-text">We're always happy to hear from our customers.</p>
            <router-link to="/contact" class="cta-button">Contact Us</router-link>
        </section>
    </main>
</template>

<script setup lang="ts">
const stats = [
    { value: "50K+", label: "Happy Customers" },
    { value: "10K+", label: "Products" },
    { value: "4.9★", label: "Average Rating" },
    { value: "30", label: "Countries Served" },
];

const values = [
    { icon: "💎", title: "Quality First", text: "Every product is hand-picked and quality-checked before it reaches your door." },
    { icon: "🚀", title: "Fast Delivery", text: "Blazing-fast shipping with real-time tracking on every single order." },
    { icon: "🤝", title: "30-Day Returns", text: "Changed your mind? Enjoy hassle-free returns within 30 days, no questions asked." },
];
</script>

<style scoped>
.about-page {
    min-height: 100vh;
    background: linear-gradient(180deg, #eef2ff 0%, #ffffff 40%);
}

/* Hero */
.about-hero {
    text-align: center;
    padding: 90px 24px 56px;
}

.about-eyebrow {
    margin: 0 0 16px;
    color: #6366f1;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 3px;
}

.about-title {
    margin: 0 0 18px;
    font-size: 44px;
    font-weight: 800;
    color: #111827;
    line-height: 1.15;
}

.about-title span {
    color: #6366f1;
}

.about-subtitle {
    max-width: 620px;
    margin: 0 auto;
    color: #6b7280;
    font-size: 17px;
    line-height: 1.7;
}

/* Stats */
.stats {
    max-width: 1000px;
    margin: 0 auto;
    padding: 0 24px 64px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}

.stat {
    background: #ffffff;
    border: 1px solid #eef0ff;
    border-radius: 16px;
    padding: 28px 16px;
    text-align: center;
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.08);
}

.stat-value {
    margin: 0 0 6px;
    font-size: 32px;
    font-weight: 800;
    color: #6366f1;
}

.stat-label {
    margin: 0;
    font-size: 14px;
    color: #6b7280;
}

/* Mission */
.mission {
    max-width: 1000px;
    margin: 0 auto;
    padding: 0 24px 72px;
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 48px;
    align-items: center;
}

.mission-eyebrow {
    margin: 0 0 12px;
    color: #6366f1;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 3px;
}

.mission-title {
    margin: 0 0 18px;
    font-size: 32px;
    font-weight: 800;
    color: #111827;
}

.mission-text {
    margin: 0 0 28px;
    font-size: 16px;
    line-height: 1.8;
    color: #6b7280;
}

.mission-button {
    display: inline-block;
    padding: 14px 28px;
    background: #6366f1;
    color: #ffffff;
    border-radius: 10px;
    font-size: 15px;
    font-weight: 700;
    text-decoration: none;
    transition: all 0.25s ease;
}

.mission-button:hover {
    background: #4f46e5;
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(99, 102, 241, 0.3);
}

.mission-visual {
    font-size: 130px;
    text-align: center;
    background: #eef2ff;
    border-radius: 24px;
    padding: 40px;
}

/* Values */
.values {
    max-width: 1000px;
    margin: 0 auto;
    padding: 0 24px 72px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
}

.value-card {
    background: #ffffff;
    border: 1px solid #eef0ff;
    border-radius: 20px;
    padding: 32px 28px;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.value-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 20px 40px rgba(99, 102, 241, 0.15);
}

.value-icon {
    font-size: 40px;
    margin-bottom: 16px;
}

.value-title {
    margin: 0 0 12px;
    font-size: 18px;
    font-weight: 800;
    color: #111827;
}

.value-text {
    margin: 0;
    font-size: 15px;
    line-height: 1.7;
    color: #6b7280;
}

/* CTA */
.cta {
    max-width: 1000px;
    margin: 0 auto 80px;
    padding: 56px 32px;
    text-align: center;
    border-radius: 24px;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: #ffffff;
}

.cta-title {
    margin: 0 0 10px;
    font-size: 30px;
    font-weight: 800;
}

.cta-text {
    margin: 0 0 24px;
    font-size: 16px;
    color: #e0e7ff;
}

.cta-button {
    display: inline-block;
    padding: 14px 32px;
    background: #ffffff;
    color: #6366f1;
    border-radius: 10px;
    font-size: 15px;
    font-weight: 800;
    text-decoration: none;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.cta-button:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
}

/* Responsive */
@media (max-width: 900px) {
    .stats {
        grid-template-columns: repeat(2, 1fr);
    }
    .mission {
        grid-template-columns: 1fr;
    }
    .mission-visual {
        font-size: 90px;
    }
    .values {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 560px) {
    .about-title {
        font-size: 34px;
    }
    .stats {
        grid-template-columns: 1fr 1fr;
    }
}
</style>
