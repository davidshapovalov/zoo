<script>
import RestaurantImg from '@/assets/img/restaurant.jpg'
import PlaygroundImg from '@/assets/img/playground.jpg'
import SafariImg from '@/assets/img/safari.jpg'

export default {
  name: "Activities",
  data() {
    return {
      activities: [
        { id: 'restaurant', name: 'Zoo Restaurant', image: RestaurantImg },
        { id: 'playground', name: 'Kids Playground', image: PlaygroundImg },
        { id: 'safari', name: 'Safari Tour', image: SafariImg }
      ]
    }
  },
  methods: {
    go_podstranka(id) {
      this.$router.push(`/activities/${id}`)
    //   пуш ничего не возращает. ПЕРЕВОДИТ по роутеру на ЧИЛДРЕНА по айди
    }
  }
}
</script>

<template>
  <div class="container mt-4">
    <h2 class="mb-4 text-center text-success display-6 fw-bold">Activities</h2>
    <div class="row row-cols-3 g-4">
      <div
          class="col"
          v-for="activity in activities"
          :key="activity.id"
      >
        <div class="card activity-card" @click="go_podstranka(activity.id)">
          <img :src="activity.image" class="card-img-top" :alt="activity.name" />
          <div class="card-body text-center">
            <h5 class="card-title">{{ activity.name }}</h5>
          </div>
        </div>
      </div>
    </div>

    <router-view />
  </div>
</template>
