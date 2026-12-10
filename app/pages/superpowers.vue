<script setup lang="ts">
import { networkingGroupUrl } from '~/data/landing'
import { installCommand, repositoryUrl, superpowersSkills } from '~/data/superpowers'

const title = '5 skills grátis do Claude Code'

useSeoMeta({
  title: `${title} | William Ferreira`,
  description: 'Conheça cinco skills do plugin Superpowers e copie o comando de instalação no Claude Code.',
})
</script>

<template>
  <div class="superpowers-page">
    <div class="inner">
      <header class="site-return">
        <span>William Ferreira</span>
        <NuxtLink to="/">Voltar ao site</NuxtLink>
      </header>

      <main>
        <h1>{{ title }}</h1>
        <p class="intro">Plugin Superpowers, grátis, do Jesse Vincent. São 15 skills no total, mais de 1 milhão de instalações.</p>

        <section class="installation" aria-labelledby="superpowers-install-label">
          <PromptCopyField
            id="superpowers-install"
            label="Comando de instalação"
            :text="installCommand"
            action="Copiar comando"
            :rows="2"
            success-message="Comando copiado. Cole no Claude Code."
            primary
          />
        </section>

        <ol class="skills">
          <li v-for="skill in superpowersSkills" :key="skill.name">
            <h2><code>{{ skill.name }}</code></h2>
            <p>{{ skill.description }}</p>
          </li>
        </ol>

        <aside class="notice"><strong>Aviso:</strong> elas ativam sozinhas por contexto, não precisa chamar pelo nome.</aside>
        <p class="repository"><a :href="repositoryUrl" target="_blank" rel="noopener noreferrer">github.com/obra/superpowers</a></p>
        <UiActionLink class="community" :href="networkingGroupUrl" external>Entrar no grupo do WhatsApp</UiActionLink>
      </main>
    </div>
  </div>
</template>

<style scoped>
.superpowers-page { --text: #fcf6ef; --muted: #d0c5cb; min-height: 100vh; background: radial-gradient(ellipse at 25% 6%, #351c22, transparent 31rem), #171618; color: var(--text); }
.inner { width: min(47rem, calc(100% - 2rem)); margin-inline: auto; }
.site-return { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: .5rem 1rem; padding-block: 1.35rem; border-bottom: 1px solid #4b3a40; font-weight: 700; }
.site-return a, .repository a { color: #ffb39e; text-underline-offset: 4px; overflow-wrap: anywhere; }
main { padding-block: clamp(2rem, 7vw, 4.6rem) 3.5rem; }
h1 { max-width: 15ch; font: 700 clamp(2.6rem, 8.5vw, 5.6rem)/1 var(--display); letter-spacing: -.065em; }
.intro { margin-block: 1rem 1.6rem; color: var(--muted); font-size: clamp(1rem, 2.8vw, 1.18rem); }
.installation { border: 1px solid #63454b; border-radius: 1rem; background: #251d21; }
.installation :deep(textarea) { font-family: ui-monospace, monospace; }
.skills { display: grid; gap: .7rem; margin-block: 2rem; padding-inline-start: 1.65rem; }
.skills li { padding: .9rem 1rem; border: 1px solid #4b3a40; border-radius: .7rem; background: #201b1f; }
.skills li::marker { color: #ffb39e; font-weight: 700; }
.skills h2 { margin-bottom: .35rem; font-size: clamp(1rem, 3vw, 1.15rem); overflow-wrap: anywhere; }
.skills p { color: var(--muted); }
.notice { padding-inline-start: 1rem; border-inline-start: 2px solid #ff8b77; color: var(--muted); }
.repository { margin-block: 1rem 1.5rem; }
.community { background: #18734b; }
.community:hover { background: #115e3c; }
</style>
