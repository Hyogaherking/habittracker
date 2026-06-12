import { ref } from 'vue'

const notifications = ref([])

export const notificationService = {
  notifications,

  show(message, type = 'success', duration = 3000) {
    const id = Date.now()
    const notification = { id, message, type }

    notifications.value.push(notification)

    if (duration > 0) {
      setTimeout(() => {
        this.remove(id)
      }, duration)
    }

    return id
  },

  success(message, duration = 3000) {
    return this.show(message, 'success', duration)
  },

  error(message, duration = 4000) {
    return this.show(message, 'error', duration)
  },

  warning(message, duration = 3000) {
    return this.show(message, 'warning', duration)
  },

  info(message, duration = 3000) {
    return this.show(message, 'info', duration)
  },

  remove(id) {
    const index = notifications.value.findIndex(n => n.id === id)
    if (index > -1) {
      notifications.value.splice(index, 1)
    }
  },

  clear() {
    notifications.value = []
  }
}
