<script setup lang="ts">
const componentOnly = ref(true)
</script>

<template>
  <figure id="exemplo" class="demo" aria-labelledby="demo-title">
    <div class="toolbar">
      <span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>
      <figcaption id="demo-title">Mudança no rodapé</figcaption>
    </div>
    <div class="body">
      <div class="request"><code aria-hidden="true">&gt;_</code><span>“Mude a cor do rodapé para amarelo.”</span></div>
      <div class="modes" role="group" aria-label="Escopo da mudança">
        <button type="button" :aria-pressed="!componentOnly" @click="componentOnly = false">Estilo global</button>
        <button type="button" :aria-pressed="componentOnly" @click="componentOnly = true">Só o componente</button>
      </div>
      <div class="workspace">
        <LandingDemoFiles :component-only="componentOnly" />
        <LandingDemoPreview :component-only="componentOnly" />
      </div>
      <p class="result" aria-live="polite">
        <span :class="{ active: componentOnly }" aria-hidden="true">{{ componentOnly ? '✓' : '!' }}</span>
        {{ componentOnly ? 'A cor mudou só no rodapé.' : 'A regra global mudou a página inteira.' }}
      </p>
    </div>
  </figure>
</template>

<style scoped>
.demo { margin: 0; min-width: 0; overflow: hidden; border: 1px solid #4b363a; border-radius: 13px; background: #151518; box-shadow: 0 20px 80px #0008; }
.toolbar { position: relative; min-height: 46px; display: grid; place-items: center; padding-inline: 65px; border-bottom: 1px solid var(--line); background: #202023; color: #d0cdd0; font: 500 .875rem/1.3 var(--mono); text-align: center; }
.lights { position: absolute; left: 14px; display: flex; gap: 5px; }
.lights i { background: #626268; width: 7px; height: 7px; border-radius: 50%; }
.lights i:first-child { background: var(--accent); }
.body { padding: clamp(12px, 2vw, 20px); }
.request { display: flex; align-items: center; gap: 10px; padding: 10px 12px; min-height: 46px; border: 1px solid var(--line); border-radius: 6px; background: #0e0e10; color: #eee9eb; font: .875rem/1.4 var(--mono); }
.request code { color: var(--accent); }
.modes { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; margin-block: 12px; background: #0e0e10; border: 1px solid var(--line); border-radius: 8px; }
.modes button { cursor: pointer; min-height: 40px; padding: 4px 6px; color: var(--muted); background: transparent; border: 1px solid transparent; border-radius: 5px; font-size: .875rem; }
.modes button:hover { color: white; }
.modes button[aria-pressed=true] { color: #ffe4e4; background: #362025; border-color: #754149; }
.workspace { display: grid; grid-template-columns: .78fr 1.22fr; gap: 9px; }
.result { display: flex; align-items: center; gap: 8px; margin-top: 14px; color: #ded9db; font-size: .875rem; }
.result span { color: #ffd25c; font-weight: 700; width: 20px; text-align: center; border-radius: 4px; background: #342a19; }
.result span.active { color: #88e4b1; background: #1a3227; }
@media(max-width: 390px) { .workspace { grid-template-columns: 1fr; } }
</style>
