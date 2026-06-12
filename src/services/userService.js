import { doc, setDoc, getDoc, updateDoc, collection, query, orderBy, getDocs } from 'firebase/firestore'
import { db } from '../firebase.config.js'

class UserService {
  async createUser(uid, email) {
    await setDoc(doc(db, 'users', uid), {
      uid,
      email,
      xp: 0,
      level: 1,
      habits: 0,
      completedToday: 0,
      createdAt: new Date()
    })
  }

  async getUser(uid) {
    const docSnap = await getDoc(doc(db, 'users', uid))
    return docSnap.exists() ? docSnap.data() : null
  }

  async updateUser(uid, data) {
    await updateDoc(doc(db, 'users', uid), data)
  }

  async getRanking() {
    const q = query(collection(db, 'users'), orderBy('xp', 'desc'))
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => doc.data())
  }
}

export const userService = new UserService()
