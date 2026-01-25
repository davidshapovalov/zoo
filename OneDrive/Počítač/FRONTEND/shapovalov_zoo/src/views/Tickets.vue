<script lang="ts">
import { defineComponent, onMounted } from 'vue'
import Contacts from '../components/Contacts.vue'
import { useTicketStore, Ticket } from '../store/tickets'

export default defineComponent({
  name: "Tickets",
  components: { Contacts },
  setup() {
    const store = useTicketStore()

    onMounted(() => {
      store.loadTickets()
      store.loadCart()
    })

    const addToCart = (ticket: Ticket) => {
      store.addToCart(ticket)
      alert(`${ticket.name} added to cart!`)
    }

    const removeFromCart = (id: number) => {
      store.removeFromCart(id)
    }

    return { store, addToCart, removeFromCart }
  }
})
</script>

<template>
  <div class="container mt-4">
    <h2 class="text-success text-center mb-4">Tickets</h2>

    <div class="row row-cols-3 g-4 mb-4">
      <div class="col" v-for="ticket in store.tickets" :key="ticket.id">
        <div class="card h-100 text-center">
          <div class="card-body">
            <h5 class="card-title">{{ ticket.name }}</h5>
            <p class="card-text">{{ ticket.description }}</p>
            <p><strong>${{ ticket.price }}</strong></p>
            <button class="btn btn-success" @click="addToCart(ticket)">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>

    <div class="mb-4">
      <h4>Cart ({{ store.cartCount }} items): ${{ store.cartTotal }}</h4>
      <ul class="list-group">
        <li class="list-group-item d-flex justify-content-between align-items-center" v-for="item in store.cart" :key="item.id">
          {{ item.name }} - ${{ item.price }}
          <button class="btn btn-sm btn-danger" @click="removeFromCart(item.id)">Remove</button>
        </li>
      </ul>
    </div>

    <Contacts />
  </div>
</template>

<style scoped>
.card { cursor: pointer; transition: transform 0.2s; }
.card:hover { transform: scale(1.03); }
</style>
