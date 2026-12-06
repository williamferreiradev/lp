<script setup lang="ts">
import { direct, skills } from '~/data/landing'

const active = ref(0)
const selected = computed(() => skills[active.value]!)
</script>

<template>
  <section id="skills" class="section skills" aria-labelledby="skills-title">
    <div class="wrap layout">
      <div>
        <UiSectionHeading id="skills-title" label="Skills para IA" title="Reaproveite seu melhor jeito de construir." description="Uma skill reúne instruções e exemplos para a IA executar uma tarefa recorrente. Explore três aplicações e me chame para consultar as skills disponíveis." />
        <UiActionLink class="cta" :href="direct" external>Consultar skills</UiActionLink>
      </div>
      <div class="panel">
        <div class="choices" role="group" aria-label="Aplicações de skills">
          <button v-for="(skill, index) in skills" :key="skill.name" type="button" :aria-pressed="active === index" @click="active = index">{{ skill.name }}</button>
        </div>
        <div aria-live="polite">
          <div :key="selected.name" class="example">
            <h3>{{ selected.title }}</h3>
            <p>{{ selected.description }}</p>
            <blockquote>{{ selected.example }}</blockquote>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills { border-block: 1px solid var(--line); background: #171518; }
.layout { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(24px, 6vw, 68px); align-items: center; }
.cta { margin-top: 20px; }
.panel { border: 1px solid #51363e; border-radius: 10px; background: #111113; overflow: hidden; }
.choices { display: flex; flex-wrap: wrap; gap: 6px; background: #20191e; padding: 9px; border-bottom: 1px solid #51363e; }
button { min-height: 40px; cursor: pointer; padding: 5px 9px; border: 1px solid transparent; border-radius: 5px; color: var(--muted); background: transparent; font-weight: 600; }
button:hover, button[aria-pressed=true] { color: #fff; border-color: #79424d; background: #43252d; }
.example { padding: clamp(15px, 3vw, 24px); animation: arrive .26s ease-out both; }
h3 { font-size: 1.25rem; }
p { color: var(--muted); margin-top: 9px; }
blockquote { margin: 15px 0 0; padding: 9px 11px; border-left: 2px solid var(--accent); color: #f4c9cb; background: #251a1f; font: .875rem/1.55 var(--mono); }
@keyframes arrive { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
@media(max-width: 750px) { .layout { grid-template-columns: 1fr; } }
@media(prefers-reduced-motion: reduce) { .example { animation: none; } }
</style>
