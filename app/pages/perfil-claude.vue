<script setup lang="ts">
import { networkingGroupUrl } from '~/data/landing'

const title = 'Como criar um perfil no Claude e escolher seu @'
const description = 'Passo a passo em português para criar seu perfil no Claude, escolher o nome de usuário e publicar seus artefatos.'
const sourceUrl = 'https://support.claude.com/en/articles/18519800-create-a-claude-profile-and-choose-a-username'

useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <div class="profile-guide">
    <div class="inner">
      <header class="top">
        <span>Data Impetus</span>
        <NuxtLink to="/">Voltar ao site</NuxtLink>
      </header>

      <main>
        <h1>Como criar um perfil no Claude e escolher <span>seu @</span></h1>
        <p class="intro">Seu nome de usuário é o @ público da sua conta. Ele faz parte do endereço <code>claude.ai/u/seu-usuario</code>, onde você pode apresentar os artefatos que criou no Claude.</p>
        <p class="note"><strong>Quem pode usar:</strong> a criação de perfis e nomes de usuário está em beta no plano Ultra, pelo navegador. Tornar um perfil existente público exige Pro, Max ou Ultra em uma região elegível. O recurso não está disponível no app Claude Mobile.</p>
        <div class="start">
          <UiActionLink href="https://claude.ai/" external>Abrir o Claude no navegador</UiActionLink>
          <UiActionLink class="whatsapp" :href="networkingGroupUrl" external>Entrar no grupo do WhatsApp</UiActionLink>
        </div>

        <ClaudeProfileCreateSteps class="section-block" />

        <section class="section-block" aria-labelledby="username">
          <h2 id="username">Regras para escolher seu @</h2>
          <ul>
            <li>Use de 2 a 30 caracteres, com pelo menos duas letras.</li>
            <li>Use letras minúsculas, números e hífens isolados. Comece e termine com uma letra ou um número.</li>
            <li>Você pode usar até seis dígitos em sequência.</li>
          </ul>
          <p>Um @ pode estar em uso, reservado, já ter sido usado, ser muito parecido com outro ou contrariar as regras. Tente outra opção. Se o Claude pedir verificação, siga as instruções. Se o @ é seu nome ou sua marca e você acha que deveria poder usá-lo, fale com o suporte. A liberação depende de análise.</p>
          <p>Se a opção de criar perfil não aparecer, confira o plano e a conta. Se você estiver em uma organização, tente na conta pessoal quando o Claude indicar essa troca.</p>
        </section>

        <section class="section-block" aria-labelledby="privacy">
          <h2 id="privacy">Como deixar o perfil público ou privado</h2>
          <p>Se você não ativou a publicação ao criar a conta, o perfil começa privado. Para mudar a visibilidade:</p>
          <ol>
            <li>Abra o menu do seu nome ou das iniciais e clique em <strong>Perfil</strong>.</li>
            <li>Selecione <strong>Privado</strong> ou <strong>Público</strong> e ative ou desative <strong>Perfil público</strong>.</li>
            <li>Em Team ou Enterprise, clique primeiro no ícone de globo se as opções estiverem ocultas, ou troque para sua conta pessoal.</li>
          </ol>
          <p>No modo público, visitantes podem ver seu @, bio, links, conquistas, coleções e artefatos publicados. Para quem não fez login, o Claude oculta o nome, a foto e a contagem de curtidas. Use <strong>Ocultar do seu perfil</strong> para esconder uma conquista. Outros apps podem conservar a prévia do link mesmo depois que você alterar ou fechar o perfil.</p>
          <p class="note">Mesmo com o perfil privado, pessoas da sua organização Team ou Enterprise podem ver seu @, nome da conta, foto e os artefatos que você compartilhou com elas. Se o plano ou a região não permitir publicar, você ainda pode manter o @ que já escolheu. Se apenas a foto for recusada, tente outra imagem.</p>
        </section>

        <section class="section-block" aria-labelledby="edit">
          <h2 id="edit">Como editar o perfil</h2>
          <p>Abra o perfil, clique em <strong>Editar</strong> ou no ícone de lápis e salve as mudanças. Em algumas telas, abra primeiro o menu de três pontos e escolha <strong>Editar perfil</strong>.</p>
          <ul>
            <li><strong>Nome:</strong> opcional, com até 50 caracteres e sem o sinal de @.</li>
            <li><strong>Bio:</strong> até 280 caracteres.</li>
            <li><strong>Links:</strong> um para cada serviço (X, Threads, GitHub e site pessoal). No GitHub, use <strong>Verificar</strong> para autenticar o link. O selo dura 90 dias e sai se você trocar ou remover o endereço.</li>
            <li><strong>Foto:</strong> escolha um avatar ou envie um PNG, JPEG ou WebP de até 10 MB. A imagem também será usada na sua conta Claude.</li>
          </ul>
          <p>Adicionar ou alterar nome, bio, links e coleções exige um plano pago. Se o único plano pago for Team ou Enterprise, pode ser que só seja possível editar a bio e a foto.</p>
        </section>

        <section class="section-block" aria-labelledby="artifacts">
          <h2 id="artifacts">Como adicionar artefatos</h2>
          <p>No Ultra, abra o artefato, clique em <strong>Compartilhar</strong>, escolha <strong>Qualquer pessoa com o link</strong> e selecione a opção para adicionar ao perfil. A publicação passa por uma análise e pode levar alguns minutos. Isso não coloca o artefato automaticamente no Explore.</p>
          <p>O limite é de 100 artefatos e 20 coleções. Para organizar um item, abra o menu de três pontos dele no perfil, escolha <strong>Adicionar à coleção</strong> e selecione ou crie uma coleção. Coleções vazias só aparecem para você.</p>
          <p>Artefatos da organização Team ou Enterprise e algumas cópias ou edições feitas por terceiros não podem ser adicionados. Se fizer mudanças após publicar, use <strong>Atualizar para a versão mais recente</strong> no menu de compartilhamento. A atualização também passa por análise.</p>
          <p class="note"><strong>Antes de adicionar, confira os dados.</strong> O artefato se torna público mesmo se seu perfil estiver privado. Visitantes logados podem ver dados salvos que a tela não exibe. Eles não podem editar esses dados, mas editores convidados podem. Uma cópia feita por um visitante começa sem os dados salvos. Para retirar o original, remova-o do perfil e torne o compartilhamento privado se quiser desativar o link. Cópias feitas por outras pessoas podem continuar existindo.</p>
        </section>

        <section class="section-block" aria-labelledby="rules">
          <h2 id="rules">Regras, denúncias e mudanças na conta</h2>
          <details>
            <summary>O que pode aparecer no perfil?</summary>
            <p>O @, nome, bio, imagem, links e nomes de coleções devem seguir os termos e a política de uso do Claude. Respeite marcas, direitos autorais e a privacidade de terceiros. Evite conteúdo de ódio, sexual, violento ou de assédio. Não se passe por outra pessoa, empresa ou pela Anthropic, nem use logotipos ou mascotes sem permissão. Identifique um perfil de fã ou paródia no nome e na bio e escolha um @ distinto da pessoa ou marca.</p>
          </details>
          <details>
            <summary>Como denunciar ou contestar uma alteração?</summary>
            <p>Abra o perfil, clique nos três pontos, selecione <strong>Denunciar</strong> e siga as instruções. Se você não conseguir abrir o perfil ou se a questão envolver propriedade intelectual, consulte o formulário indicado no artigo oficial.</p>
            <p>A Anthropic pode remover dados, trocar ou remover o @ e desativar perfis. Links antigos não redirecionam quando o @ muda. A remoção do @ deixa o perfil privado e apaga do perfil o nome, a bio, os links e as coleções. A foto permanece na conta. Para contestar uma alteração, responda ao e-mail de aviso ou procure o suporte.</p>
          </details>
          <details>
            <summary>O que acontece se eu trocar de plano ou excluir a conta?</summary>
            <p>Ao trocar de plano, você mantém o @. Em Pro ou Max, pode remover artefatos publicados, mas não adicionar ou atualizar. No Free, eles param de aparecer no perfil e os links podem deixar de funcionar. Você pode remover dados do perfil ou torná-lo privado, mas precisa de Pro, Max ou Ultra para voltar a publicá-lo.</p>
            <p>Se você entrar em Team ou Enterprise usando só essa conta, os artefatos deixam o perfil e os links públicos param de funcionar. Se mantiver as duas contas, nada muda. Excluir a conta Claude também exclui o perfil.</p>
          </details>
        </section>

        <footer>Guia em português baseado na Central de Ajuda da Anthropic. <a :href="sourceUrl" target="_blank" rel="noopener noreferrer">Ler o artigo oficial</a>.</footer>
      </main>
    </div>
  </div>
</template>

<style scoped>
.profile-guide { --text: #fcf6ef; --muted: #d0c5cb; min-height: 100vh; background: radial-gradient(ellipse at 25% 2%, #351c22, transparent 33rem), #171618; color: var(--text); }
.inner { width: min(49rem, calc(100% - 2rem)); margin-inline: auto; }
.top { display: flex; justify-content: space-between; gap: .5rem 1rem; flex-wrap: wrap; padding-block: 1.2rem; border-bottom: 1px solid #4b3a40; font-weight: 700; }
main { padding-block: clamp(2rem, 7vw, 4.6rem) 3rem; }
h1 { max-width: 19ch; font-size: clamp(2.45rem, 8vw, 5rem); letter-spacing: -.06em; }
h1 span, a:not(.action), code { color: #ffb39e; }
a { text-underline-offset: 4px; }
code { overflow-wrap: anywhere; }
.intro { margin-top: 1rem; max-width: 60ch; font-size: clamp(1rem, 3vw, 1.18rem); }
.start { display: flex; flex-wrap: wrap; gap: .65rem; margin-top: 1rem; }
.whatsapp { background: #a7edba; color: #102519; }
.whatsapp:hover { background: #c0f5cb; }
@media (max-width: 600px) {
  .start { flex-direction: column; }
}
.section-block { margin-top: clamp(2.1rem, 6vw, 3.4rem); }
h2 { font-size: clamp(1.55rem, 5vw, 2.15rem); letter-spacing: -.035em; }
p, footer { color: var(--muted); }
p:not(.intro) { margin-top: .7rem; }
strong { color: var(--text); }
ul, ol { display: grid; gap: .5rem; padding-inline-start: 1.5rem; }
li::marker { color: #ffb39e; font-weight: 700; }
.note { padding: .85rem 1rem; border-left: 3px solid #ff8b77; background: #251d21; }
details { margin-top: .7rem; padding: .75rem 1rem; border: 1px solid #4b3a40; border-radius: .65rem; background: #201b1f; }
summary { font-weight: 700; cursor: pointer; }
footer { margin-top: 1.75rem; padding-top: 1rem; border-top: 1px solid #4b3a40; font-size: .9rem; }
</style>
