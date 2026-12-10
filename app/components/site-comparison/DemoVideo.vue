<script setup lang="ts">
const props = defineProps<{ id: string; model: string }>()
const videoPath = computed(() => `/videos/site/${props.id}`)
</script>

<template>
  <article class="demo">
    <h3 :id="`demo-${id}`">{{ model }}</h3>
    <video controls playsinline preload="none" :poster="`${videoPath}.webp`" :aria-labelledby="`demo-${id}`">
      <source :src="`${videoPath}.mp4`" type="video/mp4">
      Seu navegador não conseguiu reproduzir este vídeo. <a :href="`${videoPath}.mp4`">Abrir a gravação</a>.
    </video>
  </article>
</template>

<style scoped>
.demo { min-width: 0; overflow: hidden; border: 1px solid #344158; border-radius: .9rem; background: #101723; }
h3 { padding: 1rem; font-size: clamp(1.15rem, 4vw, 1.5rem); }
video { display: block; width: 100%; aspect-ratio: 2 / 1; background: #070a0f; object-fit: contain; }
</style>
