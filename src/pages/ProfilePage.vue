<template>
  <div class="profile fade-in">
    <h1>Perfil da Conta</h1>

    <div v-if="user" class="profile-content">
      <!-- Profile Card -->
      <div class="profile-card card">
        <div class="profile-header">
          <div class="avatar">
            {{ user.email?.charAt(0).toUpperCase() }}
          </div>
          <div class="profile-info">
            <h2>{{ user.email }}</h2>
            <p class="member-since">Membro desde {{ formatDate(user.createdAt) }}</p>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat">
            <h3>{{ user.level || 1 }}</h3>
            <p>Nível</p>
          </div>
          <div class="stat">
            <h3>{{ user.xp || 0 }}</h3>
            <p>XP Total</p>
          </div>
          <div class="stat">
            <h3>{{ user.streak || 0 }}</h3>
            <p>Sequência</p>
          </div>
          <div class="stat">
            <h3>{{ user.achievements || 0 }}</h3>
            <p>Conquistas</p>
          </div>
        </div>
      </div>

      <!-- Level Progress -->
      <div class="progress-card card">
        <h3>Progresso do Nível</h3>
        <div class="xp-bar">
          <div class="xp-fill" :style="{ width: (user.xp % 1000) + '%' }"></div>
        </div>
        <p class="progress-text">{{ user.xp % 1000 }} / 1000 XP</p>
      </div>

      <!-- Account Settings -->
      <div class="settings-card card">
        <h3>Configurações da Conta</h3>
        <div class="settings-item">
          <label>Email</label>
          <p>{{ user.email }}</p>
        </div>
        <div class="settings-item">
          <label>Membro desde</label>
          <p>{{ formatDate(user.createdAt) }}</p>
        </div>
      </div>

      <!-- Actions -->
      <div class="actions">
        <button @click="logout" class="btn btn-danger">Sair da Conta</button>
      </div>
    </div>

    <div v-if="loading" class="loading">
      <p>Carregando perfil...</p>
    </div>

    <div v-else-if="!user" class="error">
      <p>Erro ao carregar perfil. Faça logout e login novamente.</p>
      <button @click="logout" class="btn btn-danger">Fazer Logout</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/authService'
import { userService } from '../services/userService'

const router = useRouter()
const user = ref(null)
const loading = ref(true)

const formatDate = (date) => {
  if (!date) return 'Hoje'
  if (typeof date === 'string') {
    return new Date(date).toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }
  if (date.toDate) {
    return date.toDate().toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }
  return date.toLocaleDateString?.('pt-BR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }) || '-'
}

onMounted(async () => {
  try {
    const currentUser = authService.getCurrentUser()
    console.log('Usuário autenticado:', currentUser?.uid)

    if (currentUser) {
      const userData = await userService.getUser(currentUser.uid)
      console.log('Dados do usuário:', userData)

      if (userData) {
        user.value = userData
      } else {
        // Se o usuário não existe, criar um novo perfil
        console.log('Criando novo perfil...')
        await userService.createUser(currentUser.uid, currentUser.email)
        user.value = await userService.getUser(currentUser.uid)
      }
    }
  } catch (error) {
    console.error('Erro ao carregar perfil:', error)
  } finally {
    loading.value = false
  }
})

const logout = async () => {
  try {
    await authService.logout()
    router.push('/login')
  } catch (error) {
    console.error('Erro ao fazer logout:', error)
  }
}
</script>

<style scoped>
.profile {
  animation: fadeIn 0.4s ease;
}

.profile h1 {
  color: white;
  margin-bottom: 40px;
  font-size: 2rem;
}

.profile-content {
  display: grid;
  gap: 24px;
}

.card {
  background: white;
  border-radius: 12px;
  padding: 28px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.card h3 {
  margin-top: 0;
  color: var(--dark);
  font-size: 1.2rem;
}

/* Profile Card */
.profile-card {
  display: grid;
  gap: 24px;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--border);
}

.avatar {
  width: 100px;
  height: 100px;
  border-radius: 12px;
  background: linear-gradient(135deg, #6366f1, #a855f7);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  font-weight: 700;
}

.profile-info h2 {
  margin: 0 0 8px 0;
  color: var(--dark);
  font-size: 1.5rem;
}

.member-since {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 16px;
}

.stat {
  text-align: center;
  padding: 16px;
  background: var(--light);
  border-radius: 8px;
}

.stat h3 {
  margin: 0 0 8px 0;
  color: var(--primary);
  font-size: 1.8rem;
}

.stat p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

/* Progress Card */
.progress-card {
  padding: 24px;
}

.progress-text {
  margin-top: 12px;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

/* Settings Card */
.settings-card {
  padding: 24px;
}

.settings-item {
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
}

.settings-item:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.settings-item label {
  display: block;
  font-weight: 600;
  color: var(--dark);
  margin-bottom: 8px;
  font-size: 0.9rem;
}

.settings-item p {
  margin: 0;
  color: var(--text-secondary);
}

/* Actions */
.actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

.btn {
  min-width: 150px;
}

.loading {
  text-align: center;
  color: white;
  padding: 60px 40px;
  font-size: 1.1rem;
}

.error {
  background: white;
  border-radius: 12px;
  padding: 40px;
  text-align: center;
  color: var(--dark);
}

.error p {
  margin-bottom: 24px;
  font-size: 1.1rem;
  color: #dc2626;
}

@media (max-width: 768px) {
  .profile h1 {
    font-size: 1.6rem;
  }

  .profile-header {
    flex-direction: column;
    text-align: center;
    padding-bottom: 16px;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .actions {
    justify-content: stretch;
  }

  .btn {
    width: 100%;
  }
}
</style>
