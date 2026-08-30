<script setup lang="ts">
import Navbar from './components/layout/Navbar.vue';
import Footer from './components/layout/Footer.vue';

</script>

<style scoped>
.app-nav {
  position: sticky;
  top: 0;
  z-index: 1000;
}
</style>

<template>
  <nav class="app-nav">
    <Navbar />
  </nav>

  <main>
    <router-view></router-view>
  </main>
  <footer>
    <Footer />
  </footer>


  
</template>