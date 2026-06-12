<template>
  <div class="achievements-page fade-in">
    <div class="header">
      <h1>Conquistas</h1>
      <p class="subtitle">Desbloqueie novos badges completando seus hábitos</p>
    </div>

    <div class="achievements-grid">
      <!-- Daily Achievements -->
      <div class="achievement-section">
        <div class="section-header">
          <h2>Diárias</h2>
          <span class="count">{{ dailyAchievements.length }}/5</span>
        </div>
        <div class="achievements-list">
          <div
            v-for="achievement in dailyAchievements"
            :key="achievement.id"
            class="achievement-card"
            :class="{ unlocked: achievement.unlocked }"
          >
            <div class="achievement-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
              </svg>
            </div>
            <div class="achievement-content">
              <h3>{{ achievement.title }}</h3>
              <p>{{ achievement.description }}</p>
              <span v-if="!achievement.unlocked" class="locked">🔒 Bloqueado</span>
              <span v-else class="unlocked-badge">✓ Desbloqueado</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Weekly Achievements -->
      <div class="achievement-section">
        <div class="section-header">
          <h2>Semanais</h2>
          <span class="count">{{ weeklyAchievements.length }}/5</span>
        </div>
        <div class="achievements-list">
          <div
            v-for="achievement in weeklyAchievements"
            :key="achievement.id"
            class="achievement-card"
            :class="{ unlocked: achievement.unlocked }"
          >
            <div class="achievement-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
              </svg>
            </div>
            <div class="achievement-content">
              <h3>{{ achievement.title }}</h3>
              <p>{{ achievement.description }}</p>
              <span v-if="!achievement.unlocked" class="locked">🔒 Bloqueado</span>
              <span v-else class="unlocked-badge">✓ Desbloqueado</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Monthly Achievements -->
      <div class="achievement-section">
        <div class="section-header">
          <h2>Mensais</h2>
          <span class="count">{{ monthlyAchievements.length }}/5</span>
        </div>
        <div class="achievements-list">
          <div
            v-for="achievement in monthlyAchievements"
            :key="achievement.id"
            class="achievement-card"
            :class="{ unlocked: achievement.unlocked }"
          >
            <div class="achievement-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
              </svg>
            </div>
            <div class="achievement-content">
              <h3>{{ achievement.title }}</h3>
              <p>{{ achievement.description }}</p>
              <span v-if="!achievement.unlocked" class="locked">🔒 Bloqueado</span>
              <span v-else class="unlocked-badge">✓ Desbloqueado</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { authService } from '../services/authService'
import { habitService } from '../services/habitService'

const dailyAchievements = ref([])
const weeklyAchievements = ref([])
const monthlyAchievements = ref([])

// Conquistas padrão
const ACHIEVEMENT_TEMPLATES = {
  daily: [
    { id: 'daily_1', title: 'Primeira Vitória', description: 'Complete 1 hábito diário', target: 1 },
    { id: 'daily_3', title: 'Três Vezes', description: 'Complete 3 hábitos diários', target: 3 },
    { id: 'daily_5', title: 'Campeão do Dia', description: 'Complete 5 hábitos diários', target: 5 },
    { id: 'daily_7', title: 'Semana Perfeita', description: 'Complete 7 hábitos diários', target: 7 },
    { id: 'daily_10', title: 'Lenda Diária', description: 'Complete 10 hábitos diários', target: 10 }
  ],
  weekly: [
    { id: 'weekly_1', title: 'Semana Começou', description: 'Complete 1 hábito semanal', target: 1 },
    { id: 'weekly_3', title: 'Três Semanas', description: 'Complete 3 hábitos semanais', target: 3 },
    { id: 'weekly_5', title: 'Campeão Semanal', description: 'Complete 5 hábitos semanais', target: 5 },
    { id: 'weekly_7', title: 'Mês Consistente', description: 'Complete 7 hábitos semanais', target: 7 },
    { id: 'weekly_10', title: 'Lenda Semanal', description: 'Complete 10 hábitos semanais', target: 10 }
  ],
  monthly: [
    { id: 'monthly_1', title: 'Mês Novo', description: 'Complete 1 hábito mensal', target: 1 },
    { id: 'monthly_3', title: 'Três Meses', description: 'Complete 3 hábitos mensais', target: 3 },
    { id: 'monthly_5', title: 'Campeão Mensal', description: 'Complete 5 hábitos mensais', target: 5 },
    { id: 'monthly_7', title: 'Semestre Consistente', description: 'Complete 7 hábitos mensais', target: 7 },
    { id: 'monthly_10', title: 'Lenda Anual', description: 'Complete 10 hábitos mensais', target: 10 }
  ]
}

onMounted(async () => {
  const user = authService.getCurrentUser()
  if (user) {
    const habits = await habitService.getHabits(user.uid)

    // Calcular datas (usar data atual)
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekStart = new Date(today)
    weekStart.setDate(today.getDate() - today.getDay())
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)

    // Contar hábitos completados por período e frequência
    const dailyCount = habits.filter(h => {
      if (h.frequency !== 'daily' || !h.lastCompleted) return false
      const lastDate = getDateFromFirebase(h.lastCompleted)
      lastDate.setHours(0, 0, 0, 0)
      return lastDate.getTime() === today.getTime()
    }).length

    const weeklyCount = habits.filter(h => {
      if (h.frequency !== 'weekly' || !h.lastCompleted) return false
      const lastDate = getDateFromFirebase(h.lastCompleted)
      lastDate.setHours(0, 0, 0, 0)
      return lastDate.getTime() >= weekStart.getTime() && lastDate.getTime() <= today.getTime()
    }).length

    const monthlyCount = habits.filter(h => {
      if (h.frequency !== 'monthly' || !h.lastCompleted) return false
      const lastDate = getDateFromFirebase(h.lastCompleted)
      lastDate.setHours(0, 0, 0, 0)
      return lastDate.getTime() >= monthStart.getTime() && lastDate.getTime() <= today.getTime()
    }).length

    // Gerar conquistas baseadas em dados reais
    dailyAchievements.value = ACHIEVEMENT_TEMPLATES.daily.map(template => ({
      ...template,
      unlocked: dailyCount >= template.target,
      progress: Math.min(dailyCount, template.target)
    }))

    weeklyAchievements.value = ACHIEVEMENT_TEMPLATES.weekly.map(template => ({
      ...template,
      unlocked: weeklyCount >= template.target,
      progress: Math.min(weeklyCount, template.target)
    }))

    monthlyAchievements.value = ACHIEVEMENT_TEMPLATES.monthly.map(template => ({
      ...template,
      unlocked: monthlyCount >= template.target,
      progress: Math.min(monthlyCount, template.target)
    }))
  }
})

// Função auxiliar para extrair data do Firebase
function getDateFromFirebase(dateValue) {
  if (!dateValue) return new Date()

  // Se for Timestamp do Firebase
  if (dateValue instanceof Object && dateValue.toDate) {
    return dateValue.toDate()
  }
  // Se for string
  if (typeof dateValue === 'string') {
    return new Date(dateValue)
  }
  // Se for número (timestamp)
  if (typeof dateValue === 'number') {
    return new Date(dateValue)
  }

  return new Date(dateValue)
}
</script>

<style scoped>
.achievements-page {
  animation: fadeIn 0.4s ease;
}

.header {
  margin-bottom: 50px;
  text-align: center;
  color: white;
}

.header h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
}

.subtitle {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.7);
}

.achievements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 40px;
}

.achievement-section {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 30px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 2px solid rgba(255, 255, 255, 0.2);
}

.section-header h2 {
  color: white;
  font-size: 1.5rem;
  margin: 0;
}

.count {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
}

.achievements-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.achievement-card {
  display: flex;
  gap: 15px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  opacity: 0.6;
}

.achievement-card.unlocked {
  opacity: 1;
  background: rgba(16, 185, 129, 0.1);
  border-color: rgba(16, 185, 129, 0.3);
}

.achievement-card:hover {
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.achievement-icon {
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 12px;
  color: white;
}

.achievement-icon svg {
  width: 36px;
  height: 36px;
}

.achievement-card.unlocked .achievement-icon {
  background: linear-gradient(135deg, #f59e0b, #f97316);
}

.achievement-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.achievement-content h3 {
  margin: 0 0 5px 0;
  color: white;
  font-size: 1.1rem;
}

.achievement-content p {
  margin: 0 0 8px 0;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
}

.locked {
  font-size: 0.85rem;
  color: #ef4444;
  font-weight: 600;
}

.unlocked-badge {
  font-size: 0.85rem;
  color: #10b981;
  font-weight: 600;
}

@media (max-width: 768px) {
  .achievements-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .header h1 {
    font-size: 2rem;
  }

  .achievement-card {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .achievement-icon {
    width: 50px;
    height: 50px;
  }
}
</style>
