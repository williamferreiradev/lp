<script setup lang="ts">
import { pillars } from '~/data/landing'
</script>

<template>
  <section id="metodo" class="section method" aria-labelledby="method-title">
    <div class="wrap">
      <UiSectionHeading id="method-title" label="Método Data Impetus" title="Fundação antes da velocidade." description="Organize o projeto por responsabilidades antes de delegar mudanças para a IA." />
      <div class="pillars">
        <article v-for="pillar in pillars" :key="pillar.label">
          <h3>{{ pillar.label }}</h3>
          <p>{{ pillar.detail }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.method { background: #151517; border-block: 1px solid var(--line); }
.pillars { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 30px; }
article { padding: 22px; border: 1px solid var(--line); border-top: 2px solid var(--accent); border-radius: 8px; background: #1c1c1f; }
h3 { font-size: 1.4rem; margin-bottom: 10px; }
p { color: var(--muted); }
@media(max-width: 700px) { .pillars { grid-template-columns: 1fr; } }
</style>
