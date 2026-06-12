import { collection, addDoc, query, where, getDocs, updateDoc, deleteDoc, doc, orderBy, getDoc } from 'firebase/firestore'
import { db } from '../firebase.config.js'

class HabitService {
  async createHabit(userId, habit) {
    return addDoc(collection(db, 'habits'), {
      userId,
      title: habit.title,
      description: habit.description,
      category: habit.category,
      frequency: habit.frequency,
      targetDays: habit.targetDays || 30,
      xpReward: habit.xpReward || 10,
      completedDays: 0,
      streak: 0,
      createdAt: new Date(),
      active: true
    })
  }

  async getHabits(userId) {
    try {
      const q = query(collection(db, 'habits'), where('userId', '==', userId), orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    } catch (error) {
      console.log('Erro com orderBy, tentando sem ordenação:', error.message)
      // Fallback: sem ordenação se houver erro de índice
      const q = query(collection(db, 'habits'), where('userId', '==', userId))
      const snapshot = await getDocs(q)
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a, b) => b.createdAt - a.createdAt)
    }
  }

  async updateHabit(habitId, data) {
    return updateDoc(doc(db, 'habits', habitId), data)
  }

  async deleteHabit(habitId) {
    return deleteDoc(doc(db, 'habits', habitId))
  }

  async completeHabit(habitId, userId) {
    try {
      const habit = await this.getHabit(habitId)
      if (!habit) throw new Error('Hábito não encontrado')

      // Verificar se já foi completado hoje
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      let lastDate = null
      if (habit.lastCompleted) {
        if (habit.lastCompleted instanceof Object && habit.lastCompleted.toDate) {
          // Se for Timestamp do Firebase
          lastDate = habit.lastCompleted.toDate()
        } else if (typeof habit.lastCompleted === 'string') {
          lastDate = new Date(habit.lastCompleted)
        } else {
          lastDate = new Date(habit.lastCompleted)
        }
        lastDate.setHours(0, 0, 0, 0)
      }

      // Se já foi completado hoje, não permitir novamente
      if (lastDate && lastDate.getTime() === today.getTime()) {
        throw new Error(`Você já completou este hábito hoje. Volte amanhã!`)
      }

      await updateDoc(doc(db, 'habits', habitId), {
        completedDays: (habit.completedDays || 0) + 1,
        streak: (habit.streak || 0) + 1,
        lastCompleted: new Date()
      })

      // Ganhar XP
      await this.addXP(userId, habit.xpReward || 10)
    } catch (error) {
      console.error('Erro em completeHabit:', error)
      throw error
    }
  }

  async getHabit(habitId) {
    try {
      const snap = await getDoc(doc(db, 'habits', habitId))
      if (!snap.exists()) {
        console.error('Hábito não existe:', habitId)
        return null
      }
      return snap.data()
    } catch (error) {
      console.error('Erro ao buscar hábito:', error)
      return null
    }
  }

  async addXP(userId, xp) {
    try {
      const userRef = doc(db, 'users', userId)
      const userSnap = await getDoc(userRef)

      if (userSnap.exists()) {
        const user = userSnap.data()
        const newXP = (user.xp || 0) + xp
        const newLevel = Math.floor(newXP / 1000) + 1

        console.log(`Atualizando XP: ${user.xp} + ${xp} = ${newXP}, Nível: ${newLevel}`)

        await updateDoc(userRef, {
          xp: newXP,
          level: newLevel
        })
        return { xp: newXP, level: newLevel }
      } else {
        console.warn('Usuário não encontrado:', userId)
      }
    } catch (error) {
      console.error('Erro ao adicionar XP:', error)
      // Não lançar erro para não impedir a conclusão do hábito
    }
  }
}

export const habitService = new HabitService()
