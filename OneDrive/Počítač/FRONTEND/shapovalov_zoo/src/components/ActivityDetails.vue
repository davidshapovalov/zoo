<script>
import RestaurantImg from '@/assets/img/restaurant.jpg'
import PlaygroundImg from '@/assets/img/playground.jpg'
import SafariImg from '@/assets/img/safari.jpg'

export default {
  name: 'ActivityDetails',
  data() {
    return {
      allActivities: [
        { id: 'restaurant', name: 'Zoo Restaurant', image: RestaurantImg, description: 'Enjoy meals surrounded by animals!' },
        { id: 'playground', name: 'Kids Playground', image: PlaygroundImg, description: 'Fun area for children to play safely.' },
        { id: 'safari', name: 'Safari Tour', image: SafariImg, description: 'See animals up close on our safari tour.' }
      ]
    }
  },
  computed: { // само по себе посчитало, ну просто скрипт, не функция
    activity() {
      return this.allActivities.find(a => a.id === this.$route.params.activityId)
      //$route это текущий маршрут
      // params = {activityId: 'restaurant'  типо такого, поэтому он берёт параметры
      // файнд ищёт подходящее первое попавшееся айди
      // возращает или обьект или undefined
    }
  },
  methods: {
    go_back() {
      this.$router.push('/activities')
      //   пуш ничего не возращает. ПЕРЕВОДИТ по роутеру назад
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