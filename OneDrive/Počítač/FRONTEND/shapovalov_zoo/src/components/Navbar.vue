<script>
export default {
  name: 'Navbar'
}
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light w-100">
    <div class="container">
      <a class="navbar-brand" href="/">Zoo(лого)</a>
      <ul class="navbar-nav">
        <li class="nav-item"><router-link class="nav-link" to="/">Home</router-link></li>
        <li class="nav-item"><router-link class="nav-link" to="/animals">Animals</router-link></li>
        <li class="nav-item"><router-link class="nav-link" to="/activities">Activities</router-link></li>
        <li class="nav-item"><router-link class="nav-link" to="/tickets">Tickets</router-link></li>
        <li class="nav-item"><router-link class="nav-link" to="/information">Information</router-link></li>
      </ul>
    </div>
  </nav>

</template>


