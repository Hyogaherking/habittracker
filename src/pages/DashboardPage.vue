<template>
  <div class="dashboard fade-in">
    <div class="header">
      <div>
        <h1>Dashboard</h1>
        <p class="subtitle">Bem-vindo de volta! Continue sua jornada de desenvolvimento.</p>
      </div>
      <div v-if="user" class="profile-mini">
        <div class="level-badge">
          <span class="level-number">{{ user?.level || 1 }}</span>
          <span class="level-label">Nível</span>
        </div>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon xp">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M13 10V3L4 14h7v7l9-11h-7z"></path>
          </svg>
        </div>
        <div class="stat-content">
          <h3>{{ user?.xp || 0 }}</h3>
          <p>XP Total</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon habits">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 11l3 3L22 4"></path>
            <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
        <div class="stat-content">
          <h3>{{ habits.length }}</h3>
          <p>Hábitos Ativos</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon completed">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <div class="stat-content">
          <h3>{{ completedToday }}</h3>
          <p>Completados Hoje</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon streak">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M13 10V3L4 14h7v7l9-11h-7z"></path>
          </svg>
        </div>
        <div class="stat-content">
          <h3>{{ user?.streak || 0 }}</h3>
          <p>Dias em Sequência</p>
        </div>
      </div>
    </div>

    <!-- Progress Section -->
    <div v-if="user" class="progress-section card">
      <div class="progress-header">
        <h3>Progresso do Nível {{ user.level || 1 }}</h3>
        <span class="xp-info">{{ user.xp % 1000 }} / 1000 XP</span>
      </div>
      <div class="xp-bar">
        <div class="xp-fill" :style="{ width: ((user.xp % 1000) / 1000 * 100) + '%' }"></div>
      </div>
      <p class="progress-text">{{ 1000 - (user.xp % 1000) }} XP para o próximo nível</p>
    </div>

    <!-- Action Cards -->
    <div class="actions-section">
      <div class="action-card primary">
        <div class="action-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
          </svg>
        </div>
        <h3>Ver Hábitos</h3>
        <p>Acompanhe e complete seus hábitos diários</p>
        <router-link to="/habits" class="btn btn-primary">Ir para Hábitos</router-link>
      </div>

      <div class="action-card success">
        <div class="action-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </div>
        <h3>Novo Hábito</h3>
        <p>Crie um novo hábito para sua rotina</p>
        <router-link to="/habits/new" class="btn btn-success">Criar Hábito</router-link>
      </div>

      <div class="action-card accent">
        <div class="action-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 9c0-1 1-2 2-2s2 1 2 2"></path>
            <path d="M14 9c0-1 1-2 2-2s2 1 2 2"></path>
            <path d="M9 17c.667.667 1.5 1 2.5 1s1.833-.333 2.5-1"></path>
            <path d="M3 21h18"></path>
            <path d="M12 2l1.5 4h4.5l-3.5 2.5 1.5 4-4-2.5-4 2.5 1.5-4-3.5-2.5h4.5z"></path>
          </svg>
        </div>
        <h3>Conquistas</h3>
        <p>Desbloqueie novos badges e prêmios</p>
        <router-link to="/achievements" class="btn btn-primary">Ver Conquistas</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/authService'
import { userService } from '../services/userService'
import { habitService } from '../services/habitService'

const router = useRouter()
const user = ref(null)
const habits = ref([])
const completedToday = ref(0)
let refreshInterval = null

const loadDashboard = async () => {
  const currentUser = authService.getCurrentUser()
  if (currentUser) {
    user.value = await userService.getUser(currentUser.uid)
    const allHabits = await habitService.getHabits(currentUser.uid)
    habits.value = allHabits

    // Contar completados hoje
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    completedToday.value = allHabits.filter(h => {
      if (!h.lastCompleted) return false

      let lastDate
      if (h.lastCompleted instanceof Object && h.lastCompleted.toDate) {
        lastDate = h.lastCompleted.toDate()
      } else if (typeof h.lastCompleted === 'string') {
        lastDate = new Date(h.lastCompleted)
      } else {
        lastDate = new Date(h.lastCompleted)
      }
      lastDate.setHours(0, 0, 0, 0)

      return lastDate.getTime() === today.getTime()
    }).length
  }
}

onMounted(() => {
  loadDashboard()

  // Recarregar a cada 3 segundos enquanto está no dashboard
  refreshInterval = setInterval(() => {
    loadDashboard()
  }, 3000)
})

// Limpar intervalo quando sair do dashboard
onUnmounted(() => {
  if (refreshInterval) {
    clearInterval(refreshInterval)
  }
})

// Recarregar quando voltar para o dashboard
watch(() => router.currentRoute.value.path, (newPath) => {
  if (newPath === '/dashboard') {
    loadDashboard()
    // Reiniciar intervalo
    if (refreshInterval) clearInterval(refreshInterval)
    refreshInterval = setInterval(() => {
      loadDashboard()
    }, 3000)
  } else {
    // Parar intervalo se sair
    if (refreshInterval) {
      clearInterval(refreshInterval)
    }
  }
})
</script>

<style scoped>
.dashboard {
  animation: fadeIn 0.4s ease;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 40px;
  gap: 20px;
}

.header h1 {
  font-size: 2.2rem;
  color: white;
  margin-bottom: 8px;
  font-weight: 700;
}

.subtitle {
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  margin: 0;
}

.profile-mini {
  display: flex;
  gap: 16px;
}

.level-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  gap: 4px;
}

.level-number {
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(135deg, #6366f1, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.level-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  margin-bottom: 40px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.stat-card:hover {
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.stat-icon {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  flex-shrink: 0;
  flex-shrink: 0;
}

.stat-icon svg {
  width: 28px;
  height: 28px;
}

.stat-icon.xp {
  background: rgba(99, 102, 241, 0.15);
  color: #6366f1;
}

.stat-icon.habits {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.stat-icon.completed {
  background: rgba(59, 130, 246, 0.15);
  color: #3b82f6;
}

.stat-icon.streak {
  background: rgba(245, 158, 11, 0.15);
  color: #f59e0b;
}

.stat-content h3 {
  font-size: 1.8rem;
  margin: 0 0 4px 0;
  color: var(--dark);
  font-weight: 700;
}

.stat-content p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

/* Progress Section */
.progress-section {
  margin-bottom: 40px;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.progress-header h3 {
  margin: 0;
  color: var(--dark);
  font-size: 1.2rem;
}

.xp-info {
  font-weight: 600;
  color: var(--primary);
  font-size: 0.95rem;
}

.progress-text {
  margin-top: 12px;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

/* Actions Section */
.actions-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.action-card {
  background: white;
  border-radius: 12px;
  padding: 28px 24px;
  text-align: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border-top: 3px solid var(--primary);
}

.action-card.success {
  border-top-color: var(--success);
}

.action-card.accent {
  border-top-color: var(--warning);
}

.action-card:hover {
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  transform: translateY(-4px);
}

.action-icon {
  width: 70px;
  height: 70px;
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: linear-gradient(135deg, #6366f1, #a855f7);
  color: white;
}

.action-card.success .action-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.action-card.accent .action-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.action-icon svg {
  width: 36px;
  height: 36px;
  stroke: currentColor;
}

.action-card h3 {
  margin: 0 0 8px 0;
  color: var(--dark);
  font-size: 1.2rem;
}

.action-card p {
  margin: 0 0 20px 0;
  color: var(--text-secondary);
  font-size: 0.95rem;
}

.action-card .btn {
  width: 100%;
}

@media (max-width: 768px) {
  .header {
    flex-direction: column;
    align-items: flex-start;
  }

  .header h1 {
    font-size: 1.8rem;
  }

  .profile-mini {
    width: 100%;
  }

  .level-badge {
    width: 100%;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .actions-section {
    grid-template-columns: 1fr;
  }
}
</style>
