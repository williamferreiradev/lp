export const setupPrompt = 'Confira se este computador tem FFmpeg, Python 3.10+ e o pacote faster-whisper.\nMe mostre o que falta numa lista curta e pergunte antes de instalar qualquer coisa.'

export const tools = [
  { name: 'Claude Code', purpose: 'Lê seus arquivos e roda comandos no PC, pelo app Claude para desktop ou pelo terminal.', label: 'claude.ai/download', href: 'https://claude.ai/download' },
  { name: 'FFmpeg', purpose: 'Corta, junta e renderiza o vídeo.', label: 'ffmpeg.org', href: 'https://ffmpeg.org/' },
  { name: 'Python 3.10 a 3.13', purpose: 'Roda a transcrição.', label: 'python.org', href: 'https://www.python.org/' },
  { name: 'faster-whisper', purpose: 'Transcreve a fala com o tempo de cada palavra.', label: 'pip install faster-whisper' },
]

export const editingSteps = [
  {
    title: 'Grave pensando no corte',
    instruction: 'Grave na vertical (9:16), com boa luz e o celular parado. Se errar uma frase, faça uma pausa de 2 segundos e repita a frase inteira. A pausa deixa o corte fácil de achar.',
  },
  {
    title: 'O Claude transcreve tudo',
    instruction: 'A transcrição com tempo por palavra é a base de todo o resto: é por ela que o Claude sabe onde cortar.',
    prompt: 'Transcreva o arquivo video.mp4 com faster-whisper (modelo medium, português),\ncom o tempo de início e fim de cada palavra. Salve em transcricao.json\ne me mostre o texto corrido com os tempos a cada frase.',
    tip: 'Confira nomes e marcas que o Whisper costuma errar (ex.: “Cloud” no lugar de “Claude”) e peça para corrigir só o texto, sem mexer nos tempos.',
  },
  {
    title: 'O Claude escreve a lista de cortes',
    prompt: 'Com base em transcricao.json, monte cortes.txt com os trechos que devem SAIR:\nsilêncios acima de 0,4 s, frases repetidas (fica a última versão), "éé", "tipo" e erros.\nPara cada corte: início → fim e o motivo. Deixe 0,05 s de folga antes e depois da fala.',
  },
  {
    title: 'Você revisa a lista',
    instruction: 'Leia o cortes.txt antes de renderizar. É aqui que você manda tirar ou devolver um trecho, em português normal: “devolve a piada do começo”, “corta também a frase sobre preço”.',
  },
  {
    title: 'O FFmpeg renderiza',
    prompt: 'Use o FFmpeg para gerar final.mp4 a partir de video.mp4, removendo os trechos de cortes.txt.\nMantenha 1080x1920, áudio e vídeo sincronizados, e me diga a duração antes e depois.',
    tip: 'Para legenda queimada no vídeo, peça junto: “gere legenda.srt com no máximo 3 palavras por bloco, recalculando os tempos depois dos cortes, e queime no final.mp4”.',
  },
  {
    title: 'Revise e poste',
    instruction: 'Assista o final.mp4 inteiro uma vez. Se algo ficou estranho, diga o segundo e o que mudar: “no 0:12 o corte ficou seco, devolve meio segundo”. Depois é só postar.',
  },
]

export const commands = [
  { label: 'Achar silêncios abaixo de −35 dB por mais de 0,4 s', text: 'ffmpeg -i video.mp4 -af silencedetect=noise=-35dB:d=0.4 -f null -' },
  { label: 'Manter só os trechos de 0 a 2,3 s e de 2,9 a 4,1 s', text: `ffmpeg -i video.mp4 -vf "select='between(t,0,2.3)+between(t,2.9,4.1)',setpts=N/FRAME_RATE/TB" -af "aselect='between(t,0,2.3)+between(t,2.9,4.1)',asetpts=N/SR/TB" final.mp4` },
  { label: 'Queimar a legenda no vídeo', text: 'ffmpeg -i final.mp4 -vf subtitles=legenda.srt -c:a copy final-legendado.mp4' },
]

export const troubleshooting = [
  { problem: 'O corte ficou seco, comendo o fim da palavra', fix: 'Peça mais folga: “use 0,10 s antes e depois da fala”.' },
  { problem: 'Cortou uma pausa de efeito que você queria', fix: 'Peça para só cortar silêncios acima de 0,7 s ou devolva o trecho no passo 4.' },
  { problem: 'Muito ruído e o silêncio não é detectado', fix: 'Peça para usar −30 dB no lugar de −35 dB.' },
  { problem: 'A transcrição errou nomes e marcas', fix: 'No passo 2, passe a lista de nomes como dica para o Whisper.' },
  { problem: 'Áudio e vídeo dessincronizaram', fix: 'Peça para recodificar o vídeo inteiro em vez de copiar os trechos.' },
  { problem: '“ffmpeg não é reconhecido”', fix: 'O FFmpeg não está no PATH. Feche e abra o terminal ou peça ao Claude para conferir a instalação.' },
]
