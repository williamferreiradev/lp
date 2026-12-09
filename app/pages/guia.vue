<script setup lang="ts">
const analysisPrompt = 'Analise este vídeo quadro a quadro e liste cada corte, zoom e gancho.'

useSeoMeta({
  title: 'Guia para analisar vídeos de referência com IA | William Ferreira',
  description: 'Cinco passos para identificar os cortes, zooms e ganchos de um vídeo de referência e aplicar a estrutura na sua edição.',
  robots: 'noindex',
})
</script>

<template>
  <div class="guide-page">
    <div class="inner">
      <header class="author">
        <span>William Ferreira</span>
        <NuxtLink to="/">Voltar à Data Impetus</NuxtLink>
      </header>

      <main>
        <h1>Como fazer a IA analisar um <span>vídeo de referência</span></h1>
        <p class="intro">Tá aqui o passo a passo, mano. Em cinco etapas, tu transforma uma referência em uma lista de cortes, zooms e ganchos pra usar na tua edição.</p>

        <ol class="steps">
          <li>
            <h2>Salva o vídeo de referência</h2>
            <p>Baixa o vídeo cuja edição tu quer analisar e salva no celular ou no PC. Usa um arquivo teu ou que tu tenha permissão pra baixar e analisar.</p>
          </li>
          <li>
            <h2>Mostra os quadros pro Claude</h2>
            <p>No Claude Code, indica o caminho do vídeo e pede pra extrair os quadros com FFmpeg, se estiver instalado. No claude.ai, envia os quadros como imagens em ordem, com os tempos de cada um. Pra identificar ganchos falados, manda também a transcrição com os tempos.</p>
            <p class="source"><a href="https://support.claude.com/en/articles/8241126-upload-files-to-claude" target="_blank" rel="noopener noreferrer">Ver os formatos aceitos no Claude</a></p>
          </li>
          <li>
            <h2>Cola esse prompt, igualzinho</h2>
            <div class="prompt">
              <PromptCopyField
                id="guide-analysis"
                label="Prompt para analisar o vídeo"
                :text="analysisPrompt"
                action="Copiar prompt"
                :rows="2"
                success-message="Prompt copiado. Cole no Claude."
              />
            </div>
          </li>
          <li>
            <h2>Confere a lista com o vídeo</h2>
            <p>Pede os tempos de cada corte, zoom e gancho, e confere na timeline. No vídeo do exemplo, veio assim:</p>
            <ul class="example">
              <li>Corte seco a cada <strong>1,8 s</strong>.</li>
              <li>Zoom de <strong>1,1×</strong> na palavra forte.</li>
              <li>Abre com uma pergunta em <strong>2 s</strong>.</li>
            </ul>
          </li>
          <li>
            <h2>Aplica a estrutura no teu vídeo</h2>
            <p>Usa a lista pra decidir onde cortar, aproximar e abrir com um gancho no teu próprio roteiro. Assim tu dá uma direção clara pra IA e evita gastar tokens refazendo a edição do zero.</p>
          </li>
        </ol>

        <aside class="rule" aria-labelledby="guide-rule">
          <h2 id="guide-rule">Regra de ouro</h2>
          <p>Mostra a referência e pede a análise quadro a quadro. Usa o ritmo e as decisões de edição como modelo e cria com teu próprio conteúdo.</p>
          <p class="signature">— Will</p>
        </aside>
      </main>
    </div>
  </div>
</template>

<style scoped>
.guide-page { --text: #fcf6ef; --muted: #d0c5cb; min-height: 100vh; background: radial-gradient(ellipse at 25% 6%, #351c22, transparent 31rem), #171618; color: var(--text); }
.inner { width: min(47rem, calc(100% - 2rem)); margin-inline: auto; }
.author { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: .4rem 1rem; padding-block: 1.35rem; border-bottom: 1px solid #4b3a40; font-weight: 700; }
a { color: #ffb39e; text-underline-offset: 4px; }
main { padding-block: clamp(2rem, 7vw, 4.6rem) 3.5rem; }
h1 { max-width: 17ch; font: 700 clamp(2.5rem, 8.5vw, 5rem)/.98 var(--display); letter-spacing: -.06em; }
h1 span { color: #ff8b77; }
h2 { font: 700 clamp(1.1rem, 4vw, 1.45rem)/1.2 var(--display); }
p { color: var(--muted); }
.intro { max-width: 55ch; margin-block: 1rem 1.7rem; font-size: clamp(1rem, 2.8vw, 1.18rem); }
.steps { display: grid; gap: .75rem; padding-inline-start: 1.5rem; }
.steps > li { padding: 1rem; border: 1px solid #4b3a40; border-radius: .8rem; background: #201b1f; }
.steps > li::marker { color: #ffb39e; font-weight: 700; }
.steps p, .rule p { margin-top: .55rem; }
.source { font-size: .9rem; }
.prompt { margin-top: .8rem; border: 1px solid #63454b; border-radius: .7rem; background: #251d21; }
.example { list-style: disc; margin-top: .6rem; padding-inline-start: 1.25rem; }
.rule { margin-top: 1.6rem; padding: 1.2rem; border-inline-start: 3px solid #ff8b77; background: #251d21; }
.signature { font-weight: 700; }
</style>
