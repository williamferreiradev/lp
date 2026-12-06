<template>
  <section class="section close" aria-labelledby="closing-title">
    <div class="wrap inner">
      <UiSectionHeading id="closing-title" title="O que você quer construir com IA?" description="Comece com o projeto que você já tem em mente." />
      <div class="actions">
        <UiActionLink href="#mentoria">Conhecer a mentoria</UiActionLink>
        <UiActionLink href="#curso" variant="secondary">Ver o curso</UiActionLink>
        <UiActionLink href="#skills" variant="secondary">Explorar skills</UiActionLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.close { background: radial-gradient(ellipse at 75% 100%, #492026, transparent 70%), #171317; }
.inner { display: flex; justify-content: space-between; align-items: center; gap: 22px; flex-wrap: wrap; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
