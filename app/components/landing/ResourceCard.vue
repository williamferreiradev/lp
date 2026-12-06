<script setup lang="ts">
defineProps<{ title: string; intro: string; points: string[] }>()
</script>

<template>
  <details>
    <summary>{{ title }}</summary>
    <div>
      <p>{{ intro }}</p>
      <ul><li v-for="point in points" :key="point">{{ point }}</li></ul>
    </div>
  </details>
</template>

<style scoped>
details { border: 1px solid var(--line); border-radius: 8px; background: var(--surface); }
summary { cursor: pointer; padding: 14px 18px; font-weight: 700; }
summary::marker { color: var(--accent); }
details div { color: var(--muted); padding: 0 18px 12px; }
ul { margin-block: 6px; padding-left: 22px; }
</style>
