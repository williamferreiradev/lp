<script setup lang="ts">
const props = withDefaults(defineProps<{
  id: string
  label: string
  text: string
  action: string
  primary?: boolean
  rows?: number
  successMessage?: string
}>(), {
  rows: 10,
  successMessage: 'Prompt copiado. Agora é só colar na sua IA.',
})
const field = ref<HTMLTextAreaElement>()
const copied = ref(false)
const status = ref('')

async function copy(event: MouseEvent) {
  const button = event.currentTarget as HTMLButtonElement
  copied.value = false

  try {
    await navigator.clipboard.writeText(props.text)
    copied.value = true
  } catch {
    field.value?.focus()
    field.value?.select()
    try {
      copied.value = document.execCommand('copy')
    } catch {
      copied.value = false
    }
    if (copied.value) button.focus()
  }

  status.value = copied.value
    ? props.successMessage
    : 'Texto selecionado. Use a opção Copiar do seu dispositivo.'
}
</script>

<template>
  <div class="toolbar">
    <component :is="primary ? 'h2' : 'div'" :id="id + '-label'" class="label">{{ label }}</component>
    <div class="actions">
      <button type="button" @click="copy">{{ copied ? 'Copiado!' : action }}</button>
      <slot name="actions" />
    </div>
  </div>
  <textarea :id="id" ref="field" :value="text" :rows="rows" readonly spellcheck="false" :aria-labelledby="id + '-label'" />
  <p class="status" role="status">{{ status }}</p>
</template>

<style scoped>
.toolbar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: .7rem; padding: .85rem 1rem; }
.label { font: 700 clamp(1.05rem, 3.6vw, 1.42rem)/1.2 var(--display); }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem; }
button { min-height: 44px; padding: .5rem .85rem; border: 1px solid transparent; border-radius: .6rem; background: #ff8b77; color: #251513; cursor: pointer; font-weight: 700; }
button:hover { background: #ffa894; }
textarea { display: block; width: calc(100% - 2rem); margin: 0 1rem 1rem; padding: .8rem .9rem; border: 1px solid #574851; border-radius: .65rem; resize: vertical; background: #171618; color: var(--text); font: 1rem/1.55 var(--body); scrollbar-color: #84717c #242126; }
.status { color: #a5e8bb; }
.status:not(:empty) { margin: -.35rem 1rem .85rem; }
</style>
