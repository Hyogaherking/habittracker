<template>
  <div class="habit-edit fade-in">
    <div class="header">
      <router-link to="/habits" class="back-btn">← Voltar</router-link>
      <h1>Editar Hábito</h1>
    </div>

    <div class="form-container card">
      <form @submit.prevent="updateHabit">
        <div class="form-group">
          <label>Nome do Hábito *</label>
          <input
            v-model="form.title"
            type="text"
            placeholder="Ex: Exercitar, Meditar, Ler..."
            required
          />
        </div>

        <div class="form-group">
          <label>Descrição</label>
          <textarea
            v-model="form.description"
            placeholder="Descreva seu objetivo com este hábito..."
            rows="4"
          ></textarea>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Frequência *</label>
            <select v-model="form.frequency" required>
              <option value="daily">Diariamente</option>
              <option value="weekly">Semanalmente</option>
              <option value="monthly">Mensalmente</option>
            </select>
          </div>

          <div class="form-group">
            <label>Dificuldade *</label>
            <select v-model="form.difficulty" required>
              <option value="easy">Fácil (10 XP)</option>
              <option value="medium">Médio (25 XP)</option>
              <option value="hard">Difícil (50 XP)</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>Categoria</label>
          <select v-model="form.category">
            <option value="saude">Saúde</option>
            <option value="produtividade">Produtividade</option>
            <option value="aprendizado">Aprendizado</option>
            <option value="lazer">Lazer</option>
            <option value="outro">Outro</option>
          </select>
        </div>

        <div v-if="error" class="alert alert-danger">{{ error }}</div>

        <div class="form-actions">
          <button type="button" @click="cancelEdit" class="btn btn-outline">Cancelar</button>
          <button type="submit" class="btn btn-success" :disabled="loading">
            {{ loading ? 'Salvando...' : 'Salvar Hábito' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { authService } from '../services/authService'
import { habitService } from '../services/habitService'
import { notificationService } from '../services/notificationService'

const router = useRouter()
const route = useRoute()
const loading = ref(false)
const error = ref('')

const form = ref({
  title: '',
  description: '',
  frequency: 'daily',
  difficulty: 'medium',
  category: 'saude'
})

onMounted(async () => {
  const habitId = route.params.id
  if (habitId) {
    try {
      const habit = await habitService.getHabit(habitId)
      if (habit) {
        form.value = {
          title: habit.title || '',
          description: habit.description || '',
          frequency: habit.frequency || 'daily',
          difficulty: habit.difficulty || 'medium',
          category: habit.category || 'saude'
        }
      }
    } catch (err) {
      error.value = 'Erro ao carregar hábito'
      console.error(err)
    }
  }
})

const cancelEdit = () => {
  notificationService.info('Edição cancelada')
  router.push('/habits')
}

const updateHabit = async () => {
  if (!form.value.title.trim()) {
    error.value = 'Nome do hábito é obrigatório'
    return
  }

  loading.value = true
  error.value = ''

  try {
    const habitId = route.params.id
    const xpMap = { easy: 10, medium: 25, hard: 50 }

    await habitService.updateHabit(habitId, {
      title: form.value.title,
      description: form.value.description,
      frequency: form.value.frequency,
      difficulty: form.value.difficulty,
      xpReward: xpMap[form.value.difficulty] || 10,
      category: form.value.category,
      updatedAt: new Date()
    })

    notificationService.success(`Hábito "${form.value.title}" editado com sucesso!`)
    router.push('/habits')
  } catch (err) {
    error.value = err.message || 'Erro ao atualizar hábito'
    console.error(err)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.habit-edit {
  animation: fadeIn 0.4s ease;
}

.header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 40px;
  color: white;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: white;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateX(-4px);
}

.header h1 {
  margin: 0;
  color: white;
  font-size: 2rem;
}

.form-container {
  max-width: 600px;
}

.form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  margin-bottom: 10px;
  font-weight: 600;
  color: var(--dark);
  font-size: 0.95rem;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid var(--border);
  border-radius: 8px;
  font-family: inherit;
  font-size: 1rem;
  background: #fafbfc;
  transition: all 0.3s ease;
  color: var(--dark);
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: var(--text-secondary);
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: var(--primary);
  background: white;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.alert {
  padding: 14px 16px;
  margin: 20px 0;
  background: rgba(239, 68, 68, 0.1);
  color: #dc2626;
  border-radius: 8px;
  border-left: 4px solid #ef4444;
  font-weight: 500;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 32px;
}

.form-actions .btn {
  flex: 1;
}

.btn-outline {
  background: transparent;
  border: 1.5px solid var(--border);
  color: var(--dark);
}

.btn-outline:hover {
  background: var(--light);
  border-color: var(--primary);
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }

  .header {
    flex-direction: column;
    align-items: flex-start;
  }

  .header h1 {
    font-size: 1.6rem;
  }
}
</style>
