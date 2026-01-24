<script>
export default {
  name: 'Navbar'
}
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark zoo-navbar fixed-top">
    <div class="container">
      <router-link class="navbar-brand fw-bold" to="/">
        🦁 ZooApp
      </router-link>

      <ul class="navbar-nav ms-auto">
        <li class="nav-item">
          <router-link class="nav-link" to="/">Home</router-link>
        </li>
        <li class="nav-item">
          <router-link class="nav-link" to="/animals">Animals</router-link>
        </li>
        <li class="nav-item">
          <router-link class="nav-link" to="/activities">Activities</router-link>
        </li>
        <li class="nav-item">
          <router-link class="nav-link" to="/tickets">Tickets</router-link>
        </li>
        <li class="nav-item">
          <router-link class="nav-link" to="/information">Information</router-link>
        </li>
      </ul>
    </div>
  </nav>
</template>


