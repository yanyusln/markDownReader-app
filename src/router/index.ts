import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import type { App } from 'vue';

// Views
const HomeView = () => import('../views/HomeView.vue');
const ReaderView = () => import('../views/reader/ReaderView.vue');
const BlogView = () => import('../views/blog/BlogView.vue');
const SettingsView = () => import('../views/settings/SettingsView.vue');

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/reader/:id',
    name: 'reader',
    component: ReaderView
  },
  {
    path: '/blog',
    name: 'blog',
    component: BlogView
  },
  {
    path: '/settings',
    name: 'settings',
    component: SettingsView
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export function setupRouter(app: App) {
  app.use(router);
}

export default router;