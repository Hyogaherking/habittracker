import { createRouter, createWebHistory } from 'vue-router'
import { authService } from '../services/authService'

const LoginPage = () => import('../pages/LoginPage.vue')
const SignupPage = () => import('../pages/SignupPage.vue')
const DashboardPage = () => import('../pages/DashboardPage.vue')
const HabitsPage = () => import('../pages/HabitsPage.vue')
const HabitNewPage = () => import('../pages/HabitNewPage.vue')
const HabitEditPage = () => import('../pages/HabitEditPage.vue')
const ProfilePage = () => import('../pages/ProfilePage.vue')
const AchievementsPage = () => import('../pages/AchievementsPage.vue')

const routes = [
  { path: '/login', component: LoginPage, meta: { requiresAuth: false } },
  { path: '/signup', component: SignupPage, meta: { requiresAuth: false } },
  { path: '/dashboard', component: DashboardPage, meta: { requiresAuth: true } },
  { path: '/habits', component: HabitsPage, meta: { requiresAuth: true } },
  { path: '/habits/new', component: HabitNewPage, meta: { requiresAuth: true } },
  { path: '/habits/:id/edit', component: HabitEditPage, meta: { requiresAuth: true } },
  { path: '/profile', component: ProfilePage, meta: { requiresAuth: true } },
  { path: '/achievements', component: AchievementsPage, meta: { requiresAuth: true } },
  { path: '/', redirect: '/dashboard' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.matched.some(r => r.meta.requiresAuth)
  const user = await new Promise(resolve => {
    const unsubscribe = authService.onAuthStateChanged(user => {
      unsubscribe()
      resolve(user)
    })
  })

  if (requiresAuth && !user) {
    next('/login')
  } else if (!requiresAuth && user && (to.path === '/login' || to.path === '/signup')) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router
