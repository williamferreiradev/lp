<script setup lang="ts">
import { direct } from '~/data/landing'
</script>

<template>
  <section class="other" aria-labelledby="offers-title">
    <div class="wrap">
      <UiSectionHeading id="offers-title" title="Outras formas de trabalhar com IA" />
      <div class="offers">
        <LandingOfferCard title="Consultoria Data Impetus" audience="Para empresas" description="Mapeie processos e implemente automações de atendimento, qualificação de leads e CRM com critérios de revisão definidos pela sua equipe." action="Conversar sobre consultoria" :href="direct" />
        <LandingOfferCard title="Edita com IA" audience="Para criadores" description="Da ideia ao corte final. Use IA para roteiro, edição e legendas com controle sobre o ritmo e a narrativa." action="Consultar o curso de edição" :href="direct" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.other { padding-bottom: clamp(62px, 8vw, 104px); }
.offers { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 26px; }
@media(max-width: 690px) { .offers { grid-template-columns: 1fr; } }
</style>
