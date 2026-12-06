<script setup lang="ts">
defineProps<{ componentOnly: boolean }>()
</script>

<template>
  <div class="preview">
    <p class="label">PRÉVIA DO SITE</p>
    <div class="sample" :class="{ global: !componentOnly }">
      <div class="mast">PROJETO EXEMPLO</div>
      <div class="mock-content">
        <strong>Seu novo site.</strong>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </div>
      <div class="footer">Rodapé</div>
    </div>
  </div>
</template>

<style scoped>
.preview { overflow: hidden; border: 1px solid var(--line); border-radius: 6px; background: #111113; }
.label { color: var(--muted); padding: 9px 10px; border-bottom: 1px solid var(--line); font: .875rem/1.5 var(--mono); }
.sample { margin: 8px; overflow: hidden; border: 1px solid #44434a; border-radius: 4px; background: #27272c; color: #f7f5f9; }
.sample.global { background: #f5cd41; color: #161208; border-color: #f5cd41; }
.mast { padding: 6px 8px; border-bottom: 1px solid #8886; font: 600 .72rem/1.4 var(--mono); }
.mock-content { min-height: 77px; padding: 9px; display: grid; align-content: center; gap: 5px; }
.mock-content strong { font: 700 clamp(1rem, 2vw, 1.2rem)/1.1 var(--display); }
.mock-content span { width: 70%; height: 4px; background: currentColor; opacity: .28; border-radius: 2px; }
.mock-content span:last-child { width: 44%; }
.footer { background: #f5cd41; color: #161208; padding: 4px 8px; border-top: 1px solid #77632d; font: 600 .875rem/1.4 var(--mono); }
</style>
