<script setup lang="ts">
const officialUrl = 'https://claude.com/product/claude-duet'
const helpUrl = 'https://support.claude.com/en/articles/17631495-get-started-with-claude-duet'
const features = [
  { title: 'Organiza o que precisa de você', description: 'Consulta o e-mail, a agenda e outros apps que você conectar. Pode enviar um resumo do dia e destacar o que pede uma decisão.' },
  { title: 'Prepara reuniões e respostas', description: 'Pode reunir o contexto de uma reunião, montar um briefing ou deixar um rascunho de e-mail pronto para você revisar.' },
  { title: 'Pede aprovação para ações sensíveis', description: 'Antes de enviar um e-mail em seu nome ou fazer um pagamento compatível, o Duet pede sua autorização.' },
]

useSeoMeta({
  title: 'Claude Duet no Brasil | William Ferreira',
  description: 'Entenda como funciona o Claude Duet e onde entrar na lista de espera da prévia no Brasil.',
})
</script>

<template>
  <div class="duet-page">
    <div class="inner">
      <header>
        <span>William Ferreira</span>
        <NuxtLink to="/">Voltar ao site</NuxtLink>
      </header>
      <main>
        <h1>Claude <span>Duet</span></h1>
        <p class="intro">Um assistente da Anthropic que funciona como seu chefe de gabinete: destaca o que merece sua atenção e adianta tarefas nos apps que você conecta.</p>
        <UiActionLink :href="officialUrl" external>Acessar o Claude Duet</UiActionLink>

        <section class="how" aria-labelledby="duet-how">
          <h2 id="duet-how">Como o Duet funciona</h2>
          <p>O Duet tem app próprio para iOS e Android, além de acesso pela web. Ele roda na nuvem e pode continuar trabalhando depois que você fecha o app.</p>
          <div class="features">
            <DuetFeatureCard v-for="feature in features" :key="feature.title" v-bind="feature" />
          </div>
        </section>

        <section class="access" aria-labelledby="duet-access">
          <h2 id="duet-access">Como testar no Brasil</h2>
          <p>A prévia está aberta via lista de espera para assinantes dos planos Pro, Max e Ultra. A Anthropic libera o acesso aos poucos e avisa por e-mail quando chegar a sua vez.</p>
          <UiActionLink :href="officialUrl" external>Ver a lista de espera no site oficial</UiActionLink>
        </section>

        <section class="limits" aria-labelledby="duet-limits">
          <h2 id="duet-limits">Redefinição dos limites de uso</h2>
          <p>Durante a prévia, a Anthropic oferece três redefinições no Pro e uma no Max ou Ultra. Você pode usar as que estiverem disponíveis em Configurações → Uso no Claude pela web ou no app de desktop. As redefinições não usadas expiram em 15 de dezembro de 2026.</p>
          <a :href="helpUrl" target="_blank" rel="noopener noreferrer">Consultar os detalhes na central de ajuda da Anthropic</a>
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
.duet-page { --text: #fcf6ef; --muted: #d0c5cb; min-height: 100vh; background: radial-gradient(ellipse at 25% 6%, #351c22, transparent 31rem), #171618; color: var(--text); }
.inner { width: min(56rem, calc(100% - 2rem)); margin-inline: auto; }
header { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: .5rem 1rem; padding-block: 1.35rem; border-bottom: 1px solid #4b3a40; font-weight: 700; }
header a, .limits a { color: #ffb39e; text-underline-offset: 4px; }
main { padding-block: clamp(2rem, 7vw, 4.6rem) 3.5rem; }
h1 { font: 700 clamp(2.75rem, 10vw, 6rem)/1 var(--display); letter-spacing: -.065em; }
h1 span { color: #ff7967; }
h2 { font: 700 clamp(1.55rem, 5vw, 2.1rem)/1.15 var(--display); }
p { max-width: 68ch; color: var(--muted); }
.intro { margin-block: 1rem 1.5rem; font-size: clamp(1rem, 2.8vw, 1.2rem); }
section { margin-top: clamp(2.25rem, 6vw, 3.5rem); }
section > p { margin-block: .65rem 1.15rem; }
.features { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); gap: .8rem; }
.access { padding: clamp(1.1rem, 5vw, 2rem); border: 1px solid #63454b; border-radius: 1rem; background: #251d21; }
</style>
