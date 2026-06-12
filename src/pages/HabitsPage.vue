<template>
  <div class="habits-page fade-in">
    <div class="header">
      <h1>Meus Hábitos</h1>
      <router-link to="/habits/new" class="btn btn-success">+ Novo Hábito</router-link>
    </div>

    <div v-if="habits.length > 0" class="grid">
      <HabitCard
        v-for="habit in habits"
        :key="habit.id"
        :habit="habit"
        @complete="completeHabit(habit.id)"
        @edit="editHabit(habit.id)"
        @delete="deleteHabit(habit.id)"
      />
    </div>
    <div v-else class="empty">
      <p>Nenhum hábito criado ainda.</p>
      <router-link to="/habits/new" class="btn btn-primary">Criar Primeiro Hábito</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/authService'
import { habitService } from '../services/habitService'
import { notificationService } from '../services/notificationService'
import HabitCard from '../components/HabitCard.vue'

const router = useRouter()

const habits = ref([])
const loading = ref(true)

const loadHabits = async () => {
  loading.value = true
  try {
    const user = authService.getCurrentUser()
    if (user) {
      const userHabits = await habitService.getHabits(user.uid)
      console.log('Hábitos carregados:', userHabits)

      // Filtrar hábitos completados HOJE (não mostrar)
      const today = new Date()
      today.setHours(0, 0, 0, 0) // Zera as horas para comparar apenas a data

      const filteredHabits = userHabits.filter(habit => {
        if (!habit.lastCompleted) return true

        // Converter lastCompleted para Date e comparar apenas a data
        let lastDate
        if (habit.lastCompleted instanceof Object && habit.lastCompleted.toDate) {
          // Se for Timestamp do Firebase
          lastDate = habit.lastCompleted.toDate()
        } else if (typeof habit.lastCompleted === 'string') {
          lastDate = new Date(habit.lastCompleted)
        } else {
          lastDate = new Date(habit.lastCompleted)
        }

        lastDate.setHours(0, 0, 0, 0) // Zera as horas

        // Mostrar apenas se não foi completado hoje
        return lastDate.getTime() !== today.getTime()
      })

      habits.value = filteredHabits || []
    }
  } catch (error) {
    console.error('Erro ao carregar hábitos:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadHabits()
})

// Recarregar quando voltar para a página
watch(() => router.currentRoute.value.path, (newPath) => {
  if (newPath === '/habits') {
    loadHabits()
  }
})

const completeHabit = async (habitId) => {
  try {
    const user = authService.getCurrentUser()
    if (user) {
      const habit = habits.value.find(h => h.id === habitId)
      const xpGained = habit?.xpReward || 10

      await habitService.completeHabit(habitId, user.uid)
      notificationService.success(`Parabéns! +${xpGained} XP`)
      await loadHabits()
    }
  } catch (error) {
    console.error('Erro ao completar hábito:', error)
    const errorMsg = error.message || 'Erro ao completar hábito'
    notificationService.error(errorMsg)
  }
}

const editHabit = (habitId) => {
  router.push(`/habits/${habitId}/edit`)
}

const deleteHabit = async (habitId) => {
  if (confirm('Deletar hábito?')) {
    try {
      await habitService.deleteHabit(habitId)
      notificationService.success('Hábito deletado com sucesso')
      await loadHabits()
    } catch (error) {
      console.error('Erro ao deletar hábito:', error)
      notificationService.error('Erro ao deletar hábito')
    }
  }
}
</script>

<style scoped>
.habits-page { animation: fadeIn 0.3s ease; }

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.empty {
  text-align: center;
  padding: 60px 20px;
  background: #f7fafc;
  border-radius: 10px;
}
</style>
