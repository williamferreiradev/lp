<script setup lang="ts">
import { reelPrompts } from '~/data/reel-motion-ui'

useSeoMeta({
  title: 'Reel Motion UI | Skill e prompts de edição | William Ferreira',
  description: 'Baixe a skill Reel Motion UI e copie os prompts para roteirizar e editar seus Reels com animações de interface.',
  ogTitle: 'Reel Motion UI: skill e prompts de edição',
  ogDescription: 'Baixe a skill e copie os prompts para criar Reels com animações de interface.',
})
</script>

<template>
  <div class="edit-page">
    <div class="inner">
      <header>
        <span>William Ferreira</span>
        <NuxtLink to="/">Voltar ao site</NuxtLink>
      </header>
      <main>
        <h1>Reel Motion <span>UI</span></h1>
        <p class="intro">Transforme sua narração em um Reel vertical com cartões animados, legenda palavra por palavra e trilha no ritmo da fala.</p>

        <PromptSkillDownload href="/downloads/reel-motion-ui.zip" filename="reel-motion-ui.zip" />
        <p class="usage">Extraia o ZIP, abra o <code>SKILL.md</code> na sua ferramenta de edição com IA e use os prompts abaixo.</p>
        <p class="usage"><NuxtLink class="guide-link" to="/editarvideo">Ver o passo a passo para editar vídeos com o Claude</NuxtLink></p>

        <section class="prompts" aria-labelledby="prompts-title">
          <h2 id="prompts-title">Prompts para copiar</h2>
          <p>Preencha os campos entre colchetes com os dados do seu Reel. O exemplo cena a cena mostra a direção de edição do vídeo “Escreva antes de gravar”.</p>
          <div v-for="prompt in reelPrompts" :key="prompt.id" class="prompt">
            <PromptCopyField :id="prompt.id" :label="prompt.label" :text="prompt.text" action="Copiar prompt" />
          </div>
        </section>

        <section class="course" aria-labelledby="edit-course-title">
          <h2 id="edit-course-title">Do Prompt à Produção</h2>
          <p>Aprenda a estruturar projetos com IA, dividir o código em componentes e levar suas ideias à produção.</p>
          <UiActionLink href="/#curso">Conhecer o curso</UiActionLink>
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
.edit-page { --text: #fcf6ef; --muted: #d0c5cb; min-height: 100vh; background: radial-gradient(ellipse at 25% 6%, #351c22, transparent 31rem), #171618; color: var(--text); }
.inner { width: min(47rem, calc(100% - 2rem)); margin-inline: auto; }
header { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: .5rem 1rem; padding-block: 1.35rem; border-bottom: 1px solid #4b3a40; font-weight: 700; }
header a { color: #ffb39e; font-size: .9rem; text-underline-offset: 4px; }
main { padding-block: clamp(2rem, 7vw, 4.6rem) 3.5rem; }
h1 { font: 700 clamp(2.75rem, 10vw, 6rem)/1 var(--display); letter-spacing: -.065em; }
h1 span { color: #ff7967; }
.intro { max-width: 36rem; margin-block: 1rem 1.6rem; color: var(--muted); font-size: clamp(1rem, 2.8vw, 1.2rem); }
.usage, .prompts > p { margin-block: .85rem; color: var(--muted); }
.guide-link { color: #ffb39e; text-underline-offset: 4px; }
code { color: #ffb39e; }
.prompts { margin-top: 2.7rem; }
.prompts h2 { font: 700 clamp(1.55rem, 5vw, 2.1rem)/1.15 var(--display); }
.prompt { margin-top: .9rem; border: 1px solid #52464d; border-radius: 1rem; background: #1f1d21; }
.course { margin-top: 2.7rem; padding: clamp(1.1rem, 5vw, 2rem); border: 1px solid #63454b; border-radius: 1rem; background: #251d21; }
.course h2 { font: 700 clamp(1.55rem, 5vw, 2.1rem)/1.15 var(--display); }
.course p { max-width: 42ch; margin-block: .65rem 1.15rem; color: var(--muted); }
</style>
