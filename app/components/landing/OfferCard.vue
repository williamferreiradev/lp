<script setup lang="ts">
defineProps<{ title: string; description: string; action: string; href: string }>()
</script>

<template>
  <article>
    <h4>{{ title }}</h4>
    <p class="description">{{ description }}</p>
    <UiActionLink class="button" :href="href" variant="secondary" external>{{ action }}</UiActionLink>
  </article>
</template>

<style scoped>
article { height: 100%; display: flex; flex-direction: column; align-items: flex-start; border: 1px solid var(--line); background: var(--surface); padding: clamp(18px, 3.4vw, 30px); border-radius: 9px; }
article:hover, article:focus-within { border-color: #86525a; }
h4 { margin: 0; font: 700 clamp(1.2rem, 2.5vw, 1.45rem)/1.15 var(--display); letter-spacing: -.02em; }
.description { color: var(--muted); margin-block: 10px 19px; }
.button { margin-top: auto; }
</style>
