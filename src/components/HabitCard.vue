<template>
  <div class="habit-card card">
    <h3>{{ habit.title }}</h3>
    <p class="description">{{ habit.description }}</p>
    <div class="meta">
      <span class="badge" :class="`badge-${habit.category}`">{{ habit.category }}</span>
      <span class="xp">{{ habit.xpReward }} XP</span>
    </div>
    <div class="progress">
      <div class="xp-bar">
        <div class="xp-fill" :style="{ width: (habit.completedDays / habit.targetDays) * 100 + '%' }"></div>
      </div>
      <small>{{ habit.completedDays }}/{{ habit.targetDays }} dias</small>
    </div>
    <div class="actions">
      <button v-if="!completedToday" @click="complete" class="btn btn-success btn-sm">✓ Concluir Hoje</button>
      <button v-else class="btn btn-primary btn-sm" disabled>✓ Feito Hoje</button>
      <button @click="edit" class="btn btn-primary btn-sm">Editar</button>
      <button @click="remove" class="btn btn-danger btn-sm">Deletar</button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, ref } from 'vue'

defineProps({
  habit: Object
})

const emit = defineEmits(['complete', 'edit', 'delete'])
const completedToday = ref(false)

const complete = () => emit('complete')
const edit = () => emit('edit')
const remove = () => emit('delete')
</script>

<style scoped>
.habit-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.habit-card h3 {
  margin: 0;
  color: #667eea;
}

.description {
  color: #718096;
  margin: 5px 0;
}

.meta {
  display: flex;
  gap: 10px;
  align-items: center;
}

.xp {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  padding: 4px 10px;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.85rem;
}

.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-sm { flex: 1; min-width: 100px; }

.progress small { color: #a0aec0; }
</style>
