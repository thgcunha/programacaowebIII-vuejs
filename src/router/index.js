import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import CatalogoView from '../views/CatalogoView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/catalogo' },
    { path: '/login', component: LoginView },
    { path: '/catalogo', component: CatalogoView, meta: { requerLogin: true } }
  ]
})

router.beforeEach(to => {
  if (to.meta.requerLogin && !localStorage.getItem('usuarioLogado')) {
    return '/login'
  }
})

export default router
