<script setup lang="ts">
import { resources } from '~/data/landing'
</script>

<template>
  <section id="materiais" class="section resources" aria-labelledby="resources-title">
    <div class="wrap">
      <UiSectionHeading id="resources-title" label="Material gratuito" title="Comece por um exemplo." description="Abra uma referência e leve a ideia para o seu próximo projeto." />
      <div class="list">
        <LandingResourceCard v-for="item in resources" :key="item.title" v-bind="item" />
        <NuxtLink class="guide" to="/perfil-claude">Passo a passo: como criar seu perfil no Claude</NuxtLink>
        <NuxtLink class="guide" to="/site">Crie um site 3D com IA: prompt e vídeos</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.resources { border-block: 1px solid var(--line); background: #151517; }
.list { margin-top: 28px; display: grid; gap: 10px; }
.guide { justify-self: start; color: #ffb39e; font-weight: 700; text-underline-offset: 4px; }
</style>
