import { defineStore } from 'pinia'
// прикол из библиотеки пинья
// чтобы создать само хранилище - стор

export interface Ticket {
    id: number
    name: string
    price: number
    description: string
}

// вот и создаём через ДЕФАЙН СТОР наш пинья с ником тикетс
export const useTicketStore = defineStore('tickets', {
    // наше состояние
    state: () => ({
        // массивы обьектов
        tickets: [] as Ticket[],
        cart: [] as Ticket[]
    }),
    getters: {
        cartCount: (state) => state.cart.length,
        cartTotal: (state) => state.cart.reduce((sum, t) => sum + t.price, 0)
        // посчитать фулл суму всех в корзине
    },
    actions: {
        // наши билеты чтобы загружать
        loadTickets() {
            this.tickets = [
                { id: 1, name: 'Adult Ticket', price: 20, description: 'Standard adult ticket' },
                { id: 2, name: 'Child Ticket', price: 10, description: 'For kids under 12' },
                { id: 3, name: 'Family Ticket', price: 50, description: '2 adults + 2 children' }
            ]
        },
        addToCart(ticket: Ticket) {
            this.cart.push(ticket) // добавляем в корзину
            this.saveCart() //
        },
        removeFromCart(index: number) {
            // берём индекс чтобы удалять без проблем
            this.cart.splice(index, 1)
            // сплайс удаляет ровно 1 элемент с индексом
            // ибо индекс на странице и в массиве совпадает
            // возращает удалённые элементы
            this.saveCart()
        },

        saveCart() {
            localStorage.setItem('ticketCart', JSON.stringify(this.cart))
            // JSON.stringify(this.cart) массив нащ делает в строку СТРИНГ типо
            // '[{"id":1,"name":"Adult Ticket","price":20,"description":"Standard adult ticket"}, ...]'
            // localStorage.setItem('ticketCart', сохраняет в локал хранилище браузера
            // возращает ВОЙД
        },
        loadCart() {
            const saved = localStorage.getItem('ticketCart')
            // пытаеться получить по ключу наш СТРИНГ
            // возращает или СТРИНГ или ВОЙД
            if (saved) { // если хотябы что-то есть
                this.cart = JSON.parse(saved) as Ticket[]
                //  JSON.parse(saved) возращает тип ЭНИ    обратно из СТРИНГА в массив обьектов
                // поэтому уточняем шо ТИКЕТ массив ибо ТайпСкрипт не шарит
            }
        }
    }
})
