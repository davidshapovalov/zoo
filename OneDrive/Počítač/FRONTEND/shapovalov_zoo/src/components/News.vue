<template>
  <div class="news-card">
    <h5 class="news-title">📰 Zoo News</h5>

    <div
        v-for="news in newsList"
        :key="news.id"
        class="news-item"
    >
      <div class="news-header">
        <span class="news-icon">{{ news.icon }}</span>
        <span class="news-text">{{ news.title }}</span>
      </div>

      <p class="news-description">
        {{ news.description }}
      </p>

      <span class="news-date">
        {{ news.date }}
      </span>
    </div>
  </div>
</template>

<script>
export default {
  name: "News",
  data() {
    return {
      newsList: [
        {
          id: 1,
          icon: "🐒",
          title: "New monkey house opened",
          description: "A new area for monkeys is now open. It has ropes and green plants.",
          date: "12 Jan 2026"
        },
        {
          id: 2,
          icon: "🦁",
          title: "Lions have new food",
          description: "Lions now eat food with vitamins and fresh meat.",
          date: "10 Jan 2026"
        },
        {
          id: 3,
          icon: "🐘",
          title: "Baby elephant is born",
          description: "A healthy baby elephant was born today. The mother is fine.",
          date: "8 Jan 2026"
        },
        {
          id: 4,
          icon: "🎟️",
          title: "Family ticket discount",
          description: "There is a 20% discount for family tickets until the end of the month.",
          date: "5 Jan 2026"
        }
      ]
    }
  }
}
</script>


