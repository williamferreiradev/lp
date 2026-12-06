<template>
  <section class="hero" aria-labelledby="hero-heading">
    <LandingHeroBackdrop />
    <div class="wrap grid">
      <div class="copy">
        <p class="eyebrow"><span aria-hidden="true"></span> COM WILLIAM FERREIRA</p>
        <h1 id="hero-heading">Construa projetos com IA, <em>da ideia à produção.</em></h1>
        <p class="intro">Traga seu projeto para a <strong>mentoria</strong>, aprenda componentização extrema no <strong>curso</strong> ou use <strong>skills</strong> para orientar a IA nas tarefas que você repete.</p>
        <div class="buttons">
          <UiActionLink href="#mentoria">Conhecer a mentoria</UiActionLink>
          <UiActionLink href="#curso" variant="secondary">Ver o curso</UiActionLink>
          <UiActionLink href="#skills" variant="secondary">Explorar skills</UiActionLink>
        </div>
      </div>
      <LandingBuildShowcase />
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; padding-block: clamp(55px, 7vw, 105px); background: radial-gradient(ellipse at 85% 38%, #321619 0%, transparent 52%), #111113; }
.hero::before { position: absolute; inset: 0; content: ''; pointer-events: none; background-image: linear-gradient(#ffffff07 1px, transparent 1px), linear-gradient(90deg, #ffffff07 1px, transparent 1px); background-size: 40px 40px; mask-image: linear-gradient(95deg, transparent 20%, black 100%); }
.grid { position: relative; display: grid; grid-template-columns: 1.02fr 1fr; gap: clamp(28px, 5vw, 72px); align-items: center; }
.eyebrow { color: var(--accent); font: 600 .875rem/1.4 var(--mono); letter-spacing: .07em; margin-bottom: 18px; display: flex; align-items: center; gap: 9px; }
.eyebrow span { width: 15px; height: 2px; background: var(--accent); }
h1 { font-size: clamp(2.6rem, 5.3vw, 5rem); line-height: 1.02; letter-spacing: -.061em; max-width: 12ch; }
em { color: var(--accent); font-style: normal; }
.intro { color: var(--muted); margin-top: 22px; max-width: 48ch; font-size: clamp(1rem, 1.5vw, 1.125rem); }
strong { color: var(--text); }
.buttons { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 26px; }
@media (max-width: 880px) { .grid { grid-template-columns: 1fr; } h1 { max-width: 16ch; } }
</style>
