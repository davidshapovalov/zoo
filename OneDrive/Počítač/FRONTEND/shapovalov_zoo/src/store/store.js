import { defineStore } from 'pinia'

export const useZooStore = defineStore('zoo', {
    state: () => ({
        animals: [],
        tickets: [],
        cart: []
    }),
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
