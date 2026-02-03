import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { User } from './types'

export const useCreateAccountStore = defineStore(
  'createAccount',
  () => {
    const users = ref<User[]>([])

    const addUser = (user: User) => {
      users.value.push(user)
    }

    const updateUser = (user: User) => {
      users.value = users.value.map((u) => (u.id === user.id ? user : u))
    }

    const removeUser = (user: User) => {
      users.value = users.value.filter((u) => u.id !== user.id)
    }

    return {
      users,
      addUser,
      updateUser,
      removeUser,
    }
  },
  {
    persist: {
      storage: localStorage,
    },
  },
)
