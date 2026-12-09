<script setup lang="ts">
const analysisPrompt = 'Analise este vídeo e liste cada corte, zoom e gancho.'

useSeoMeta({
  title: 'Prompt para analisar vídeo de referência | William Ferreira',
  description: 'Copie o prompt para pedir ao Claude uma lista dos cortes, zooms e ganchos de um vídeo de referência.',
  robots: 'noindex',
})
</script>

<template>
  <div class="guide-page">
    <div class="inner">
      <header class="author">
        <span>William Ferreira</span>
        <NuxtLink to="/">Voltar à Data Impetus</NuxtLink>
      </header>

      <main>
        <h1>Vídeo de <span>referência</span></h1>
        <p class="intro">No Claude Code, indica onde o vídeo de referência está salvo no teu PC e cola o prompt abaixo.</p>

        <section class="prompt" aria-labelledby="guide-analysis-label">
          <PromptCopyField
            id="guide-analysis"
            label="Prompt para analisar o vídeo"
            :text="analysisPrompt"
            action="Copiar prompt"
            :rows="2"
            success-message="Prompt copiado. Cole no Claude Code."
            primary
          />
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
.guide-page { --text: #fcf6ef; --muted: #d0c5cb; min-height: 100vh; background: radial-gradient(ellipse at 25% 6%, #351c22, transparent 31rem), #171618; color: var(--text); }
.inner { width: min(47rem, calc(100% - 2rem)); margin-inline: auto; }
.author { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: .4rem 1rem; padding-block: 1.35rem; border-bottom: 1px solid #4b3a40; font-weight: 700; }
a { color: #ffb39e; text-underline-offset: 4px; }
main { padding-block: clamp(2rem, 7vw, 4.6rem) 3.5rem; }
h1 { font: 700 clamp(2.5rem, 8.5vw, 5rem)/.98 var(--display); letter-spacing: -.06em; }
h1 span { color: #ff8b77; }
.intro { max-width: 55ch; margin-block: 1rem 1.7rem; color: var(--muted); font-size: clamp(1rem, 2.8vw, 1.18rem); }
.prompt { border: 1px solid #63454b; border-radius: .7rem; background: #251d21; }
</style>
