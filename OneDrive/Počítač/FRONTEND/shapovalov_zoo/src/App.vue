<script>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import News from './components/News.vue'

export default {
  components: {
    Navbar,
    Footer,
    News
  }
}
</script>

<template>
  <div id="app">
    <Navbar />

    <main class="main-layout">
      <section class="content">
        <router-view />
      </section>

      <aside class="sidebar">
        <News />
      </aside>
    </main>

    <Footer />
  </div>
</template>


<style scoped>
main {
  min-height: 70vh;
}
</style>
