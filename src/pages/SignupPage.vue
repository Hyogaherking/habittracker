<template>
  <div class="auth-container">
    <div class="auth-card card">
      <h1>HabitTracker</h1>
      <h2>Criar Conta</h2>
      <div v-if="error" class="alert alert-danger">{{ error }}</div>
      
      <form @submit.prevent="signup">
        <label>Email:</label>
        <input v-model="email" type="email" required />
        
        <label>Senha:</label>
        <input v-model="password" type="password" required />
        
        <label>Confirmar Senha:</label>
        <input v-model="confirmPassword" type="password" required />
        
        <button type="submit" class="btn btn-primary" :disabled="loading">{{ loading ? 'Criando...' : 'Criar Conta' }}</button>
      </form>

      <p>Já tem conta? <router-link to="/login">Fazer login</router-link></p>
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
const confirmPassword = ref('')
const loading = ref(false)
const error = ref('')

const signup = async () => {
  if (password.value !== confirmPassword.value) {
    error.value = 'Senhas não conferem'
    return
  }
  
  loading.value = true
  error.value = ''
  try {
    const result = await authService.signup(email.value, password.value)
    await userService.createUser(result.user.uid, email.value)
    router.push('/dashboard')
  } catch (err) {
    error.value = 'Erro ao criar conta'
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
  max-width: 400px;
}

.auth-card h1 {
  text-align: center;
  color: #667eea;
  margin-bottom: 10px;
}

.auth-card h2 {
  text-align: center;
  margin-bottom: 20px;
}

.alert { padding: 10px; margin: 10px 0; background: #fed7d7; color: #c53030; border-radius: 4px; }

a { color: #667eea; text-decoration: none; }
a:hover { text-decoration: underline; }
</style>
