<template>
  <div class="flex flex-col gap-2">
    <label v-if="label" :for="selectId">{{ label }}</label>
    <Select
      :id="selectId"
      :modelValue="modelValue"
      @update:modelValue="handleUpdate"
      :options="options"
      :optionLabel="optionLabel"
      :placeholder="placeholder"
      v-bind="$attrs"
    />
    <Message v-if="error" size="small" severity="error" variant="simple">{{ error }}</Message>
  </div>
</template>

<script setup lang="ts">
import Select from 'primevue/select'
import Message from 'primevue/message'

interface Props {
  modelValue?: string
  label?: string
  error?: string
  options: string[]
  optionLabel?: string
  placeholder?: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const selectId = `select-${Math.random().toString(36).substring(2, 9)}`

const handleUpdate = (value: string) => {
  emit('update:modelValue', value)
}
</script>
