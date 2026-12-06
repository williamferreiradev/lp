<script setup lang="ts">
import { direct } from '~/data/landing'
</script>

<template>
  <section id="contato" class="section close" aria-labelledby="closing-title">
    <div class="wrap inner">
      <UiSectionHeading id="closing-title" title="Me conta o que você quer tirar do papel." description="Como funciona sua operação hoje? Onde você perde mais tempo ou oportunidade? A partir daí, a gente conversa sobre a primeira entrega que faz sentido para o seu negócio." />
      <div class="actions">
        <UiActionLink :href="direct" external>Quero conversar com o Will</UiActionLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.close { background: radial-gradient(ellipse at 75% 100%, #492026, transparent 70%), #171317; }
.inner { display: flex; justify-content: space-between; align-items: center; gap: 22px; flex-wrap: wrap; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
