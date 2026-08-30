<template>
  <main class="home">
    <section class="hero">
      <div class="hero-content">
        <p class="hero-subtitle">WELCOME TO SHOPHUB</p>

        <h1>
          Find Your Perfect
          <span>Laptop</span>
        </h1>

        <p class="hero-description">
          Discover powerful laptops for work, study, gaming,
          and everyday life at the best prices.
        </p>

        <div class="hero-buttons">
          <router-link to="/products" class="btn btn-primary">
            Shop Now
          </router-link>

          <router-link to="/about" class="btn btn-secondary">
            Learn More
          </router-link>
        </div>
      </div>

      <div class="hero-image">
        <div class="image-card">
          💻
        </div>
      </div>
    </section>

    <section class="features">
      <div class="feature">
        <div class="feature-icon">🚚</div>
        <h3>Free Delivery</h3>
        <p>Free shipping on selected orders.</p>
      </div>

      <div class="feature">
        <div class="feature-icon">🔒</div>
        <h3>Secure Payment</h3>
        <p>Your payment information is safe.</p>
      </div>

      <div class="feature">
        <div class="feature-icon">⭐</div>
        <h3>Best Quality</h3>
        <p>Quality products from trusted brands.</p>
      </div>

      <div class="feature">
        <div class="feature-icon">💬</div>
        <h3>24/7 Support</h3>
        <p>We're always here to help you.</p>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
</script>

<style scoped>
.home {
  min-height: calc(100vh - 70px);
  background: #f8fafc;
}

/* Hero */
.hero {
  max-width: 1200px;
  min-height: 600px;
  margin: 0 auto;
  padding: 60px 24px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 60px;
}

.hero-content {
  max-width: 600px;
}

.hero-subtitle {
  margin-bottom: 16px;
  color: #6366f1;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 2px;
}

.hero h1 {
  margin: 0;
  color: #111827;
  font-size: 58px;
  line-height: 1.1;
  font-weight: 800;
}

.hero h1 span {
  color: #6366f1;
}

.hero-description {
  max-width: 520px;
  margin: 24px 0;
  color: #6b7280;
  font-size: 18px;
  line-height: 1.7;
}

/* Buttons */
.hero-buttons {
  display: flex;
  gap: 14px;
  margin-top: 30px;
}

.btn {
  padding: 14px 26px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.25s ease;
}

.btn-primary {
  color: white;
  background: #6366f1;
}

.btn-primary:hover {
  background: #4f46e5;
  transform: translateY(-2px);
}

.btn-secondary {
  color: #374151;
  background: white;
  border: 1px solid #e5e7eb;
}

.btn-secondary:hover {
  border-color: #6366f1;
  color: #6366f1;
}

/* Hero Image */
.hero-image {
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-card {
  width: 380px;
  height: 300px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 30px;
  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );

  box-shadow: 0 25px 60px rgba(99, 102, 241, 0.3);

  font-size: 130px;

  transform: rotate(2deg);
}

/* Features */
.features {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 24px 70px;

  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.feature {
  padding: 28px 20px;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  text-align: center;

  transition: all 0.25s ease;
}

.feature:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
}

.feature-icon {
  margin-bottom: 12px;
  font-size: 32px;
}

.feature h3 {
  margin: 0 0 8px;
  color: #111827;
  font-size: 17px;
}

.feature p {
  margin: 0;
  color: #6b7280;
  font-size: 14px;
  line-height: 1.5;
}

/* Tablet */
@media (max-width: 900px) {
  .hero {
    flex-direction: column;
    text-align: center;
  }

  .hero-description {
    margin-left: auto;
    margin-right: auto;
  }

  .hero-buttons {
    justify-content: center;
  }

  .features {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Mobile */
@media (max-width: 600px) {
  .hero {
    padding: 50px 20px;
  }

  .hero h1 {
    font-size: 40px;
  }

  .hero-description {
    font-size: 16px;
  }

  .hero-buttons {
    flex-direction: column;
  }

  .btn {
    text-align: center;
  }

  .image-card {
    width: 280px;
    height: 220px;
    font-size: 90px;
  }

  .features {
    grid-template-columns: 1fr;
    padding: 20px;
  }
}
</style>