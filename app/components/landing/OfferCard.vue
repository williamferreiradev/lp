<script setup lang="ts">
defineProps<{ title: string; audience: string; description: string; action: string; href: string }>()
</script>

<template>
  <article>
    <p class="audience">{{ audience }}</p>
    <h3>{{ title }}</h3>
    <p class="description">{{ description }}</p>
    <UiActionLink class="button" :href="href" variant="secondary" external>{{ action }}</UiActionLink>
  </article>
</template>

<style scoped>
article { height: 100%; display: flex; flex-direction: column; align-items: flex-start; border: 1px solid var(--line); background: var(--surface); padding: clamp(18px, 3.4vw, 30px); border-radius: 9px; }
.audience { color: var(--accent); font: 500 .875rem/1.5 var(--mono); margin-bottom: 9px; }
h3 { font-size: 1.5rem; }
.description { color: var(--muted); margin-block: 10px 19px; }
.button { margin-top: auto; }
</style>
