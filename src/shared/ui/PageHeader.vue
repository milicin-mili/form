<template>
  <header class="flex items-center justify-between my-6">
    <h1 class="text-2xl font-semibold">{{ title }}</h1>
    <div class="flex items-center gap-3">
      <slot name="actions" />
    </div>
  </header>
</template>

<script setup lang="ts">
interface Props {
  title: string
}

defineProps<Props>()
</script>
