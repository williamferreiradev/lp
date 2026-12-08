import { editingPrompt, scriptPrompt } from './prompt-editor'

const motionPrompt = `Use a skill reel-motion-ui para editar meu Reel a partir dos materiais abaixo.

Roteiro: [cole o texto ou informe o caminho do arquivo]
Narração: [caminho do áudio]
Perfil: [@perfil]
Palavra do comentário: [ex.: EDITOR]
Material prometido: [o que a pessoa recebe]
Gravação de tela (opcional): [caminho do arquivo]
Trilha (opcional): [caminho da faixa própria ou licenciada]

Use a narração como base para o ritmo. Monte um storyboard com um cartão de interface escura por ideia, placar que acompanha a história e legenda sincronizada palavra por palavra. Reserve a batida mais forte para a virada e encene o comentário do CTA no final.

Mostre primeiro o storyboard com tempo, fala, movimento e som por cena. Aguarde minha aprovação. Depois, mostre uma prévia da animação antes de renderizar o MP4 final em 1080 × 1920 a 60 fps, com voz, trilha e efeitos mixados. Se faltar algum material essencial, me pergunte antes de começar.`

export const reelPrompts = [
  { id: 'editar-roteiro', label: 'Roteiro para gravar em um take', text: scriptPrompt },
  { id: 'editar-motion', label: 'Edição com a skill Reel Motion UI', text: motionPrompt },
  { id: 'editar-exemplo', label: 'Exemplo de edição cena a cena', text: editingPrompt },
]
