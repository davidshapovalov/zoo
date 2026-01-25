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

    <h2 class="mb-4 text-center text-success display-6 fw-bold">
      Information
    </h2>

    <div class="row g-4 mb-5">
      <div class="col-md-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body text-center">
            <h5 class="card-title text-success">🐾 About Zoo</h5>
            <p class="card-text">
              Our zoo is home to animals from all over the world.
              We focus on animal care, education, and conservation.
            </p>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body text-center">
            <h5 class="card-title text-success">⏰ Opening Hours</h5>
            <p class="card-text mb-1">Monday – Friday: 9:00 – 18:00</p>
            <p class="card-text mb-0">Weekend: 9:00 – 20:00</p>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body text-center">
            <h5 class="card-title text-success">🎓 Education</h5>
            <p class="card-text">
              We organize educational programs for schools and families.
              Learn more about animals and nature.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="card shadow-sm mb-5">
      <div class="card-body">
        <h4 class="text-success mb-3 text-center">Zoo Areas</h4>
        <div class="table-responsive">
          <table class="table table-bordered table-hover align-middle text-center">
            <thead class="table-success">
            <tr>
              <th>Area</th>
              <th>Main Animals</th>
              <th>Description</th>
            </tr>
            </thead>
            <tbody>
            <tr>
              <td>Safari Zone</td>
              <td>Lions, Tigers</td>
              <td>Large open area for wild animals</td>
            </tr>
            <tr>
              <td>Jungle World</td>
              <td>Monkeys, Birds</td>
              <td>Tropical environment with trees and ropes</td>
            </tr>
            <tr>
              <td>Aquatic Zone</td>
              <td>Seals, Fish</td>
              <td>Water animals and underwater tunnels</td>
            </tr>
            <tr>
              <td>Kids Farm</td>
              <td>Goats, Ponies</td>
              <td>Interactive area for children</td>
            </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>

    <Contacts />

  </div>
</template>
