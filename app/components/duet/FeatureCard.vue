<script setup lang="ts">
defineProps<{ title: string; description: string }>()
</script>

<template>
  <article class="feature">
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
  </article>
</template>

<style scoped>
.feature { padding: 1.2rem; border: 1px solid #4b3a40; border-radius: .85rem; background: #201b1f; }
h3 { margin: 0 0 .5rem; font: 700 1.15rem/1.2 var(--display); }
p { color: var(--muted); }
</style>
