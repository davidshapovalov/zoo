<script>
export default {
  name: 'ActivityDetails',
  data() {
    return {
      allActivities: [
        { id: 'restaurant', name: 'Zoo Restaurant', image: '/src/assets/img/restaurant.jpg', description: 'Enjoy meals surrounded by animals!' },
        { id: 'playground', name: 'Kids Playground', image: '/src/assets/img/playground.jpg', description: 'Fun area for children to play safely.' },
        { id: 'safari', name: 'Safari Tour', image: '/src/assets/img/safari.jpg', description: 'See animals up close on our safari tour.' }
      ]
    }
  },
  computed: {
    activity() {
      return this.allActivities.find(a => a.id === this.$route.params.activityId)
    }
  },
  methods: {
    go_back() {
      this.$router.push('/activities')
    }
  }
}
</script>

<template>
  <div class="activity-detail mt-4 p-4 border rounded shadow-sm">
    <button class="btn btn-sm btn-outline-secondary mb-3" @click="go_back">← Back</button>
    <h3>{{ activity.name }}</h3>
    <p>{{ activity.description }}</p>
    <img :src="activity.image" :alt="activity.name" class="img-fluid rounded" />
  </div>
</template>