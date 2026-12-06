<script setup lang="ts">
import { direct } from '~/data/landing'
</script>

<template>
  <section id="mentoria" class="section" aria-labelledby="mentorship-title">
    <div class="wrap mentorship">
      <div>
        <UiSectionHeading id="mentorship-title" label="Mentoria com William Ferreira" title="Tire seu projeto da ideia com orientação." description="Traga o site, app ou automação que você quer construir. Converse comigo sobre a arquitetura, onde a IA entra e como organizar as próximas entregas." />
        <UiActionLink class="cta" :href="direct" external>Conversar sobre mentoria</UiActionLink>
        <p class="channel">Me conte no Instagram o que você quer construir e onde travou.</p>
      </div>
      <div class="topics">
        <h3>O que podemos trabalhar</h3>
        <ul>
          <li><strong>Arquitetura</strong><span>Dividir o projeto em partes que você consegue evoluir.</span></li>
          <li><strong>Fluxo com IA</strong><span>Dar contexto, delimitar mudanças e revisar o que foi gerado.</span></li>
          <li><strong>Próximas entregas</strong><span>Definir o que validar primeiro e o que precisa estar pronto para publicar.</span></li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mentorship { display: grid; grid-template-columns: 1.15fr .85fr; gap: clamp(20px, 6vw, 72px); align-items: center; padding: clamp(20px, 5vw, 56px); border: 1px solid #833842; border-radius: 13px; background: radial-gradient(ellipse at 0% 0%, #4e222b, transparent 77%), #1b161a; }
.cta { margin-top: 22px; }
.channel { margin-top: 10px; color: var(--muted); font-size: .875rem; }
.topics { padding: 20px; border: 1px solid #47343b; border-radius: 9px; background: #151316; }
h3 { font-size: 1.35rem; }
ul { padding: 0; margin: 13px 0 0; list-style: none; display: grid; gap: 10px; }
li { display: grid; gap: 2px; border-top: 1px solid #48333b; padding-top: 9px; }
li strong { color: #ff9197; }
li span { color: var(--muted); }
@media(max-width: 750px) { .mentorship { grid-template-columns: 1fr; } }
</style>
