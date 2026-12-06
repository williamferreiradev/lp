<script setup lang="ts">
defineProps<{ complete: number }>()
</script>

<template>
  <div class="frame">
    <p class="address"><span aria-hidden="true">◈</span> Preview · Data Impetus</p>
    <div class="page">
      <div class="preview-nav">
        <span v-if="complete >= 0" class="arrival brand">DATA<strong>IMPETUS</strong></span>
        <span v-if="complete >= 0" class="arrival nav-label">Sites e sistemas com IA</span>
      </div>
      <div class="mini-hero">
        <div v-if="complete >= 1" class="arrival headline">
          <p>COM WILLIAM FERREIRA</p>
          <strong>Construa <em>com IA.</em></strong>
        </div>
        <div v-else class="pending" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="shapes" aria-hidden="true"><i></i><i></i><i></i></div>
      </div>
      <div class="mini-offers">
        <div v-if="complete >= 2" class="arrival links">
          <a href="#mentoria">Mentoria</a>
          <a href="#curso">Curso</a>
          <a href="#skills">Skills</a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.frame { margin: 0 9px; overflow: hidden; border: 1px solid #4a3841; border-radius: 8px; background: #1f1b20; }
.address { padding: 6px 11px; color: #d9cbd5; font: .875rem/1.3 var(--mono); border-bottom: 1px solid #47343e; }
.address span { color: var(--accent); }
.page { background: radial-gradient(ellipse at 85% 20%, #69282f, transparent 67%), #191419; }
.preview-nav { display: flex; justify-content: space-between; gap: 6px; align-items: center; min-height: 37px; padding: 5px 12px; background: #1010138c; border-bottom: 1px solid #51333b; }
.brand { font: 700 .875rem/1 var(--display); }
.brand strong { color: var(--accent); }
.nav-label { color: #d3c0c6; font-size: .875rem; }
.mini-hero { position: relative; display: flex; align-items: center; min-height: 115px; padding: 14px 12px; isolation: isolate; overflow: hidden; }
.headline { position: relative; z-index: 1; }
.headline p { color: #ff9c9f; font: 500 .875rem/1.3 var(--mono); margin-bottom: 5px; }
.headline strong { display: block; color: white; font: 700 clamp(1.29rem, 3vw, 2.4rem)/1 var(--display); letter-spacing: -.05em; }
em { color: #ff767a; font-style: normal; }
.shapes { position: absolute; width: 96px; height: 78px; right: 17px; top: 18px; transform: rotate(-13deg); }
.shapes i { position: absolute; display: block; width: 64px; aspect-ratio: 1; right: 0; border: 1px solid #f96a7577; border-radius: 12px; background: #f24c531c; }
.shapes i:nth-child(2) { right: 13px; top: 6px; }
.shapes i:nth-child(3) { right: 26px; top: 12px; box-shadow: 0 0 20px #ff545b50; }
.pending { display: grid; gap: 8px; width: 54%; opacity: .65; }
.pending i { height: 9px; border-radius: 4px; background: #66424a; }
.pending i:nth-child(2) { width: 80%; }
.pending i:nth-child(3) { width: 66%; }
.mini-offers { min-height: 46px; padding: 0 9px 9px; }
.links { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.links a { display: grid; place-items: center; min-height: 36px; text-decoration: none; color: #ffecf0; background: #46262f; border: 1px solid #864754; border-radius: 5px; font-size: .875rem; }
.links a:hover { background: #723b48; }
.arrival { animation: assemble .38s ease-out both; }
@keyframes assemble { from { opacity: 0; transform: translateY(7px); } to { opacity: 1; transform: translateY(0); } }
@media(prefers-reduced-motion: reduce) { .arrival { animation: none; } }
</style>
