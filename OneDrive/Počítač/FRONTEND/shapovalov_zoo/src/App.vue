<script>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'

export default {
  components: {
    Navbar,
    Footer
  }
}
</script>

<template>
  <div id="app">
    <Navbar />

    <main class="container my-4">
      <router-view />
    </main>

    <Footer />
  </div>
</template>

<style scoped>
main {
  min-height: 70vh;
}
</style>
