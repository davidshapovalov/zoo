<script>
export default {
  name: "Home"
}
</script>

<template>
  <div class="container mt-4">
    <h1 class="text-center text-success fw-bold mb-4">
      Welcome to the Zoo
    </h1>

    <p class="text-center mb-4">
      This website is a simple zoo web application created using Vue.js.
      Here you can explore animals, learn about zoo activities, and buy tickets.
    </p>

    <div class="row text-center">
      <div class="col">
        <h4>🐒 Animals</h4>
        <p>
          Discover different animals living in our zoo.
          Click on an animal to read a short description.
        </p>
      </div>

      <div class="col">
        <h4>🎟 Tickets</h4>
        <p>
          Buy tickets for adults, children, or families.
          Tickets can be added to the cart and saved locally.
        </p>
      </div>

      <div class="col">
        <h4>🎡 Activities</h4>
        <p>
          Explore zoo activities such as safari tours,
          playgrounds for kids, and the zoo restaurant.
        </p>
      </div>
    </div>

    <p class="text-center mt-4 text-muted">
      This project was created as part of the Frontend Technologies course
      using Vue.js, Vue Router, Pinia, HTML and CSS.
    </p>
  </div>
</template>

<style scoped>
p {
  font-size: 1.05rem;
}
</style>
