<script setup lang="ts">
import { direct } from '~/data/landing'
</script>

<template>
  <footer>
    <div class="wrap inner">
      <SiteBrand />
      <p>© {{ new Date().getFullYear() }} Data Impetus · William Ferreira da Silva</p>
      <a :href="direct" target="_blank" rel="noopener noreferrer">Direct do Instagram</a>
    </div>
  </footer>
</template>

<style scoped>
footer { background: #111113; border-top: 1px solid var(--line); }
.inner { display: flex; justify-content: space-between; gap: 16px; align-items: center; flex-wrap: wrap; padding-block: 20px; }
p, a { color: var(--muted); font-size: .875rem; }
a { text-underline-offset: 4px; }
</style>
