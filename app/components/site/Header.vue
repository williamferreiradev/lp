<script setup lang="ts">
import { direct } from '~/data/landing'
</script>

<template>
  <header id="inicio">
    <div class="bar">
      <div class="wrap inner">
        <SiteBrand />
        <nav aria-label="Navegação principal">
          <NuxtLink to="/bio">Link na bio</NuxtLink>
          <a href="#ofertas">Soluções</a>
          <a href="#sobre">Sobre</a>
          <a href="#mentoria">Mentoria</a>
          <a href="#curso">Curso</a>
          <NuxtLink to="/prompt-editor">Prompt Editor</NuxtLink>
          <NuxtLink to="/checklist-producao">Checklist</NuxtLink>
          <NuxtLink to="/editar">Editar Reels</NuxtLink>
          <NuxtLink to="/duet">Duet</NuxtLink>
          <NuxtLink to="/superpowers">Superpowers</NuxtLink>
        </nav>
        <UiActionLink class="top-action" :href="direct" external>Falar com o Will</UiActionLink>
      </div>
    </div>
    <LandingHero />
  </header>
</template>

<style scoped>
.bar { border-bottom: 1px solid var(--line); background: #111113; }
.inner { display: flex; justify-content: space-between; align-items: center; gap: 16px; min-height: 72px; }
nav { display: flex; gap: clamp(12px, 1.8vw, 24px); align-items: center; flex-wrap: wrap; }
nav a { color: var(--muted); text-decoration: none; white-space: nowrap; font-size: .92rem; }
nav a:hover { color: var(--text); }
.top-action { min-height: 40px; padding-block: 6px; }
@media (max-width: 740px) {
  .inner { flex-wrap: wrap; padding-block: 13px; row-gap: 10px; }
  nav { order: 3; flex-basis: 100%; justify-content: space-between; flex-wrap: wrap; }
}
</style>
