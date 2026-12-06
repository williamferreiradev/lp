<script setup lang="ts">
import { instagram, stats } from '~/data/landing'
</script>

<template>
  <section class="proof" aria-label="Alcance do conteúdo no Instagram">
    <div class="wrap stats">
      <div class="source">
        <span>NO INSTAGRAM</span>
        <a :href="instagram" target="_blank" rel="noopener noreferrer">@william.ferreira.dev</a>
      </div>
      <dl v-for="stat in stats" :key="stat.label">
        <dt>{{ stat.label }}</dt>
        <dd>{{ stat.value }}</dd>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.proof { border-block: 1px solid var(--line); background: #171719; }
.stats { display: grid; grid-template-columns: 1.05fr repeat(3, 1fr); }
.source, dl { min-width: 0; margin: 0; padding: 18px 20px; display: flex; flex-direction: column; justify-content: center; gap: 3px; }
.source { padding-left: 0; }
.source span { color: var(--accent); font: 500 .875rem/1.5 var(--mono); }
.source a { color: var(--text); font-size: .92rem; text-underline-offset: 4px; }
dl { border-left: 1px solid var(--line); }
dt { color: var(--muted); font-size: .875rem; line-height: 1.35; }
dd { order: -1; margin: 0; font: 700 clamp(1.55rem, 3vw, 2.3rem)/1.1 var(--display); letter-spacing: -.045em; }
@media (max-width: 700px) { .stats { grid-template-columns: 1fr 1fr; } .source, dl { padding: 14px 10px; } dl:nth-child(3) { border-left: 0; } .stats > :nth-child(n+3) { border-top: 1px solid var(--line); } }
</style>
