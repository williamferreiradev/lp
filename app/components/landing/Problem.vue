<template>
  <section class="section" aria-labelledby="problem-title">
    <div class="wrap grid">
      <UiSectionHeading id="problem-title" label="O problema" title="Era só o rodapé." description="Uma mudança de cor vira retrabalho quando o código do site inteiro divide o mesmo espaço. Você pede para desfazer e precisa descobrir quais outras partes foram alteradas junto." />
      <div class="examples">
        <article>
          <p class="marker">Escopo global</p>
          <p>Uma regra de cor compartilhada muda a página toda. Para corrigir o rodapé, você ainda precisa checar onde mais a regra é usada.</p>
        </article>
        <article>
          <p class="marker">Escopo do componente</p>
          <p>O rodapé tem seu próprio arquivo e estilo local. Você aponta a IA para esse componente, confere o diff e testa a mudança.</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: .9fr 1fr; gap: clamp(24px, 7vw, 106px); align-items: center; }
.examples { display: grid; gap: 12px; }
article { padding: 18px 20px; border: 1px solid var(--line); border-radius: 9px; background: var(--surface); color: var(--muted); }
.marker { color: var(--accent); font: 500 .875rem/1.5 var(--mono); margin-bottom: 5px; }
@media(max-width: 740px) { .grid { grid-template-columns: 1fr; } }
</style>
