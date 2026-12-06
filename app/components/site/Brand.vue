<template>
  <a class="brand" href="#inicio">
    <span class="symbol" aria-hidden="true"></span>
    <span>DATA<span class="wordmark">IMPETUS</span></span>
  </a>
</template>

<style scoped>
.brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; font: 700 1.02rem/1 var(--display); letter-spacing: .02em; white-space: nowrap; }
.wordmark { color: var(--accent); }
.symbol { width: 29px; height: 29px; border-radius: 6px; background: var(--action); display: grid; place-items: center; }
.symbol::after { content: ''; width: 13px; height: 16px; background: white; clip-path: polygon(45% 0, 100% 0, 68% 39%, 100% 39%, 26% 100%, 42% 56%, 0 56%); }
</style>
