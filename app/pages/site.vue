<script setup lang="ts">
import { networkingGroupUrl } from '~/data/landing'
import { siteDemos, sitePrompt } from '~/data/site-3d'

const title = 'Crie um site 3D com IA'
const description = 'Um prompt para criar uma landing page em 3D. Veja em vídeo os resultados de Nemotron 3.5 Super VL, SubQ Savant 1.4 e Claude Opus 5.5.'

useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <div class="comparison">
    <div class="inner">
      <header class="top">
        <span>William Ferreira · Data Impetus</span>
        <NuxtLink to="/">Voltar ao site</NuxtLink>
      </header>

      <main>
        <h1>Crie um <span>site 3D</span> com IA</h1>
        <p class="intro">Copie o prompt para criar uma landing page em 3D. Depois, veja em vídeo o que Nemotron, SubQ e Claude entregaram com o mesmo pedido.</p>

        <section class="prompt" aria-labelledby="create-site-label">
          <PromptCopyField id="create-site" label="Prompt para criar o site 3D" :text="sitePrompt" action="Copiar prompt" :rows="11" primary>
            <template #actions>
              <UiActionLink class="whatsapp" :href="networkingGroupUrl" external>Entrar no grupo do WhatsApp</UiActionLink>
            </template>
          </PromptCopyField>
        </section>

        <section class="results" aria-labelledby="site-results">
          <h2 id="site-results">O resultado dos três modelos</h2>
          <ol>
            <li v-for="demo in siteDemos" :key="demo.id">
              <SiteComparisonDemoVideo :id="demo.id" :model="demo.model" />
            </li>
          </ol>
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
.comparison { --text: #f4f7ff; --muted: #b9c5db; min-height: 100vh; background: radial-gradient(ellipse at 75% 0%, #1b3463, transparent 40rem), #0a101a; color: var(--text); }
.inner { width: min(56rem, calc(100% - 2rem)); margin-inline: auto; }
.top { display: flex; justify-content: space-between; flex-wrap: wrap; gap: .5rem 1rem; border-bottom: 1px solid #35415a; padding-block: 1.15rem; font-weight: 700; }
.top a { color: #b8ceff; text-underline-offset: 4px; }
main { padding-block: clamp(2.25rem, 8vw, 5rem) 3rem; }
h1 { max-width: 15ch; font-size: clamp(2.65rem, 9vw, 6rem); line-height: .97; letter-spacing: -.065em; }
h1 span { color: #ffae72; }
.intro { max-width: 62ch; margin-block: 1rem 1.45rem; color: var(--muted); font-size: clamp(1rem, 2.8vw, 1.16rem); }
.prompt { border: 1px solid #465a83; border-radius: 1rem; background: #182337; }
.prompt :deep(.toolbar) { align-items: flex-start; }
.prompt :deep(textarea) { background: #0c1422; border-color: #465a83; }
.whatsapp { min-height: 44px; padding-block: .5rem; background: #a7edba; color: #102519; }
.whatsapp:hover { background: #c0f5cb; }
.results { margin-top: clamp(2rem, 7vw, 3.5rem); }
.results h2 { font-size: clamp(1.5rem, 6vw, 2.35rem); letter-spacing: -.035em; }
ol { display: grid; gap: 1rem; margin-bottom: 0; padding-inline-start: 1.6rem; }
li::marker { color: #ffae72; font-weight: 700; }
@media (max-width: 600px) {
  .prompt :deep(.actions) { width: 100%; flex-direction: column; align-items: stretch; }
}
</style>
