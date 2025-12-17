import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Destination from '../views/Destination.vue'
import Crew from '../views/Crew.vue'
import Technology from '../views/Technology.vue'

const routes = [
  { path: '/',
    name: 'Home',
    component: Home,
    meta: { bg: 'home' }
  },
  { path: '/destination',
    name: 'Destination',
    component: Destination,
    meta: { bg: 'destination' }
  },
  { path: '/crew',
    name: 'Crew',
    component: Crew,
    meta: { bg: 'crew' } },
  { path: '/technology',
    name: 'Technology',
    component: Technology,
    meta: { bg: 'technology' }
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
