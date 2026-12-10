<template>
  <section aria-labelledby="criar">
    <h2 id="criar">Como criar seu perfil no Claude</h2>
    <p>Entre em <a href="https://claude.ai/" target="_blank" rel="noopener noreferrer">claude.ai</a> com a conta em que você quer guardar seu @.</p>
    <ol>
      <li>Clique no seu nome ou nas suas iniciais no canto inferior esquerdo.</li>
      <li>Selecione <strong>Criar perfil no Claude</strong> (<span lang="en">Create Claude profile</span>).</li>
      <li>Confira se o e-mail exibido é o da conta certa.</li>
      <li>Em <strong>Nome de usuário</strong> (<span lang="en">Username</span>), digite o @ que quer reservar.</li>
      <li>Se quiser, adicione seu nome, uma bio e links.</li>
      <li>Se a opção estiver disponível e você quiser publicar o perfil agora, ative <strong>Perfil público</strong> (<span lang="en">Public profile</span>).</li>
      <li>Leia e aceite os termos para continuar.</li>
    </ol>
    <p class="note"><strong>Escolha com calma:</strong> depois de confirmar, você não pode trocar, vender ou transferir o @. Cada conta tem um único nome de usuário. Ter um @ também não verifica sua identidade.</p>
  </section>
</template>

<style scoped>
h2 { font-size: clamp(1.55rem, 5vw, 2.15rem); letter-spacing: -.035em; }
p { margin-top: .7rem; color: var(--muted); }
a { color: #ffb39e; text-underline-offset: 4px; }
ol { display: grid; gap: .6rem; padding-inline-start: 1.6rem; }
li { padding-inline-start: .25rem; }
li::marker { color: #ffb39e; font-weight: 700; }
.note { padding: .85rem 1rem; border-left: 3px solid #ff8b77; background: #251d21; }
strong { color: var(--text); }
</style>
