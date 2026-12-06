<script setup lang="ts">
const stages = [
  { title: 'Site', status: 'Pedido de demonstração recebido.' },
  { title: 'Qualificação', status: 'Interesse identificado: automação de atendimento.' },
  { title: 'CRM', status: 'Oportunidade adicionada ao CRM de demonstração.' },
  { title: 'Follow-up', status: 'Próximo contato planejado no fluxo de demonstração.' },
]

const current = ref(-1)
const running = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

function stop() {
  clearInterval(timer)
  running.value = false
}

function simulate() {
  if (running.value) return
  current.value = 0
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    current.value = stages.length - 1
    return
  }

  running.value = true
  timer = setInterval(() => {
    current.value += 1
    if (current.value === stages.length - 1) stop()
  }, 470)
}

onUnmounted(stop)
</script>

<template>
  <div class="simulation">
    <form class="request" @submit.prevent="simulate">
      <div class="input-wrap">
        <label for="demo-request">Pedido de exemplo</label>
        <input id="demo-request" value="Quero automatizar o atendimento" readonly />
      </div>
      <button type="submit" :aria-disabled="running">{{ running ? 'Simulando…' : 'Simular novo lead' }}</button>
    </form>
    <ol class="steps" aria-label="Etapas do fluxo comercial">
      <li v-for="(stage, index) in stages" :key="stage.title" :class="{ done: index <= current }" :aria-current="index === current ? 'step' : undefined">
        <span aria-hidden="true">{{ index <= current ? '✓' : '·' }}</span> {{ stage.title }}
      </li>
    </ol>
    <p class="status" role="status">{{ stages[current]?.status ?? 'Simulação com dados fictícios.' }}</p>
  </div>
</template>

<style scoped>
.simulation { padding: 8px; border: 1px solid #69424b; border-radius: 7px; background: #171417; }
.request { display: flex; align-items: end; gap: 7px; }
.input-wrap { min-width: 0; flex: 1; }
label { display: block; color: #dfcbd2; font-size: .875rem; }
input { width: 100%; min-height: 35px; padding: 5px 7px; color: var(--text); background: #241d24; border: 1px solid #684750; border-radius: 4px; font-size: .875rem; }
button { min-height: 35px; padding: 5px 8px; border: 1px solid #ab454e; border-radius: 4px; color: white; background: #a92e39; font-size: .875rem; font-weight: 700; cursor: pointer; }
button:hover { background: #c3333f; }
button[aria-disabled=true] { cursor: wait; }
.steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; list-style: none; padding: 0; margin: 8px 0 4px; }
li { display: flex; align-items: center; justify-content: center; gap: 3px; min-height: 30px; padding: 2px 3px; color: #c8b6bf; text-align: center; background: #271e26; border: 1px solid #59414a; border-radius: 4px; font-size: .875rem; overflow-wrap: anywhere; transition: background .25s, color .25s; }
li.done { color: #b2f5cc; background: #183027; border-color: #3e775b; }
.status { min-height: 2.8em; color: var(--muted); font-size: .875rem; line-height: 1.35; }
@media(max-width: 430px) { .request { align-items: stretch; flex-direction: column; } .steps { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media(prefers-reduced-motion: reduce) { li { transition: none; } }
</style>
