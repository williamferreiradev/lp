<script setup lang="ts">
import { direct } from '~/data/landing'
import { offerGroups } from '~/data/offers'
</script>

<template>
  <section id="ofertas" class="section catalog" aria-labelledby="offers-title">
    <div class="wrap">
      <UiSectionHeading id="offers-title" title="O que você quer colocar pra funcionar?" description="Da estratégia à entrega, encontre a solução para o próximo passo do seu negócio." />
      <section v-for="group in offerGroups" :key="group.id" class="group" :aria-labelledby="group.id">
        <h3 :id="group.id">{{ group.title }}</h3>
        <div class="offers">
          <LandingOfferCard v-for="offer in group.items" :key="offer.title" v-bind="offer" :href="direct" />
        </div>
      </section>
    </div>
  </section>
</template>

<style scoped>
.catalog { background: #141416; border-block: 1px solid var(--line); }
.group { margin-top: clamp(27px, 4vw, 47px); }
.group h3 { margin-bottom: 13px; color: #f3c7ca; font-size: clamp(1.2rem, 2.5vw, 1.65rem); }
.offers { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 13px; }
</style>
