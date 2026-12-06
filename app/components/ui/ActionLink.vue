<script setup lang="ts">
withDefaults(defineProps<{ href: string; variant?: 'primary' | 'secondary'; external?: boolean }>(), {
  variant: 'primary',
})
</script>

<template>
  <a class="action" :class="variant" :href="href" :target="external ? '_blank' : undefined" :rel="external ? 'noopener noreferrer' : undefined"><slot /></a>
</template>

<style scoped>
.action { display: inline-flex; justify-content: center; align-items: center; min-height: 48px; padding: 11px 18px; border: 1px solid transparent; border-radius: 7px; font-size: .94rem; font-weight: 700; text-align: center; text-decoration: none; transition: background-color .2s, border-color .2s; }
.primary { background: var(--action); color: #fff; }
.primary:hover { background: #c8252b; }
.secondary { background: #19191c; border-color: #39393e; color: var(--text); }
.secondary:hover { background: #28282d; border-color: #77747a; }
</style>
