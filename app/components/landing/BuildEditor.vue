<script setup lang="ts">
import { buildSteps } from '~/data/build-showcase'

const props = defineProps<{ active: number; complete: number; typed: number; playing: boolean }>()
defineEmits<{ select: [index: number] }>()
const lines = computed(() => buildSteps[props.active]!.code.slice(0, props.typed).split('\n'))
</script>

<template>
  <div class="editor">
    <div class="files" role="group" aria-label="Arquivos da demonstração">
      <button v-for="(step, index) in buildSteps" :key="step.file" type="button" :aria-pressed="active === index" @click="$emit('select', index)">
        <span aria-hidden="true">{{ index <= complete ? '✓' : '◇' }}</span>{{ step.file }}
      </button>
    </div>
    <div class="code" :aria-label="'Código de ' + buildSteps[active]!.file">
      <pre><code><span v-for="(line, index) in lines" :key="index" class="line"><span class="number" aria-hidden="true">{{ index + 1 }}</span><span>{{ line }}</span><i v-if="playing && index === lines.length - 1" aria-hidden="true"></i></span></code></pre>
    </div>
  </div>
</template>

<style scoped>
.editor { display: grid; grid-template-columns: auto minmax(0, 1fr); min-height: 135px; background: #111114; }
.files { display: flex; flex-direction: column; gap: 3px; padding: 8px; border-right: 1px solid var(--line); }
button { display: flex; align-items: center; gap: 6px; color: #d2ccd0; background: transparent; border: 1px solid transparent; border-radius: 4px; text-align: left; min-height: 34px; padding: 4px 6px; cursor: pointer; font: 500 .875rem/1.2 var(--mono); white-space: nowrap; }
button:hover, button[aria-pressed=true] { color: #fff; background: #342229; border-color: #64424c; }
button span { color: #ff8389; }
.code { min-width: 0; overflow-x: auto; padding: 8px 5px; }
pre { margin: 0; font: .875rem/1.6 var(--mono); }
.line { display: flex; min-height: 1.6em; color: #f4a8ae; }
.line:nth-child(2n) { color: #f4d0a1; }
.number { color: #aaa2ab; padding-inline: 8px; min-width: 28px; user-select: none; }
i { display: inline-block; width: 7px; height: 1.2em; margin-top: .22em; background: #ff555d; animation: blink .7s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
@media(max-width: 530px) {
  .editor { grid-template-columns: 1fr; }
  .files { flex-direction: row; flex-wrap: wrap; border-right: 0; border-bottom: 1px solid var(--line); }
  .code { min-height: 129px; }
}
@media(prefers-reduced-motion: reduce) { i { animation: none; } }
</style>
