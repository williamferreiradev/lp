<script setup lang="ts">
useSeoMeta({
  title: 'Mentoria, curso e skills de IA | Data Impetus',
  description: 'Construa sites, apps e sistemas com IA. Mentoria com William Ferreira, curso de componentização extrema e skills para seu fluxo de trabalho.',
  ogTitle: 'Construa projetos com IA | Data Impetus',
  ogDescription: 'Do projeto à produção com William Ferreira. Conheça a mentoria, o curso e as skills da Data Impetus.',
  ogType: 'website',
})
</script>

<template>
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <SiteHeader />
  <main id="conteudo">
    <LandingProof />
    <LandingMentorship />
    <LandingCourse />
    <LandingSkills />
    <LandingProblem />
    <LandingMethod />
    <LandingOffers />
    <LandingResources />
    <LandingAbout />
    <LandingFaq />
    <LandingClosing />
  </main>
  <SiteFooter />
</template>
