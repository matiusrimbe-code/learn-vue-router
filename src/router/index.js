import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home.vue'),
  },

  {
    path: '/home',
    redirect: '/',
  },
  {
    path: '/product/:id',
    name: 'product',
    component: () => import('../views/Product.vue'),
    children: [
      {
        path: 'owner',
        name: 'owner',
        component: () => import('../views/Owner.vue'),
      },
    ],
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/About.vue'),
  },

  {
    path: '/us',
    redirect: '/about',
  },

  {
    path: '/:catchall(.*)*',
    name: '404notfound',
    component: () => import('../views/errors/404NotFound.vue'),
  },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})
