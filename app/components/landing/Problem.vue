<template>
  <section class="section" aria-labelledby="problem-title">
    <div class="wrap grid">
      <UiSectionHeading id="problem-title" label="O problema" title="Era só o rodapé." description="Uma mudança de cor vira retrabalho quando o código do site inteiro divide o mesmo espaço. Você pede para desfazer e precisa descobrir quais outras partes foram alteradas junto." />
      <LandingDemo />
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: .9fr 1fr; gap: clamp(24px, 7vw, 106px); align-items: center; }
@media(max-width: 740px) { .grid { grid-template-columns: 1fr; } }
</style>
