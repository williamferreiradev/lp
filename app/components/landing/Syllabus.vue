<script setup lang="ts">
import { syllabus } from '~/data/landing'
</script>

<template>
  <div class="syllabus">
    <h3>O que você vai praticar</h3>
    <ul>
      <li v-for="topic in syllabus" :key="topic"><span aria-hidden="true">✓</span>{{ topic }}</li>
    </ul>
  </div>
</template>

<style scoped>
.syllabus { padding: clamp(15px, 3vw, 25px); border-radius: 9px; background: #161619; border: 1px solid var(--line); }
h3 { font-size: 1.35rem; }
ul { display: grid; gap: 12px; list-style: none; margin: 16px 0 0; padding: 0; color: var(--muted); }
li { display: flex; align-items: baseline; gap: 9px; }
span { color: var(--accent); font-weight: 700; }
</style>
