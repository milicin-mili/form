<template>
  <div class="flex flex-col gap-2">
    <label v-if="label" :for="inputId">{{ label }}</label>
    <InputText :id="inputId" :value="modelValue" @input="handleInput" v-bind="$attrs" />
    <Message v-if="error" size="small" severity="error" variant="simple">{{ error }}</Message>
  </div>
</template>

<script setup lang="ts">
import InputText from 'primevue/inputtext'
import Message from 'primevue/message'

interface Props {
  modelValue?: string | null
  label?: string
  error?: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const inputId = `input-${Math.random().toString(36).substring(2, 9)}`

const handleInput = (event: any) => {
  emit('update:modelValue', event.target.value)
}
</script>
