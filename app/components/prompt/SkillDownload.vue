<script setup lang="ts">
defineProps<{ href: string; filename: string }>()
</script>

<template>
  <section class="download" aria-labelledby="download-title">
    <div>
      <h2 id="download-title">Skill Reel Motion UI</h2>
      <p>O ZIP inclui o guia da skill, exemplos, modelos de storyboard e o motor de renderização.</p>
    </div>
    <a :href="href" :download="filename">Baixar skill (.zip) <span aria-hidden="true">↓</span></a>
  </section>
</template>

<style scoped>
.download { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; padding: 1.25rem; border: 1px solid #63454b; border-radius: 1rem; background: #251d21; }
h2 { font: 700 1.25rem/1.2 var(--display); }
p { max-width: 36ch; margin-top: .45rem; color: var(--muted); }
a { display: inline-flex; align-items: center; gap: .8rem; min-height: 44px; padding: .6rem .9rem; border-radius: .65rem; background: #ff8b77; color: #251513; font-weight: 800; text-decoration: none; }
a:hover { background: #ffa894; }
</style>
