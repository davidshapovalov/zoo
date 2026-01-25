<script>
export default {
  name: "AnimalCard",
  props: { // ПРОПС - данные которые передаёт родитель дочерним обьектам
    animal: { type: Object, required: true }, //обьекты с инфой про животных и РЕКВАЙРЕД обязан передать
    opened: { type: Boolean, required: true }
  },
  emits: ['toggle']   // ловим в родительском классе это значение
}
</script>

<template>
  <div class="card animal-card" style="cursor: pointer;"
      @click="$emit('toggle', animal.id)">
    <img :src="animal.image" class="card-img-top" :alt="animal.name"/>

    <div class="card-img-overlay d-flex align-items-end p-0">
      <div class="bg-success bg-opacity-75 text-white w-100 text-center py-1 fw-semibold">
        {{ animal.name }}
      </div>
    </div>

    <div
        v-if="opened"
        class="card-body border-top"
        @click.stop
    >
      <p>{{ animal.description }}</p>

    </div>
  </div>
</template>





















<style scoped>
  .animal-card {
    margin-bottom: 20px;
    border-radius: 0.25rem;
    overflow: hidden;
    transition: transform 0.3s, box-shadow 0.3s;
    cursor: pointer;
  }

  .animal-card:hover {
    transform: scale(1.02);
    box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
  }
</style>