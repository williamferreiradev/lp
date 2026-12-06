<script setup lang="ts">
import { instagram } from '~/data/landing'
</script>

<template>
  <section id="sobre" class="section" aria-labelledby="about-title">
    <div class="wrap layout">
      <div class="profile">
        <div class="monogram" aria-hidden="true">WF</div>
        <SiteBrand />
      </div>
      <div>
        <UiSectionHeading id="about-title" label="Quem ensina" title="Eu sou o William Ferreira." />
        <p>Sou arquiteto de sistemas inteligentes e criador da série Comandos Secretos do Claude. Trabalho com n8n, Supabase, WeWeb, GPTs e Claude construindo infraestrutura para IA e automações.</p>
        <p>No meu perfil, mostro situações reais de trabalho, como atendimento e qualificação de leads para uma imobiliária e a construção pública de um projeto para uma escola de música.</p>
        <a :href="instagram" target="_blank" rel="noopener noreferrer">Acompanhar no Instagram</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout { display: grid; grid-template-columns: .65fr 1fr; gap: clamp(22px, 6vw, 78px); align-items: center; }
.profile { min-height: 230px; display: grid; place-content: center; justify-items: center; gap: 12px; background: radial-gradient(ellipse at 50% 42%, #57242c, transparent 70%), #1b1518; border: 1px solid #4b363b; border-radius: 10px; }
.monogram { color: #ff6469; font: 700 clamp(3.5rem, 8vw, 6.2rem)/1 var(--display); letter-spacing: -.12em; padding-right: .12em; }
p { color: var(--muted); margin-top: 14px; }
a:not(.brand) { display: inline-block; margin-top: 13px; text-underline-offset: 4px; }
@media(max-width: 690px) { .layout { grid-template-columns: 1fr; } .profile { min-height: 155px; } }
</style>
