import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/account',
      redirect: '/account/login',
      component: () => import('@/views/AccountView.vue'),
      children: [
        {
          path: 'login',
          name: 'account-login',
          component: () => import('@/views/LoginView.vue'),
        },
      ],
    },
  ],
})

export default router
