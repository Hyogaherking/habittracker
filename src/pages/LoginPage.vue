<template>
  <div class="auth-container">
    <div class="auth-card card">
      <h1>HabitTracker</h1>
      <h2>Entrar</h2>
      <div v-if="error" class="alert alert-danger">{{ error }}</div>
      
      <form @submit.prevent="login">
        <label>Email:</label>
        <input v-model="email" type="email" required />
        
        <label>Senha:</label>
        <input v-model="password" type="password" required />
        
        <button type="submit" class="btn btn-primary" :disabled="loading">{{ loading ? 'Entrando...' : 'Entrar' }}</button>
      </form>

      <p>Não tem conta? <router-link to="/signup">Criar conta</router-link></p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/authService'
import { userService } from '../services/userService'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const login = async () => {
  loading.value = true
  error.value = ''
  try {
    const result = await authService.login(email.value, password.value)
    router.push('/dashboard')
  } catch (err) {
    error.value = 'Email ou senha incorretos'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

.auth-card {
  width: 100%;
  max-width: 450px;
  background: white;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
  animation: slideIn 0.5s ease;
}

.auth-card h1 {
  text-align: center;
  background: linear-gradient(135deg, #6366f1, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8px;
  font-size: 2rem;
}

.auth-card h2 {
  text-align: center;
  color: var(--dark);
  margin-bottom: 30px;
  font-size: 1.5rem;
}

.auth-card form {
  margin-bottom: 20px;
}

.auth-card label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: var(--dark);
  font-size: 0.95rem;
}

.alert {
  padding: 14px 16px;
  margin: 16px 0;
  background: rgba(239, 68, 68, 0.1);
  color: #dc2626;
  border-radius: 8px;
  border-left: 4px solid #ef4444;
  font-weight: 500;
}

.auth-card p {
  text-align: center;
  color: var(--text-secondary);
  margin-top: 24px;
  font-size: 0.95rem;
}

a {
  color: var(--primary);
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

a:hover {
  color: var(--secondary);
  text-decoration: underline;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 480px) {
  .auth-card {
    padding: 30px 20px;
  }
  .auth-card h1 {
    font-size: 1.6rem;
  }
}
</style>
