<template>
  <AppLayout>
    <PageHeader :title="pageData.title">
      <template #actions>
        <BaseButton @click="handleAddUser"><i class="pi pi-plus" /></BaseButton>
      </template>
    </PageHeader>
    <CreateAccountForm ref="createAccountFormRef" />
  </AppLayout>
</template>

<script setup lang="ts">
import CreateAccountForm from '@/features/create-account/ui/CreateAccountForm.vue'
import { BaseButton, PageHeader } from '@/shared/ui'
import { ref } from 'vue'

const pageData = {
  title: 'Учетные записи',
}

const createAccountFormRef = ref<InstanceType<typeof CreateAccountForm>>()

const handleAddUser = () => {
  createAccountFormRef.value?.handleAddUser()
}
</script>
