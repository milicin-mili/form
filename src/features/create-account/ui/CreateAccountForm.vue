<template>
  <section>
    <div v-if="allUsers.length" class="flex flex-col gap-4">
      <Message severity="info" icon="pi pi-question"
        >Для указания нескольких меток для одной пары логин/пароль используйте разделитель
        ;</Message
      >
      <Card v-for="user in allUsers" :key="user.id">
        <template #content>
          <UserForm :user="user" @update="handleUpdateUser" @remove="handleRemoveUser" />
        </template>
      </Card>
    </div>
    <Card v-else>
      <template #title>Пользователи отсутствуют, добавьте первого</template>
    </Card>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useCreateAccountStore } from '@/features/create-account/model/createAccount.store'
import { UserType, type User } from '@/features/create-account/model/types'
import Card from 'primevue/card'
import Message from 'primevue/message'
import UserForm from './UserForm.vue'

const usersStore = useCreateAccountStore()
const tempUsers = ref<User[]>([])

const allUsers = computed(() => [...usersStore.users, ...tempUsers.value])

const handleAddUser = () => {
  const newUser: User = {
    id: Math.random().toString(36).substring(2, 9),
    label: [],
    type: UserType.LOCAL,
    login: '',
    password: '',
  }
  tempUsers.value.push(newUser)
}

const handleUpdateUser = (user: User) => {
  const tempIndex = tempUsers.value.findIndex((u) => u.id === user.id)

  if (tempIndex !== -1) {
    tempUsers.value[tempIndex] = user
    if (isValidUser(user)) {
      tempUsers.value.splice(tempIndex, 1)
      usersStore.addUser(user)
    }
  } else {
    usersStore.updateUser(user)
  }
}

const isValidUser = (user: User): boolean => {
  return !!(
    user.login &&
    user.type &&
    (user.type === UserType.LDAP || (user.type === UserType.LOCAL && user.password))
  )
}

const handleRemoveUser = (user: User) => {
  const tempIndex = tempUsers.value.findIndex((u) => u.id === user.id)
  const storeIndex = usersStore.users.findIndex((u) => u.id === user.id)

  if (tempIndex !== -1) {
    tempUsers.value.splice(tempIndex, 1)
  } else if (storeIndex !== -1) {
    usersStore.removeUser(user)
  }
}

defineExpose({
  handleAddUser,
})
</script>
