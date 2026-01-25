import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
    { path: '/', component: () => import('../views/Home.vue') },
    { path: '/animals', component: () => import('../views/Animals.vue') },
    { path: '/activities', component: () => import('../views/Activities.vue'),
        children: [ { path: ':activityId', component: () => import('../components/ActivityDetails.vue') } ]
    },
    { path: '/tickets', component: () => import('../views/Tickets.vue') },
    { path: '/information', component: () => import('../views/Information.vue') },
    { path: '/:pathMatch(.*)*', component: () => import('../views/No.vue') }
]

export default createRouter({
    history: createWebHashHistory(),
    routes
})
