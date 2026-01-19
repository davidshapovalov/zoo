import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Animals from '../views/Animals.vue'
import Activities from '../views/Activities.vue'
import Tickets from '../views/Tickets.vue'
import Information from '../views/Information.vue'

const routes = [
    { path: '/', component: Home },
    { path: '/animals', component: Animals },
    { path: '/activities', component: Activities },
    { path: '/tickets', component: Tickets },
    { path: '/information', component: Information }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
