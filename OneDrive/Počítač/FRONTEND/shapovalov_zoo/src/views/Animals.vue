<script>
import { ref } from 'vue'
import { useZooStore } from '../store/store'
import AnimalCard from '../components/AnimalCard.vue'

export default {
  name: "Animals",
  components: { AnimalCard },
  setup() {
    const zoo_store = useZooStore()
    const opened_id = ref(null)

    if (zoo_store.animals.length === 0) {
      zoo_store.animals = [
        {
          id: 1,
          name: "Monkey",
          image: "/src/assets/img/monkey.jpg",
          description: "Monkeys are smart animals. They like climbing, playing, and eating fruit."
        },
        {
          id: 2,
          name: "Lion",
          image: "/src/assets/img/lion.jpg",
          description: "The lion is called the king of animals. It is strong and lives in groups."
        },
        {
          id: 3,
          name: "Elephant",
          image: "/src/assets/img/elephant.jpg",
          description: "Elephants are the largest land animals. They are calm and very intelligent."
        },
        {
          id: 4,
          name: "Seal",
          image: "/src/assets/img/seal.jpg",
          description: "Seals are friendly animals. They love water and can swim very well."
        },
        {
          id: 5,
          name: "Tiger",
          image: "/src/assets/img/tiger.jpg",
          description: "Tigers are powerful wild cats. They are fast and live alone."
        },
        {
          id: 6,
          name: "Rhinoceros",
          image: "/src/assets/img/rhino.jpg",
          description: "Rhinoceroses are large animals with thick skin and one or two horns."
        },
        {
          id: 7,
          name: "Hippopotamus",
          image: "/src/assets/img/hippo.jpg",
          description: "Hippos spend a lot of time in water. They look calm but can be dangerous."
        },
        {
          id: 8,
          name: "Leopard",
          image: "/src/assets/img/leopard.jpg",
          description: "Leopards are fast and quiet hunters. They have beautiful spotted fur."
        },
        {
          id: 9,
          name: "Fish",
          image: "/src/assets/img/fish.jpg",
          description: "Fish live in water and breathe through gills. They come in many colors."
        }
      ]
    }

    const check = (id) => {
      opened_id.value = opened_id.value === id ? null : id
    }

    return {
      zoo_store,
      opened_id,
      check
    }
  }
}
</script>

<template>
  <div class="container mt-4">
    <h2 class="mb-4 text-center text-success display-6 fw-bold">Animals</h2>

    <div class="row row-cols-3 g-4">
      <div class="col"
          v-for="animal in zoo_store.animals"
          :key="animal.id"
      >
        <AnimalCard
            :animal="animal"
            :opened="opened_id === animal.id"
            @toggle="check"
        />
      </div>
    </div>
  </div>
</template>
