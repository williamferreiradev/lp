<script setup lang="ts">
import { faqs } from '~/data/landing'
</script>

<template>
  <section class="section faq" aria-labelledby="faq-title">
    <div class="wrap layout">
      <UiSectionHeading id="faq-title" title="Perguntas frequentes" />
      <div>
        <details v-for="item in faqs" :key="item.question">
          <summary>{{ item.question }}</summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq { background: #151517; border-block: 1px solid var(--line); }
.layout { display: grid; grid-template-columns: .8fr 1fr; gap: 24px; }
details { border-bottom: 1px solid var(--line); padding-block: 12px; }
summary { cursor: pointer; font-weight: 700; }
summary::marker { color: var(--accent); }
p { padding-top: 8px; color: var(--muted); }
@media(max-width: 700px) { .layout { grid-template-columns: 1fr; } }
</style>
