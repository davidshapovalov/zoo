<script>
export default {
  name: "AnimalCard",
  props: {
    animal: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      showInfo: false
    }
  },
  methods: {
    show() {
      this.showInfo = !this.showInfo
    }
  }
}
</script>

<template>
  <div class="card animal-card" @click="show" style="cursor: pointer;">
    <img :src="animal.image" class="card-img-top" :alt="animal.name" />

    <div class="card-img-overlay d-flex align-items-end p-0 mb-6">
      <div class="bg-dark bg-opacity-50 text-white w-100 text-center py-1 mb-6">
        {{ animal.name }}
      </div>
    </div>

    <div v-if="showInfo" class="card-body border-top">
      <p>{{ animal.description }}</p>
      <p><button class="btn btn-sm btn-secondary mb-6" @click.stop="show">
        Close
      </button></p>
      <br>
    </div>
  </div>
</template>

