import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import SelectionPage from '../views/SelectionPage.vue'
import HistoryPage from '../views/HistoryPage.vue'
import GameHubPage from '../views/GameHubPage.vue'
import LeatherMakingPage from '../views/LeatherMakingPage.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/selection',
    name: 'Selection',
    component: SelectionPage
  },
  {
    path: '/history',
    name: 'History',
    component: HistoryPage
  },
  {
    path: '/game-hub',
    name: 'GameHub',
    component: GameHubPage
  },
  {
    path: '/leather-making',
    name: 'LeatherMaking',
    component: LeatherMakingPage
  },
  {
    path: '/drawing',
    name: 'Drawing',
    component: () => import('../views/DrawingPage.vue')
  },
  {
    path: '/carving',
    name: 'Carving',
    component: () => import('../views/CarvingPage.vue')
  },
  {
    path: '/coloring',
    name: 'Coloring',
    component: () => import('../views/ColoringPage.vue')
  },
  {
    path: '/mounting',
    name: 'Mounting',
    component: () => import('../views/MountingPage.vue')
  },
  {
    path: '/finishing',
    name: 'Finishing',
    component: () => import('../views/FinishingPage.vue')
  },
  {
    path: '/performance',
    name: 'Performance',
    component: () => import('../views/PerformancePage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router