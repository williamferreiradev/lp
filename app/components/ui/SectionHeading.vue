<script setup lang="ts">
defineProps<{ id: string; label?: string; title: string; description?: string }>()
</script>

<template>
  <div class="heading">
    <p v-if="label" class="label">{{ label }}</p>
    <h2 :id="id">{{ title }}</h2>
    <p v-if="description" class="description">{{ description }}</p>
  </div>
</template>

<style scoped>
.heading { max-width: 730px; }
.label { color: var(--accent); font: 500 .875rem/1.4 var(--mono); text-transform: uppercase; letter-spacing: .06em; margin-bottom: 12px; }
h2 { font-size: clamp(2rem, 4.4vw, 3.5rem); letter-spacing: -.045em; }
.description { margin-top: 16px; color: var(--muted); max-width: 60ch; }
</style>
