<script setup lang="ts">
import { editingPrompt, scriptPrompt } from '~/data/prompt-editor'

useSeoMeta({
  title: 'Prompt EDITOR | William Ferreira',
  description: 'O prompt do Reel Escreva antes de gravar. Copie o texto para montar seu roteiro no Claude.',
  robots: 'noindex',
  ogTitle: 'Prompt EDITOR | William Ferreira',
  ogDescription: 'Copie o prompt do Reel e escreva seu roteiro antes de apertar REC.',
})
</script>

<template>
  <div class="editor-page">
    <div class="inner">
      <header class="author">
        <span>William Ferreira</span>
        <NuxtLink to="/">Voltar à Data Impetus</NuxtLink>
      </header>
      <main>
        <h1>Escreva antes<br> de gravar<span>.</span></h1>
        <p class="intro">Copie o prompt do Reel, preencha os campos entre colchetes e cole no Claude para preparar sua fala antes de apertar REC.</p>

        <section class="prompt" aria-labelledby="script-label">
          <PromptCopyField id="script" label="Prompt de roteiro" action="Copiar prompt" :text="scriptPrompt" primary />
        </section>

        <PromptCommunity />

        <details class="prompt secondary">
          <summary>Prompt de edição deste Reel</summary>
          <PromptCopyField id="editing" label="Briefing de animação, trilha e efeitos" action="Copiar edição" :text="editingPrompt" />
        </details>
      </main>
    </div>
  </div>
</template>

<style scoped>
.editor-page { --text: #fcf6ef; --muted: #d0c5cb; min-height: 100vh; background: radial-gradient(ellipse at 25% 6%, #351c22, transparent 31rem), #171618; color: var(--text); }
.inner { width: min(47rem, calc(100% - 2rem)); margin-inline: auto; }
.author { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: .4rem 1rem; padding-block: 1.35rem; border-bottom: 1px solid #4b3a40; font-weight: 700; }
.author a { color: #ffb39e; font-size: .9rem; text-underline-offset: 4px; }
main { padding-block: clamp(2rem, 7vw, 4.6rem) 3.5rem; }
h1 { font: 700 clamp(2.6rem, 9vw, 6rem)/.95 var(--display); letter-spacing: -.07em; }
h1 span { color: #ff7967; }
.intro { max-width: 37rem; margin-block: 1.1rem 1.65rem; color: var(--muted); font-size: clamp(1rem, 2.8vw, 1.18rem); }
.prompt { border: 1px solid #52464d; border-radius: 1rem; background: #1f1d21; }
summary { padding: .85rem 1rem; font-weight: 700; cursor: pointer; }
summary:hover { color: #ffa894; }
.secondary[open] summary { border-bottom: 1px solid #52464d; }
</style>
