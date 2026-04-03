<template>
  <NavBar />
  <div class="page-content">
    <RouterView />
  </div>
  <SiteFooter />
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>
