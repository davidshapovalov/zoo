<script>
import Contacts from '../components/Contacts.vue'

export default {
  name: "Information",
  components: {
    Contacts
  }
}
</script>


<template>
  <div class="container mt-4">
    <h2 class="mb-4 text-center text-success display-6 fw-bold">Information</h2>

    <p>
      Test info.
    </p>

    <Contacts />
  </div>
</template>
