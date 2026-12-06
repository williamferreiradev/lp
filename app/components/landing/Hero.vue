<template>
  <section class="hero" aria-labelledby="hero-heading">
    <div class="wrap grid">
      <div class="copy">
        <p class="eyebrow"><span aria-hidden="true"></span> CURSO PARA DEVS</p>
        <h1 id="hero-heading">Crie sistemas com IA que você consegue mudar <em>sem refazer tudo.</em></h1>
        <p class="intro">Aprenda <strong>componentização extrema</strong> para construir sites, apps e sistemas com IA. Organize o código em partes claras e saiba o que pedir, o que revisar e como desfazer uma mudança.</p>
        <div class="buttons">
          <UiActionLink href="#curso">Conhecer o curso</UiActionLink>
          <UiActionLink href="#exemplo" variant="secondary">Ver a demonstração</UiActionLink>
        </div>
        <p class="byline">Com William Ferreira <span>·</span> Data Impetus</p>
      </div>
      <LandingDemo />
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
.buttons { display: flex; flex-wrap: wrap; gap: 10px; margin-block: 26px 18px; }
.byline { color: var(--muted); font-size: .875rem; }
.byline span { color: var(--accent); padding-inline: 5px; }
@media (max-width: 880px) { .grid { grid-template-columns: 1fr; } h1 { max-width: 16ch; } }
</style>
