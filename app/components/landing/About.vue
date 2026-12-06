<script setup lang="ts">
import { direct } from '~/data/landing'
</script>

<template>
  <section id="sobre" class="section" aria-labelledby="about-title">
    <div class="wrap">
      <div class="layout">
        <div class="copy">
          <UiSectionHeading id="about-title" label="Quem está por trás da Data Impetus" title="Quem desenha o sistema também coloca a mão no código." />
          <p>Sou William Ferreira, arquiteto de sistemas inteligentes e criador da série <strong>Comandos Secretos do Claude</strong>. Meu trabalho começa com uma pergunta: o que precisa acontecer no seu negócio depois que alguém demonstra interesse?</p>
          <p>A partir daí, desenho o processo e construo as partes que fazem ele funcionar. Um site pode receber o contato, a IA pode qualificar o interesse e o CRM entrega à equipe o contexto para seguir a conversa. Cada etapa tem uma função clara e pode evoluir com o negócio.</p>
          <p class="stack">Claude Code · n8n · Supabase · WeWeb</p>
          <UiActionLink :href="direct" external>Falar comigo no Direct</UiActionLink>
        </div>
        <LandingPortrait />
      </div>
      <article class="case" aria-labelledby="case-title">
        <div>
          <span class="label">CASO DE USO · IMOBILIÁRIA</span>
          <h3 id="case-title">Do primeiro contato ao acompanhamento</h3>
          <p>Uma automação que conecta o atendimento à rotina comercial.</p>
        </div>
        <ol>
          <li>O lead chega e recebe uma resposta.</li>
          <li>A IA qualifica o interesse.</li>
          <li>O contato e o contexto entram no CRM.</li>
          <li>A oportunidade segue para follow-up.</li>
        </ol>
      </article>
    </div>
  </section>
</template>

<style scoped>
.layout { display: grid; grid-template-columns: 1.1fr .9fr; gap: clamp(22px, 6vw, 78px); align-items: center; }
.case { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(12px, 4vw, 54px); align-items: center; margin-top: clamp(24px, 5vw, 56px); padding: clamp(18px, 4vw, 38px); background: radial-gradient(ellipse at 0% 0%, #4a222b, transparent 80%), #1b1518; border: 1px solid #6b3d46; border-radius: 10px; }
.label { display: block; margin-bottom: 12px; color: #ff9ca0; font: 500 .875rem/1.4 var(--mono); }
h3 { font-size: clamp(1.4rem, 2.6vw, 2rem); }
ol { margin: 0; padding-left: 23px; }
li { padding: 6px 0 6px 4px; }
li::marker { color: #ff9ca0; font-family: var(--mono); }
p { color: var(--muted); margin-top: 14px; }
.copy strong { color: var(--text); }
.stack { margin-bottom: 18px; color: #ffadb2; font: 500 .875rem/1.5 var(--mono); }
@media(max-width: 740px) { .layout, .case { grid-template-columns: 1fr; } }
</style>
