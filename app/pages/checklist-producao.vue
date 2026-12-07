<script setup lang="ts">
import { checklistSections } from '~/data/producao-checklist'
import { direct, instagram } from '~/data/landing'

const unlocked = ref(false)
const answers = ref<boolean[]>(Array(12).fill(false))
const total = computed(() => answers.value.filter(Boolean).length)
const noCount = computed(() => answers.value.length - total.value)
const progress = computed(() => Math.round((total.value / answers.value.length) * 100))
const result = computed(() => {
  if (noCount.value <= 2) return {
    label: 'Projeto saudável',
    detail: 'Seu projeto está saudável. Segue assim e mantenha essas práticas conforme ele cresce.',
    tone: 'good',
  }
  if (noCount.value <= 5) return {
    label: 'Atenção: pode quebrar em 3 meses',
    detail: 'Mês 1 parece mágica. No mês 3, começa a esquecer e repetir. No mês 6, para.',
    tone: 'warn',
  }
  return {
    label: 'Já está quebrando',
    detail: 'Tem muita coisa sem estrutura — e pode ficar difícil saber como o projeto funciona.',
    tone: 'risk',
  }
})

let offset = 0
const sections = checklistSections.map((section) => {
  const entry = { ...section, offset }
  offset += section.items.length
  return entry
})

function toggle(index: number) {
  answers.value[index] = !answers.value[index]
}

function reset() {
  answers.value = Array(12).fill(false)
}

useSeoMeta({
  title: 'Checklist PRODUÇÃO | William Ferreira',
  description: 'Descubra se seu projeto com IA está preparado para escalar. Checklist gratuito de 12 pontos.',
  ogTitle: 'Seu projeto com IA quebra quando escalar?',
  ogDescription: 'Responda ao checklist gratuito de 12 pontos e descubra como está a estrutura do seu projeto.',
})
</script>

<template>
  <div class="checklist-page">
    <div class="inner">
      <header class="author">
        <NuxtLink to="/" class="brand">William Ferreira<span>.</span></NuxtLink>
        <NuxtLink to="/">Voltar ao site</NuxtLink>
      </header>

      <main>
        <section v-if="!unlocked" class="gate" aria-labelledby="page-title">
          <span class="eyebrow">MATERIAL GRATUITO · PRODUÇÃO</span>
          <h1 id="page-title">Seu projeto com IA<br>quebra quando <em>escalar?</em></h1>
          <p class="intro">Responda 12 perguntas rápidas sobre memória, arquitetura, testes e produção. Marque os itens que seu projeto já faz e descubra quantos pontos estão faltando.</p>
          <div class="gate-card">
            <span class="gate-icon" aria-hidden="true">01—12</span>
            <div>
              <strong>Libere seu checklist</strong>
              <p>Siga <a :href="instagram" target="_blank" rel="noopener noreferrer">@william.ferreira.dev</a> no Instagram. Depois, confirme abaixo para abrir o material.</p>
            </div>
          </div>
          <a class="button secondary" :href="instagram" target="_blank" rel="noopener noreferrer">Seguir @william.ferreira.dev <span aria-hidden="true">↗</span></a>
          <button class="button primary" type="button" @click="unlocked = true">Já estou seguindo — liberar checklist <span aria-hidden="true">→</span></button>
          <p class="gate-note">A confirmação é feita por você; este site não consulta sua conta do Instagram. Para receber o material por DM, comente <b>PRODUCAO</b> no reel e siga o perfil.</p>
          <details class="delivery-note">
            <summary>Instruções para entrega por DM</summary>
            <p>Envie o checklist apenas depois de confirmar que a pessoa segue o perfil. Se ainda não seguir, responda:</p>
            <blockquote>Vi que você ainda não me segue. Me segue aí e me avisa aqui com 'segui' que eu mando o checklist na hora.</blockquote>
            <p>Registre os envios para não mandar o material duas vezes para a mesma pessoa.</p>
          </details>
        </section>

        <template v-else>
          <section class="hero" aria-labelledby="page-title">
            <span class="eyebrow">CHECKLIST GRATUITO · PRODUÇÃO</span>
            <h1 id="page-title">Seu projeto com IA<br>quebra quando <em>escalar?</em></h1>
            <p class="intro">Marque ☑ quando o projeto faz. Deixe em ☐ quando não faz. No fim, conte os NÃO.</p>
            <div class="progress-row">
              <span>{{ total }} de 12 práticas presentes</span>
              <span>{{ progress }}%</span>
              <div class="progress" role="progressbar" :aria-valuenow="total" aria-valuemin="0" aria-valuemax="12" aria-label="Práticas presentes">
                <span :style="{ width: `${progress}%` }" />
              </div>
            </div>
          </section>

          <div class="sections">
            <ProducaoChecklistSection
              v-for="section in sections"
              :key="section.title"
              :title="section.title"
              :subtitle="section.subtitle"
              :items="section.items"
              :offset="section.offset"
              :answers="answers"
              @toggle="toggle"
            />
          </div>

          <section class="result" :class="result.tone" aria-live="polite" aria-atomic="true">
            <div class="score"><span>SEU RESULTADO</span><strong>{{ noCount }} <small>NÃO</small></strong></div>
            <div class="result-copy"><h2>{{ result.label }}</h2><p>{{ result.detail }}</p></div>
            <button class="reset" type="button" @click="reset">Refazer checklist</button>
          </section>

          <section class="insight">
            <span class="eyebrow">O QUE SEPARA A DEMO DO PRODUTO</span>
            <h2>O problema não é a IA.<br>É a falta de memória.</h2>
            <p>Sem as regras do projeto num <b>CLAUDE.md</b> e uma <b>spec antes de codar</b>, a IA perde decisões e o projeto perde direção. É isso que separa a demo do produto.</p>
            <a class="button primary" :href="direct" target="_blank" rel="noopener noreferrer">Quero saber do curso Do Prompt à Produção <span aria-hidden="true">↗</span></a>
            <p class="course-note">Me chama no Direct que eu te aviso quando abrir.</p>
          </section>
          <footer class="page-footer"><NuxtLink to="/">William Ferreira<span>.</span></NuxtLink><span>Estrutura para tirar projetos de IA da demo e levar à produção.</span></footer>
        </template>
      </main>
    </div>
  </div>
</template>

<style scoped>
.checklist-page { --text: #fcf6ef; --muted: #c2b7bd; --line: #433940; --accent: #ff8b75; min-height: 100vh; background: radial-gradient(ellipse at 68% 8%, #3a1b22, transparent 38rem), #151416; color: var(--text); }
.inner { width: min(56rem, calc(100% - 2rem)); margin-inline: auto; }
.author, .page-footer { display: flex; justify-content: space-between; align-items: baseline; gap: .7rem 1rem; flex-wrap: wrap; padding-block: 1.25rem; border-bottom: 1px solid var(--line); font-size: .9rem; }
.brand, .page-footer a { color: var(--text); font: 700 1.1rem var(--display); text-decoration: none; }
.brand span, .page-footer a span { color: var(--accent); }
.author > a:last-child { color: #ffb39e; text-underline-offset: 4px; }
main { padding-block: clamp(2.5rem, 7vw, 5rem) 3rem; }
.eyebrow { display: inline-block; color: var(--accent); font-size: .76rem; font-weight: 800; letter-spacing: .14em; }
h1 { margin: .9rem 0 1rem; font: 700 clamp(2.65rem, 8vw, 5.7rem)/.97 var(--display); letter-spacing: -.065em; }
h1 em { color: var(--accent); font-style: normal; }
.intro { max-width: 43rem; color: var(--muted); font-size: clamp(1.02rem, 2.7vw, 1.2rem); line-height: 1.65; }
.gate { max-width: 46rem; margin-inline: auto; }
.gate-card { display: flex; align-items: center; gap: 1rem; margin-block: 2rem 1.25rem; padding: 1.1rem; border: 1px solid #57454d; border-radius: 1rem; background: #201c20; }
.gate-icon { color: var(--accent); font: 700 1rem var(--display); white-space: nowrap; }
.gate-card strong { font-size: 1.05rem; }
.gate-card p, .gate-note, .delivery-note p { margin: .35rem 0 0; color: var(--muted); line-height: 1.55; }
a:not(.brand) { text-underline-offset: 3px; }
.gate-card a { color: #ffb39e; font-weight: 700; }
.button { display: flex; justify-content: space-between; align-items: center; gap: 1rem; width: 100%; min-height: 3.5rem; margin-top: .7rem; padding: .9rem 1.1rem; border: 1px solid transparent; border-radius: .65rem; font: 700 1rem var(--body); text-align: left; text-decoration: none; cursor: pointer; }
.button span { font-size: 1.2rem; }
.button.primary { background: var(--accent); color: #1a1314; }
.button.primary:hover { background: #ffa18d; }
.button.secondary { border-color: #634b54; background: #221d21; color: var(--text); }
.gate-note { margin-top: 1rem; font-size: .85rem; }
.delivery-note { margin-top: 1.4rem; border-top: 1px solid var(--line); padding-top: 1rem; color: var(--muted); }
.delivery-note summary { color: #ffb39e; cursor: pointer; font-weight: 700; }
blockquote { margin: .8rem 0; padding-left: 1rem; border-left: 2px solid var(--accent); color: var(--text); }
.progress-row { display: grid; grid-template-columns: 1fr auto; gap: .55rem 1rem; max-width: 34rem; margin-top: 2rem; color: var(--muted); font-size: .9rem; }
.progress-row > span:nth-child(2) { color: var(--text); font-weight: 700; }
.progress { grid-column: 1 / -1; height: .45rem; overflow: hidden; border-radius: 1rem; background: #3a3338; }
.progress span { display: block; height: 100%; border-radius: inherit; background: var(--accent); transition: width .25s ease; }
.sections { display: grid; gap: .85rem; margin-top: 2rem; }
.result { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 1rem 1.5rem; margin-top: 1.2rem; padding: 1.3rem; border: 1px solid #60414a; border-radius: 1rem; background: #231d21; }
.result.good { border-color: #426556; background: #19241f; }
.result.warn { border-color: #76593d; background: #292219; }
.score { min-width: 5.6rem; }
.score > span { display: block; color: var(--muted); font-size: .65rem; font-weight: 800; letter-spacing: .12em; }
.score strong { display: block; color: var(--accent); font: 700 2.4rem var(--display); }
.good .score strong { color: #8fdbad; }
.warn .score strong { color: #ffc36c; }
.score small { font: 700 .8rem var(--body); }
.result h2, .insight h2 { margin: 0; font: 700 clamp(1.4rem, 4vw, 2rem)/1.15 var(--display); }
.result-copy p { margin: .4rem 0 0; color: var(--muted); line-height: 1.5; }
.reset { border: 0; background: transparent; color: #ffb39e; text-decoration: underline; text-underline-offset: 4px; cursor: pointer; }
.insight { margin-top: clamp(3rem, 9vw, 5.5rem); padding: clamp(1.2rem, 4vw, 2.2rem); border: 1px solid #5a444c; border-radius: 1.2rem; background: linear-gradient(135deg, #241d22, #1a181a); }
.insight h2 { margin-top: .7rem; font-size: clamp(2rem, 5.6vw, 3.5rem); letter-spacing: -.045em; }
.insight > p { max-width: 43rem; color: var(--muted); line-height: 1.7; }
.insight > p b { color: var(--text); }
.insight .button { max-width: 34rem; margin-top: 1.5rem; }
.course-note { margin-bottom: 0; font-size: .9rem; }
.page-footer { margin-top: 2rem; border-top: 1px solid var(--line); border-bottom: 0; color: var(--muted); }
@media (max-width: 650px) { .result { grid-template-columns: auto 1fr; } .reset { grid-column: 1 / -1; justify-self: start; padding: .4rem 0; } }
@media (max-width: 430px) { .page-footer { align-items: flex-start; flex-direction: column; } }
</style>
