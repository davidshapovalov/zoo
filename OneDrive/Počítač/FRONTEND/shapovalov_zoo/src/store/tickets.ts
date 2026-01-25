import { defineStore } from 'pinia'

export interface Ticket {
    id: number
    name: string
    price: number
    description: string
}

export const useTicketStore = defineStore('tickets', {
    state: () => ({
        tickets: [] as Ticket[],
        cart: [] as Ticket[]
    }),
    getters: {
        cartCount: (state) => state.cart.length,
        cartTotal: (state) => state.cart.reduce((sum, t) => sum + t.price, 0)
    },
    actions: {
        loadTickets() {
            this.tickets = [
                { id: 1, name: 'Adult Ticket', price: 20, description: 'Standard adult ticket' },
                { id: 2, name: 'Child Ticket', price: 10, description: 'For kids under 12' },
                { id: 3, name: 'Family Ticket', price: 50, description: '2 adults + 2 children' }
            ]
        },
        addToCart(ticket: Ticket) {
            this.cart.push(ticket)
            this.saveCart()
        },
        removeFromCart(ticketId: number) {
            this.cart = this.cart.filter(t => t.id !== ticketId)
            this.saveCart()
        },

        saveCart() {
            localStorage.setItem('ticketCart', JSON.stringify(this.cart))
        },
        loadCart() {
            const saved = localStorage.getItem('ticketCart')
            if (saved) {
                this.cart = JSON.parse(saved)
            }
        }
    }
})
