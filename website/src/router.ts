import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomePage from './pages/HomePage.vue'

export const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: HomePage, meta: { title: '' } },
  {
    path: '/download',
    name: 'download',
    component: () => import('./pages/DownloadPage.vue'),
    meta: { title: 'Download' },
  },
  {
    path: '/versions',
    name: 'versions',
    component: () => import('./pages/VersionsPage.vue'),
    meta: { title: 'Versions' },
  },
  {
    path: '/engine',
    name: 'engine',
    component: () => import('./pages/EnginePage.vue'),
    meta: { title: 'How it works' },
  },
  {
    path: '/play',
    name: 'play',
    component: () => import('./pages/PlayPage.vue'),
    meta: { title: 'Play' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('./pages/AboutPage.vue'),
    meta: { title: 'About' },
  },
  {
    path: '/:path(.*)*',
    name: 'not-found',
    component: () => import('./pages/NotFoundPage.vue'),
    meta: { title: 'Page not found' },
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: (to, _from, saved) => saved ?? (to.hash ? { el: to.hash } : { top: 0 }),
})

router.afterEach((to) => {
  const title = to.meta.title as string | undefined
  document.title = title ? `${title} · Argus chess engine` : 'Argus · open source chess engine'
})
