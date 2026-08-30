<template>
  <nav class="navbar">
    <div class="navbar-container">

      <router-link to="/" class="navbar-logo">
        Shop<span>Hub</span>
      </router-link>
      <div class="navbar-links">
        <router-link to="/" class="navbar-link">
          Home
        </router-link>

        <router-link to="/about" class="navbar-link">
          About
        </router-link>
        <router-link to="/contact" class="navbar-link">
          Contact
        </router-link>
        <router-link to="/products" class="navbar-link">
          Products
        </router-link>
        <router-link to="/product-api" class="navbar-link">
          Products API
        </router-link>
        <router-link to="/count" class="navbar-link">
          Count
        </router-link>
      </div>

      <div class="navbar-actions">
        <button class="navbar-icon">
          🛒 {{ counter.count }}
        </button>

        <button class="navbar-menu">
          ☰
        </button>
      </div>

    </div>
  </nav>
</template>

<script setup lang="ts">
import { useCouter } from '../store/count';
const counter = useCouter()
</script>

<style scoped>
.navbar {
  width: 100%;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.navbar-container {
  max-width: 1200px;
  height: 70px;
  margin: 0 auto;
  padding: 0 24px;

  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Logo */
.navbar-logo {
  font-size: 24px;
  font-weight: 800;
  color: #111827;
  text-decoration: none;
}

.navbar-logo span {
  color: #6366f1;
}

/* Navigation */
.navbar-links {
  display: flex;
  align-items: center;
  gap: 36px;
}

.navbar-link {
  position: relative;
  color: #6b7280;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.25s ease;
}

.navbar-link:hover {
  color: #6366f1;
  cursor: pointer;
}

/* Active route */
.navbar-link.router-link-active {
  color: #6366f1;
}

.navbar-link.router-link-active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -25px;
  height: 3px;
  background: #6366f1;
  border-radius: 10px;
}

/* Actions */
.navbar-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.navbar-icon,
.navbar-menu {
  width: 42px;
  height: 42px;
  border: none;
  border-radius: 10px;
  background: #f3f4f6;
  cursor: pointer;
  font-size: 18px;

  transition: all 0.25s ease;
}

.navbar-icon:hover,
.navbar-menu:hover {
  background: #6366f1;
  color: white;
  transform: translateY(-2px);
}

/* Mobile menu */
.navbar-menu {
  display: none;
}

/* Responsive */
@media (max-width: 768px) {
  .navbar-links {
    display: none;
  }

  .navbar-menu {
    display: block;
  }
}
</style>