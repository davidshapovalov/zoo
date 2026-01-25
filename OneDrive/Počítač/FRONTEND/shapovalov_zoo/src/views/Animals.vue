<script>
import { defineComponent } from 'vue'
import { useZooStore } from '../store/store'
import AnimalCard from '../components/AnimalCard.vue'

import MonkeyImg from '@/assets/img/monkey.jpg'
import LionImg from '@/assets/img/lion.jpg'
import ElephantImg from '@/assets/img/elephant.jpg'
import SealImg from '@/assets/img/seal.jpg'
import TigerImg from '@/assets/img/tiger.jpg'
import RhinoImg from '@/assets/img/rhino.jpg'
import HippoImg from '@/assets/img/hippo.jpg'
import LeopardImg from '@/assets/img/leopard.jpg'
import FishImg from '@/assets/img/fish.jpg'

export default defineComponent({
  name: "Animals",
  components: { AnimalCard },

  data() {
    return {
      zoo_store: useZooStore(), // наш store с животными
      opened_id: null // id открытки, null = ничего не открыто
    }
  },

  created() {
    // если животных нет — создаём их
    if (this.zoo_store.animals.length === 0) {
      this.zoo_store.animals = [
        { id: 1, name: "Monkey", image: MonkeyImg, description: "Monkeys are smart animals. They like climbing, playing, and eating fruit." },
        { id: 2, name: "Lion", image: LionImg, description: "The lion is called the king of animals. It is strong and lives in groups." },
        { id: 3, name: "Elephant", image: ElephantImg, description: "Elephants are the largest land animals. They are calm and very intelligent." },
        { id: 4, name: "Seal", image: SealImg, description: "Seals are friendly animals. They love water and can swim very well." },
        { id: 5, name: "Tiger", image: TigerImg, description: "Tigers are powerful wild cats. They are fast and live alone." },
        { id: 6, name: "Rhinoceros", image: RhinoImg, description: "Rhinoceroses are large animals with thick skin and one or two horns." },
        { id: 7, name: "Hippopotamus", image: HippoImg, description: "Hippos spend a lot of time in water. They look calm but can be dangerous." },
        { id: 8, name: "Leopard", image: LeopardImg, description: "Leopards are fast and quiet hunters. They have beautiful spotted fur." },
        { id: 9, name: "Fish", image: FishImg, description: "Fish live in water and breathe through gills. They come in many colors." }
      ]
    }
  },

  methods: {
    // переключаем открытую карточку
    check(id) {
      this.opened_id = this.opened_id === id ? null : id
    }
  }
})
</script>

<template>
  <div class="container mt-4">
    <h2 class="mb-4 text-center text-success display-6 fw-bold">Animals</h2>

    <div class="row row-cols-3 g-4">
      <div class="col"
           v-for="animal in zoo_store.animals"
           :key="animal.id"
      >
<!--        ЛОВИМ ТУТ ТУГЛ событие ЭМИТ-->
        <AnimalCard
            :animal="animal"
            :opened="opened_id === animal.id"
            @toggle="check"
        />
      </div>
    </div>
  </div>
</template>
