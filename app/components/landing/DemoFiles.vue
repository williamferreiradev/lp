<script setup lang="ts">
defineProps<{ componentOnly: boolean }>()
</script>

<template>
  <div class="files">
    <p>ARQUIVOS</p>
    <ul>
      <li>Header.vue</li>
      <li>Hero.vue</li>
      <li :class="{ changed: componentOnly }">Footer.vue <span v-if="componentOnly" aria-label="alterado">M</span></li>
      <li :class="{ changed: !componentOnly }">global.css <span v-if="!componentOnly" aria-label="alterado">M</span></li>
    </ul>
  </div>
</template>

<style scoped>
.files { border: 1px solid var(--line); background: #111113; border-radius: 6px; min-width: 0; font: .875rem/1.5 var(--mono); }
p { color: var(--muted); padding: 9px 10px; border-bottom: 1px solid var(--line); }
ul { margin: 0; padding: 7px 0; list-style: none; color: #d0cdd0; }
li { padding: 4px 8px; display: flex; justify-content: space-between; gap: 2px; }
li.changed { color: #ffe3b0; background: #332719; }
span { color: #ffcf75; }
@media(max-width: 410px) { li { font-size: .79rem; } }
</style>
