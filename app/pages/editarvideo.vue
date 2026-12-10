<script setup lang="ts">
import { commands, editingSteps, setupPrompt, tools, troubleshooting } from '~/data/editarvideo'
import { direct } from '~/data/landing'

const title = 'Edite vídeos conversando com o Claude: o passo a passo'
const description = 'Um guia em seis passos para transcrever, cortar, legendar e renderizar Reels, Shorts e TikToks com Claude Code e FFmpeg.'

useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <div class="video-guide">
    <div class="inner">
      <header class="top">
        <span>Data Impetus</span>
        <NuxtLink to="/">Voltar ao site</NuxtLink>
      </header>

      <main>
        <article>
          <header class="hero">
            <h1>Edite vídeos conversando com o <span>Claude</span>: o passo a passo</h1>
            <p class="byline"><time datetime="2026-12-10">10 de dez. de 2026</time> · @William Ferreira da Silva</p>
          </header>

          <section aria-labelledby="outcome">
            <h2 id="outcome">O que você vai conseguir</h2>
            <p>Com este guia você edita um vídeo curto (Reels, Shorts, TikTok) sem abrir nenhum programa de edição: você grava, conversa com o Claude e ele transcreve, corta e renderiza. Você só revisa e posta.</p>
            <p><strong>Para quem é:</strong> criador de conteúdo, social media ou dono de negócio que grava falando para a câmera e perde horas cortando silêncio, repetição e erro na timeline.</p>
            <p><strong>Quanto tempo leva:</strong> a primeira configuração leva cerca de 30 minutos. Depois disso, cada vídeo de até 1 minuto sai em poucos minutos, quase todo o tempo sendo a sua revisão.</p>
            <p class="callout"><strong>O fluxo inteiro</strong><br>Vídeo gravado → transcrição com tempo por palavra → lista de cortes → sua revisão → render no FFmpeg → legenda e postagem.</p>
          </section>

          <section aria-labelledby="setup">
            <h2 id="setup">O que instalar antes</h2>
            <p>Você precisa de quatro coisas no computador. O próprio Claude pode conferir o que falta e instalar com a sua permissão.</p>
            <div class="table-frame">
              <table>
                <thead><tr><th scope="col">Ferramenta</th><th scope="col">Para quê</th><th scope="col">Onde pegar</th></tr></thead>
                <tbody>
                  <tr v-for="tool in tools" :key="tool.name">
                    <th scope="row">{{ tool.name }}</th>
                    <td>{{ tool.purpose }}</td>
                    <td>
                      <a v-if="tool.href" :href="tool.href" target="_blank" rel="noopener noreferrer">{{ tool.label }}</a>
                      <code v-else>{{ tool.label }}</code>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p><strong>Atalho:</strong> abra o Claude Code numa pasta vazia e cole o prompt abaixo. Ele confere tudo e só instala o que você aprovar.</p>
            <div class="snippet">
              <PromptCopyField id="editarvideo-setup" label="Prompt de configuração" :text="setupPrompt" action="Copiar prompt" :rows="3" />
            </div>
          </section>

          <section aria-labelledby="steps">
            <h2 id="steps">Os 6 passos</h2>
            <p>Crie uma pasta para o vídeo (por exemplo <code>meu-video/</code>), coloque o arquivo gravado dentro e abra o Claude Code nessa pasta.</p>
            <ol class="steps">
              <li v-for="(step, index) in editingSteps" :key="step.title">
                <h3>{{ step.title }}</h3>
                <p v-if="step.instruction">{{ step.instruction }}</p>
                <div v-if="step.prompt" class="snippet">
                  <PromptCopyField :id="`editarvideo-step-${index + 1}`" label="Prompt para colar" :text="step.prompt" action="Copiar prompt" :rows="4" />
                </div>
                <p v-if="step.tip">{{ step.tip }}</p>
              </li>
            </ol>
            <p class="callout"><strong>Dica de ouro:</strong> quando o fluxo estiver do seu jeito, peça “transforme esse processo numa skill chamada editar-video”. A partir daí, cada vídeo novo começa com uma frase.</p>
          </section>

          <section aria-labelledby="commands">
            <h2 id="commands">O que o Claude roda por baixo</h2>
            <p>Você não precisa decorar nada disso. Serve para entender o que está acontecendo e conferir o que o Claude propõe.</p>
            <div v-for="(command, index) in commands" :key="command.label" class="snippet command">
              <PromptCopyField :id="`editarvideo-command-${index + 1}`" :label="command.label" :text="command.text" action="Copiar comando" :rows="3" success-message="Comando copiado." />
            </div>
          </section>

          <section aria-labelledby="troubleshooting">
            <h2 id="troubleshooting">Erros comuns</h2>
            <div class="table-frame">
              <table>
                <thead><tr><th scope="col">O que aconteceu</th><th scope="col">Como resolver</th></tr></thead>
                <tbody>
                  <tr v-for="item in troubleshooting" :key="item.problem">
                    <th scope="row">{{ item.problem }}</th><td>{{ item.fix }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="course" aria-labelledby="next">
            <h2 id="next">Próximo passo</h2>
            <p>Este guia corta e renderiza. O vídeo que trouxe você até aqui foi além: motion graphics em código, legenda palavra a palavra, efeitos sonoros sincronizados e tudo isso virando uma skill que roda com uma frase.</p>
            <p>É isso que vou ensinar no <strong>Do Prompt à Produção</strong>, do zero, para quem nunca programou:</p>
            <ul>
              <li>Montar o seu próprio editor dentro do Claude, com a sua marca e as suas cores.</li>
              <li>Animar Reels no estilo motion graphics sem After Effects.</li>
              <li>Transformar cada processo que funciona numa skill reutilizável.</li>
            </ul>
            <p>O curso está sendo gravado.</p>
          </section>

          <footer>Travou em algum passo? Me chama no Direct do Instagram. <a :href="direct" target="_blank" rel="noopener noreferrer">@william.ferreira.dev</a></footer>
        </article>
      </main>
    </div>
  </div>
</template>

<style scoped>
.video-guide { --text: #fcf6ef; --muted: #d0c5cb; min-height: 100vh; background: radial-gradient(ellipse at 25% 3%, #351c22, transparent 36rem), #171618; color: var(--text); }
.inner { width: min(51rem, calc(100% - 2rem)); margin-inline: auto; }
.top { display: flex; justify-content: space-between; flex-wrap: wrap; gap: .5rem 1rem; padding-block: 1.2rem; border-bottom: 1px solid #4b3a40; font-weight: 700; }
main { padding-block: clamp(2rem, 7vw, 4.6rem) 3rem; }
h1 { max-width: 19ch; font-size: clamp(2.5rem, 8vw, 5rem); line-height: .99; letter-spacing: -.065em; }
h1 span, a, code { color: #ffb39e; }
a { text-underline-offset: 4px; }
.byline { margin-top: .85rem; font-size: .9rem; }
section { margin-top: clamp(2.25rem, 6vw, 3.5rem); }
h2 { font-size: clamp(1.55rem, 5vw, 2.15rem); letter-spacing: -.035em; }
h3 { font-size: clamp(1.05rem, 4vw, 1.3rem); }
p, footer { color: var(--muted); }
section p { margin-top: .7rem; }
strong { color: var(--text); }
.callout { padding: .9rem 1rem; border-inline-start: 3px solid #ff8b77; background: #251d21; }
.table-frame { overflow-x: auto; margin-top: .85rem; border: 1px solid #4b3a40; border-radius: .75rem; }
table { width: 100%; border-collapse: collapse; background: #201b1f; text-align: left; font-size: .91rem; }
th, td { padding: .65rem .7rem; border-bottom: 1px solid #4b3a40; vertical-align: top; overflow-wrap: anywhere; }
thead { background: #332329; }
tbody td { color: var(--muted); }
tbody tr:last-child > * { border-bottom: 0; }
.steps { display: grid; gap: .75rem; padding-inline-start: 1.45rem; }
.steps > li { padding: 1rem; border: 1px solid #4b3a40; border-radius: .75rem; background: #201b1f; }
.steps > li::marker { color: #ffb39e; font-weight: 700; }
.snippet { min-width: 0; margin-top: .8rem; border: 1px solid #63454b; border-radius: .75rem; background: #251d21; }
.command :deep(textarea) { font-family: var(--mono); }
.course { padding: clamp(1rem, 4vw, 2rem); border: 1px solid #63454b; border-radius: 1rem; background: #251d21; }
.course ul { color: var(--muted); padding-inline-start: 1.2rem; }
footer { margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid #4b3a40; font-size: .92rem; }
</style>
