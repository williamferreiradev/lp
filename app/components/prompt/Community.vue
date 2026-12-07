<template>
  <section class="community" aria-labelledby="community-title">
    <div>
      <h2 id="community-title">Comunidade no WhatsApp</h2>
      <p>Acompanhe novos prompts e bastidores de produção com IA pelo canal.</p>
    </div>
    <a class="join" href="https://whatsapp.com/channel/0029Vb8GpI6Id7nQzvFGeV45">Entrar na comunidade</a>
  </section>
</template>

<style scoped>
.community { margin-block: 1rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; border: 1px solid #4a765e; border-radius: 1rem; padding: 1rem; background: #192a20; }
h2 { font-size: clamp(1.05rem, 3.6vw, 1.42rem); }
p { color: #c7d9cc; margin-top: .35rem; }
.join { flex: none; display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: .5rem .85rem; border-radius: .6rem; color: #102519; background: #a0e9b4; font-weight: 700; text-align: center; text-decoration: none; }
.join:hover { background: #bff5cd; }
@media (max-width: 37rem) { .community { align-items: stretch; flex-direction: column; } }
</style>
