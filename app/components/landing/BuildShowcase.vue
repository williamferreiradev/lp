<script setup lang="ts">
import { buildSteps } from '~/data/build-showcase'

const last = buildSteps.length - 1
const active = ref(last)
const complete = ref(last)
const typed = ref(buildSteps[last]!.code.length)
const playing = ref(false)
const progress = computed(() => complete.value === last ? 'Prévia pronta' : buildSteps[active.value]!.label)
let timer: ReturnType<typeof setInterval> | undefined

function pause() {
  clearInterval(timer)
  playing.value = false
}

function tick() {
  const length = buildSteps[active.value]!.code.length

  if (typed.value < length) {
    typed.value = Math.min(typed.value + 3, length)
    return
  }

  if (complete.value < active.value) {
    complete.value = active.value
    if (active.value === last) pause()
    return
  }

  active.value += 1
  typed.value = 0
}

function play() {
  if (playing.value) return
  if (complete.value === last) {
    active.value = 0
    complete.value = -1
    typed.value = 0
  }
  playing.value = true
  timer = setInterval(tick, 58)
}

function selectFile(index: number) {
  pause()
  active.value = index
  typed.value = buildSteps[index]!.code.length
  complete.value = Math.max(index, complete.value)
}

onMounted(() => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) play()
})
onUnmounted(pause)
</script>

<template>
  <figure id="construcao" class="showcase" aria-labelledby="build-title">
    <div class="titlebar">
      <span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>
      <figcaption id="build-title">Data Impetus em construção</figcaption>
      <button type="button" class="play" @click="playing ? pause() : play()">{{ playing ? 'Pausar' : complete === last ? 'Repetir' : 'Continuar' }}</button>
    </div>
    <LandingBuildEditor :active="active" :complete="complete" :typed="typed" :playing="playing" @select="selectFile" />
    <LandingBuildPreview :complete="complete" />
    <div class="status">
      <span class="indicator" :class="{ ready: complete === last }" aria-hidden="true"></span>
      <span aria-live="polite">{{ progress }}</span>
      <span class="count">{{ complete + 1 }} / {{ buildSteps.length }} componentes</span>
    </div>
  </figure>
</template>

<style scoped>
.showcase { margin: 0; min-width: 0; border: 1px solid #534148; border-radius: 15px; overflow: hidden; background: #151517; box-shadow: 0 26px 75px #0009, 0 0 50px #ff4d4d12; }
.titlebar { display: grid; grid-template-columns: auto 1fr auto; gap: 12px; align-items: center; padding: 8px 12px; border-bottom: 1px solid var(--line); background: #232025; min-height: 49px; }
figcaption { color: #ede7eb; font: 500 .875rem/1.25 var(--mono); }
.lights { display: flex; gap: 5px; }
.lights i { width: 7px; height: 7px; background: #797179; border-radius: 50%; }
.lights i:first-child { background: var(--accent); }
.play { background: #32232a; border: 1px solid #694851; color: #fff2f3; border-radius: 5px; cursor: pointer; padding: 4px 9px; min-height: 32px; font-size: .875rem; }
.play:hover { background: #55323e; }
.status { display: flex; gap: 8px; align-items: center; padding: 9px 12px; font: 500 .875rem/1.3 var(--mono); color: #dbd2d9; }
.indicator { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }
.indicator.ready { background: #8ee3b2; }
.count { margin-left: auto; color: var(--muted); text-align: right; }
@media(max-width: 500px) { .lights { display: none; } .titlebar { grid-template-columns: 1fr auto; } }
</style>
