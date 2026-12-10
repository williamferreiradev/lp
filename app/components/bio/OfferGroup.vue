<script setup lang="ts">
import { direct } from '~/data/landing'

defineProps<{
  id: string
  title: string
  items: { title: string; description: string; action: string }[]
}>()
</script>

<template>
  <section class="group" :aria-labelledby="id">
    <h3 :id="id">{{ title }}</h3>
    <ul>
      <li v-for="offer in items" :key="offer.title">
        <strong>{{ offer.title }}</strong>
        <p>{{ offer.description }}</p>
        <a :href="direct" target="_blank" rel="noopener noreferrer">{{ offer.action }} <span aria-hidden="true">↗</span></a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.group { margin-top: 1.45rem; }
h3 { margin-bottom: .75rem; color: #ffb7bb; font-size: 1.1rem; }
ul { display: grid; gap: .65rem; margin: 0; padding: 0; list-style: none; }
li { padding: .9rem 1rem; border: 1px solid #443339; border-radius: .75rem; background: #1f1a1e; }
p { margin-top: .25rem; color: var(--muted); font-size: .92rem; }
a { display: inline-flex; align-items: center; gap: .4rem; min-height: 44px; color: #ffb7bb; font-size: .9rem; font-weight: 700; text-underline-offset: 4px; }
</style>
