<template>
  <div class="app">
    <Navbar v-if="isAuth" />
    <NotificationToast />
    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Navbar from './components/Navbar.vue'
import NotificationToast from './components/NotificationToast.vue'
import { authService } from './services/authService'

const router = useRouter()
const isAuth = ref(false)

onMounted(() => {
  authService.onAuthStateChanged(user => {
    isAuth.value = !!user
    if (!user && router.currentRoute.value.meta.requiresAuth) router.push('/login')
  })
})
</script>

<style scoped>
.app {
  min-height: 100vh;
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%);
  position: relative;
}

:global(body.dark-mode) .app {
  background: linear-gradient(135deg, #0f172a 0%, #1a1f3a 50%, #2d1f3a 100%);
}

.app::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="rgba(255,255,255,0.05)" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,128C1248,117,1344,107,1392,101.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>') no-repeat bottom;
  background-size: cover;
  pointer-events: none;
}

.main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 20px;
  position: relative;
  z-index: 1;
}

@media (max-width: 768px) {
  .main { padding: 20px 16px; }
}
</style>
