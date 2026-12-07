<script setup lang="ts">
defineProps<{
  title: string
  subtitle: string
  items: readonly string[]
  offset: number
  answers: boolean[]
}>()

const emit = defineEmits<{ toggle: [index: number] }>()
</script>

<template>
  <section class="section">
    <header>
      <span>{{ title }}</span>
      <p>{{ subtitle }}</p>
    </header>
    <label v-for="(item, index) in items" :key="item" class="item" :class="{ checked: answers[offset + index] }">
      <input
        type="checkbox"
        :checked="answers[offset + index]"
        :aria-label="`Sim: ${item}`"
        @change="emit('toggle', offset + index)"
      >
      <span class="box" aria-hidden="true">{{ answers[offset + index] ? '✓' : '' }}</span>
      <span class="number">{{ offset + index + 1 }}.</span>
      <span class="question">{{ item }}</span>
    </label>
  </section>
</template>

<style scoped>
.section { padding: 1.1rem; border: 1px solid #3b3438; border-radius: 1rem; background: #1d1a1d; }
header { display: flex; align-items: baseline; justify-content: space-between; gap: .5rem 1rem; flex-wrap: wrap; margin-bottom: .7rem; }
header span { color: #ff9e89; font: 700 1.2rem var(--display); }
header p { margin: 0; color: #a99da2; font-size: .85rem; }
.item { display: flex; align-items: flex-start; gap: .65rem; padding: .8rem .25rem; border-top: 1px solid #342d31; cursor: pointer; }
.item input { position: absolute; width: 1px; height: 1px; opacity: 0; }
.box { flex: 0 0 1.35rem; width: 1.35rem; height: 1.35rem; display: grid; place-items: center; border: 1px solid #806d75; border-radius: .35rem; color: #161416; font-weight: 900; }
.item.checked .box { border-color: #ff8b75; background: #ff8b75; }
.item:focus-within .box { outline: 2px solid #ffe4dc; outline-offset: 3px; }
.number { color: #9d9096; font-variant-numeric: tabular-nums; }
.question { line-height: 1.45; }
.item.checked .question { color: #c1b8bc; }
@media (max-width: 520px) { .section { padding: .85rem; } }
</style>
