import { defineStore } from 'pinia'

export const useZooStore = defineStore('zoo', {
    state: () => ({
        animals: [],
        tickets: [],
        cart: []
    }),
    getters: {
        cart_count: (state) => state.cart.length
    },
    actions: {
        addAnimal(animal) {
            this.animals.push(animal)
        },
        addTicket(ticket) {
            this.tickets.push(ticket)
        },
        addToCart(item) {
            this.cart.push(item)
        }
    }
})
