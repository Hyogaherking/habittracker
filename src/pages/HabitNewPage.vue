<template>
  <div class="habit-new fade-in">
    <div class="header">
      <router-link to="/habits" class="back-btn">← Voltar</router-link>
      <h1>Criar Novo Hábito</h1>
    </div>

    <div class="form-container card">
      <form @submit.prevent="createHabit">
        <div class="form-group">
          <label>Nome do Hábito *</label>
          <input
            v-model="form.name"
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
            <p class="helper-text">Quantas vezes você quer fazer este hábito</p>
          </div>

          <div class="form-group">
            <label>Dificuldade *</label>
            <select v-model="form.difficulty" required>
              <option value="easy">Fácil (10 XP)</option>
              <option value="medium">Médio (25 XP)</option>
              <option value="hard">Difícil (50 XP)</option>
            </select>
            <p class="helper-text">Quanto XP você ganha ao completar</p>
          </div>
        </div>

        <!-- Toggle XP Info -->
        <button
          type="button"
          @click="showXpInfo = !showXpInfo"
          class="toggle-info"
        >
          {{ showXpInfo ? '▼ Ocultar' : '▶ Saiba Mais' }} - Sistema de XP
        </button>

        <!-- Difficulty Explanation (Hidden by default) -->
        <transition name="expand">
          <div v-if="showXpInfo" class="difficulty-info card">
            <h3>Entenda o Sistema de XP</h3>
            <div class="difficulty-cards">
              <div class="diff-card easy">
                <h4>Fácil (10 XP)</h4>
                <p>Hábitos simples e rápidos. Ex: beber água, fazer alongamento</p>
              </div>
              <div class="diff-card medium">
                <h4>Médio (25 XP)</h4>
                <p>Hábitos regulares que exigem dedicação. Ex: exercitar, meditar</p>
              </div>
              <div class="diff-card hard">
                <h4>Difícil (50 XP)</h4>
                <p>Desafios que exigem muito esforço. Ex: aprender novo idioma</p>
              </div>
            </div>
            <p class="info-text">Cada vez que você completa o hábito, ganha XP e sobe de nível!</p>
          </div>
        </transition>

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
          <button type="button" @click="cancelCreate" class="btn btn-outline">Cancelar</button>
          <button type="submit" class="btn btn-success" :disabled="loading">
            {{ loading ? 'Criando...' : 'Criar Hábito' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/authService'
import { habitService } from '../services/habitService'
import { notificationService } from '../services/notificationService'

const router = useRouter()
const loading = ref(false)
const error = ref('')

const form = ref({
  name: '',
  description: '',
  frequency: 'daily',
  difficulty: 'medium',
  category: 'saude'
})

const showXpInfo = ref(false)

const cancelCreate = () => {
  notificationService.info('Criação cancelada')
  router.push('/habits')
}

const createHabit = async () => {
  if (!form.value.name.trim()) {
    error.value = 'Nome do hábito é obrigatório'
    return
  }

  loading.value = true
  error.value = ''

  try {
    const currentUser = authService.getCurrentUser()
    if (!currentUser) {
      error.value = 'Usuário não autenticado'
      return
    }

    // Calcular XP baseado na dificuldade
    const xpMap = { easy: 10, medium: 25, hard: 50 }

    await habitService.createHabit(currentUser.uid, {
      title: form.value.name,
      description: form.value.description,
      frequency: form.value.frequency,
      difficulty: form.value.difficulty,
      xpReward: xpMap[form.value.difficulty] || 10,
      category: form.value.category,
      createdAt: new Date(),
      completed: false,
      streak: 0
    })

    notificationService.success(`Hábito "${form.value.name}" criado com sucesso! 🎉`)
    router.push('/habits')
  } catch (err) {
    error.value = err.message || 'Erro ao criar hábito'
    console.error(err)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.habit-new {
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

.helper-text {
  margin: 8px 0 0 0;
  font-size: 0.85rem;
  color: var(--text-secondary);
  font-weight: normal;
}

.difficulty-info {
  margin: 32px 0;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(168, 85, 247, 0.05));
  border: 1px solid rgba(99, 102, 241, 0.2);
}

.difficulty-info h3 {
  margin-top: 0;
  color: var(--primary);
}

.difficulty-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  margin: 20px 0;
}

.diff-card {
  padding: 16px;
  border-radius: 8px;
  border-left: 4px solid var(--primary);
}

.diff-card.easy {
  background: rgba(16, 185, 129, 0.1);
  border-left-color: #10b981;
}

.diff-card.medium {
  background: rgba(245, 158, 11, 0.1);
  border-left-color: #f59e0b;
}

.diff-card.hard {
  background: rgba(239, 68, 68, 0.1);
  border-left-color: #ef4444;
}

.diff-card h4 {
  margin: 0 0 8px 0;
  font-size: 1rem;
}

.diff-card p {
  margin: 0;
  font-size: 0.9rem;
}

.info-text {
  margin: 16px 0 0 0;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--primary);
}

.toggle-info {
  background: transparent;
  border: 1.5px solid var(--primary);
  color: var(--primary);
  padding: 12px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.95rem;
  margin: 24px 0;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.toggle-info:hover {
  background: rgba(99, 102, 241, 0.1);
  transform: translateX(4px);
}

/* Transition animations */
.expand-enter-active,
.expand-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}

.expand-enter-from {
  opacity: 0;
  max-height: 0;
  margin: 0;
}

.expand-leave-to {
  opacity: 0;
  max-height: 0;
  margin: 0;
}

.expand-enter-to,
.expand-leave-from {
  opacity: 1;
  max-height: 500px;
  margin: 24px 0;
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
