<script setup lang="ts">
import { instagram, networkingGroupUrl } from '~/data/landing'
import { offerGroups } from '~/data/offers'

useSeoMeta({
  title: 'William Ferreira | Link na bio',
  description: 'Acesse o site da Data Impetus, conheça os produtos e serviços do Will e entre no grupo gratuito de networking.',
  ogTitle: 'William Ferreira | Link na bio',
  ogDescription: 'Produtos, serviços e grupo gratuito de networking.',
})
</script>

<template>
  <div class="bio-page">
    <main class="inner">
      <BioProfile />

      <nav class="main-links" aria-label="Links principais">
        <NuxtLink class="main-link" to="/">Acessar a LP da Data Impetus <span aria-hidden="true">→</span></NuxtLink>
        <a class="main-link networking" :href="networkingGroupUrl" target="_blank" rel="noopener noreferrer">
          Entrar no grupo gratuito de networking <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <section class="catalog" aria-labelledby="bio-offers">
        <h2 id="bio-offers">Produtos e serviços</h2>

        <div class="learning">
          <NuxtLink to="/#curso">
            <strong>Curso Do Prompt à Produção</strong>
            <span>Aprenda a estruturar projetos com IA usando componentização.</span>
          </NuxtLink>
          <NuxtLink to="/#mentoria">
            <strong>Mentoria com William Ferreira</strong>
            <span>Receba orientação para tirar seu site, app ou automação da ideia.</span>
          </NuxtLink>
        </div>

        <BioOfferGroup v-for="group in offerGroups" :key="group.id" v-bind="group" />
      </section>

      <footer><a :href="instagram" target="_blank" rel="noopener noreferrer">@william.ferreira.dev</a></footer>
    </main>
  </div>
</template>

<style scoped>
.bio-page { min-height: 100vh; background: radial-gradient(ellipse at top, #482126, transparent 38rem), #151416; }
.inner { width: min(37rem, calc(100% - 2rem)); margin-inline: auto; padding-block: clamp(2rem, 8vw, 4.25rem) 2rem; }
.main-links, .learning { display: grid; gap: .75rem; margin-top: 1.4rem; }
.main-link { display: flex; justify-content: space-between; align-items: center; gap: .7rem; min-height: 52px; padding: .8rem 1rem; border-radius: .7rem; background: #b92533; color: #fff; font-weight: 700; text-decoration: none; }
.main-link:hover { background: #a01f2a; }
.main-link.networking { background: #a7edba; color: #102519; }
.main-link.networking:hover { background: #c0f5cb; }
.catalog { margin-top: 2.25rem; }
.catalog h2 { font-size: clamp(1.6rem, 6vw, 2.2rem); letter-spacing: -.04em; }
.learning { margin-top: .95rem; }
.learning a { display: grid; gap: .2rem; padding: .9rem 1rem; border: 1px solid #6b3d46; border-radius: .75rem; background: #2c1d22; text-decoration: none; }
.learning a:hover { border-color: #ff8a91; }
.learning span { color: var(--muted); font-size: .92rem; }
footer { margin-top: 1.75rem; padding-top: 1rem; border-top: 1px solid var(--line); text-align: center; color: var(--muted); }
footer a { text-underline-offset: 4px; }
</style>
