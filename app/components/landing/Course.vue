<script setup lang="ts">
import { direct } from '~/data/landing'
</script>

<template>
  <section id="curso" class="section course-section" aria-labelledby="course-title">
    <div class="wrap">
      <div class="course">
        <div>
          <UiSectionHeading id="course-title" label="Curso para devs" title="Do Prompt à Produção" description="Componentização extrema para quem já usa IA e quer criar software que consegue evoluir por partes, da primeira estrutura ao deploy." />
          <div class="cta">
            <UiActionLink :href="direct" external>Tenho interesse no curso</UiActionLink>
            <p>Fale com o Will pelo Instagram para consultar a próxima turma.</p>
          </div>
        </div>
        <LandingSyllabus />
      </div>
    </div>
  </section>
</template>

<style scoped>
.course-section { padding-top: 0; }
.course { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(22px, 6vw, 72px); align-items: center; padding: clamp(20px, 5vw, 52px); border: 1px solid #6a3036; border-radius: 12px; background: radial-gradient(ellipse at 0% 0%, #431e24, transparent 78%), #18181b; }
.cta { margin-top: 23px; }
.cta p { margin-top: 12px; color: var(--muted); font-size: .875rem; }
@media(max-width: 760px) { .course { grid-template-columns: 1fr; } }
</style>
